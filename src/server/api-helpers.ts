import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

export function sanitizeInput(input: unknown, maxLen = 8000): string {
  if (typeof input !== "string") return "";
  let clean = input
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, "")
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
    .replace(/javascript:/gi, "")
    .replace(/on\w+\s*=\s*["'][^"']*["']/gi, "")
    .trim();
  if (clean.length > maxLen) {
    clean = clean.substring(0, maxLen);
  }
  return clean;
}

export function sanitizeAttribution(input: unknown): Record<string, string> {
  if (!input || typeof input !== "object") return {};
  const allowed = [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_term",
    "utm_content",
    "gclid",
    "fbclid",
    "ttclid",
  ];
  return Object.fromEntries(
    allowed.flatMap((key) => {
      const value = sanitizeInput((input as Record<string, unknown>)[key], 200);
      return value ? [[key, value]] : [];
    })
  );
}

const rateLimitStore = new Map<string, { count: number; resetTime: number }>();

export function checkRateLimit(
  req: NextRequest,
  bucket: string,
  maxRequests = 30,
  windowMs = 60 * 1000
): NextResponse | null {
  const forwarded = req.headers.get("x-forwarded-for");
  const clientIp = (forwarded || "unknown").split(",")[0].trim();
  const key = `${bucket}:${clientIp}`;
  const now = Date.now();

  const existing = rateLimitStore.get(key);
  if (!existing || now > existing.resetTime) {
    rateLimitStore.set(key, { count: 1, resetTime: now + windowMs });
    return null;
  }

  if (existing.count >= maxRequests) {
    const retryAfter = Math.ceil((existing.resetTime - now) / 1000);
    return NextResponse.json(
      {
        error:
          "Demasiadas peticiones. Por favor espera un momento antes de continuar.",
        retryAfter,
      },
      { status: 429, headers: { "Retry-After": String(retryAfter) } }
    );
  }

  existing.count += 1;
  return null;
}

let genAIClient: GoogleGenAI | null = null;

export function getGenAI(): GoogleGenAI | null {
  const geminiKey = process.env.GEMINI_API_KEY;
  if (!genAIClient && geminiKey) {
    try {
      genAIClient = new GoogleGenAI({
        apiKey: geminiKey,
        httpOptions: { headers: { "User-Agent": "nexo-talentos-build" } },
      });
    } catch {
      genAIClient = null;
    }
  }
  return genAIClient;
}

function getNvidiaKey(): string | undefined {
  return (
    process.env.NVIDIA_API_KEY ||
    process.env.NVIDIA_KEY ||
    process.env.NV_API_KEY ||
    process.env.NVIDIA_NIM_API_KEY ||
    process.env.NVIDIA_NIM_KEY ||
    process.env.NVIDIA_CLOUD_KEY
  );
}

async function callNvidiaAPI(
  systemPrompt: string,
  userMessage: string,
  jsonMode = false
): Promise<string | null> {
  const nvidiaKey = getNvidiaKey();
  if (!nvidiaKey) return null;

  const messages = [
    { role: "system", content: systemPrompt },
    { role: "user", content: userMessage },
  ];

  try {
    const response = await fetch(
      "https://integrate.api.nvidia.com/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${nvidiaKey}`,
        },
        body: JSON.stringify({
          model: "meta/llama-3.3-70b-instruct",
          messages,
          temperature: 0.5,
          max_tokens: 1500,
          response_format: jsonMode ? { type: "json_object" } : undefined,
        }),
      }
    );

    if (!response.ok) return null;
    const data = (await response.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    return data?.choices?.[0]?.message?.content || null;
  } catch {
    return null;
  }
}

async function callOpenAIAPI(
  systemPrompt: string,
  userMessage: string
): Promise<string | null> {
  const openAIKey = process.env.OPENAI_API_KEY;
  if (!openAIKey) return null;

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${openAIKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userMessage },
        ],
        temperature: 0.5,
        max_tokens: 1500,
      }),
    });

    if (!response.ok) return null;
    const data = (await response.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    return data?.choices?.[0]?.message?.content || null;
  } catch {
    return null;
  }
}

export async function generateAIResponse(
  systemPrompt: string,
  userMessage: string,
  jsonMode = false
): Promise<{
  text: string;
  provider: "gemini" | "nvidia" | "openai" | "heuristic";
}> {
  const ai = getGenAI();
  if (ai) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: [
          {
            role: "user",
            parts: [
              {
                text: `${systemPrompt}\n\nConsulta actual del usuario: "${userMessage}"`,
              },
            ],
          },
        ],
        ...(jsonMode ? { config: { responseMimeType: "application/json" } } : {}),
      });
      if (response.text) {
        return { text: response.text, provider: "gemini" };
      }
    } catch (err) {
      console.warn("[AI] Gemini falló, intentando NVIDIA/OpenAI:", err);
    }
  }

  const nvidiaReply = await callNvidiaAPI(systemPrompt, userMessage, jsonMode);
  if (nvidiaReply) {
    return { text: nvidiaReply, provider: "nvidia" };
  }

  const openAIReply = await callOpenAIAPI(systemPrompt, userMessage);
  if (openAIReply) {
    return { text: openAIReply, provider: "openai" };
  }

  return { text: "", provider: "heuristic" };
}
