# 06 · Plataforma ATS con IA & Micrositio de Reclutador (`nexotalento.com/nombre_recluta`)

Documentación técnica de la suite **Nexo Talento ATS con IA** (inspirada en las mejores capacidades de Hiring Room) y del enrutamiento directo de micrositios de reclutador (`nexotalento.com/<slug>`).

Relacionado con: [[01_Auth]] · [[02_Admin]] · [[03_Perfiles_Publicos]]

---

## Arquitectura de Rutas y Módulos

```mermaid
graph TD
    A["Usuario visita URL"] --> B{"getPublicProfileSlug()"}
    B -->|"/nombre_recluta o /perfil/:slug"| C["PublicProfilePage.tsx"]
    C --> D["RecruiterPortalView.tsx"]
    D --> E["Vacantes Activas + Postulación 1 clic"]
    D --> F["Analizador CV IA (CVAnalyzerModal)"]
    B -->|"Ruta de plataforma"| G["App.tsx Router"]
    G -->|"/ats-ia"| H["AtsIaPage.tsx"]
    G -->|"/"| I["HomePage.tsx + AtsPlatformTeaser"]
    G -->|"/admin"| J["AdminApplicationsInbox (ATS Pipeline)"]
```

---

## Flujo ATS de 7 Etapas con Inteligencia Artificial

```mermaid
flowchart LR
    S1["1. Planificación"] --> S2["2. Atracción Multiposting (19+ portales)"]
    S2 --> S3["3. Screening IA & Parsing CV"]
    S3 --> S4["4. Entrevistas STAR & IA 24/7"]
    S4 --> S5["5. Evaluación Psicométrica"]
    S5 --> S6["6. Selección Colaborativa"]
    S6 --> S7["7. Onboarding"]
```

---

## Componentes Modulares (< 500 líneas cada uno)

| Archivo | Responsabilidad |
|---|---|
| `src/features/profiles/profileHost.ts` | Resolución de slugs raíz (`nexotalento.com/nombre_recluta`), `/perfil/:slug` y subdominios respetando rutas reservadas |
| `src/features/profiles/demoRecruiterProfile.ts` | Datos oficiales del ejemplo en vivo `nexotalento.com/nombre_recluta` |
| `src/components/profile/RecruiterPortalView.tsx` | Micrositio público de reclutador con copiar enlace, KPIs, vacantes en 1 clic, trayectoria y metodología IA |
| `src/pages/AtsIaPage.tsx` | Página principal `/ats-ia` con Schema `SoftwareApplication` y cápsula GEO |
| `src/components/ats/atsData.ts` | Constantes de 7 etapas, 5 pilares, 4 módulos IA, 19+ portales, herramientas psicométricas y FAQs |
| `src/components/ats/AtsPillarsSection.tsx` | Los 5 pilares de automatización, multiposting y experiencia del postulante |
| `src/components/ats/AtsInteractiveKanban.tsx` | Demo interactiva de pipeline colaborativo + generador de preguntas STAR |
| `src/components/ats/AtsToolsImpactSection.tsx` | Ecosistema de evaluación psicométrica + impacto cuantificado (+40% / 45% / 25%) |
| `src/components/ats/AtsDemoFormSection.tsx` | Formulario corporativo de agenda de demo conectado a `/api/contact` |
| `src/components/ats/AtsFaqSection.tsx` | Acordeón FAQ con JSON-LD `FAQPage` |
| `src/components/ats/AtsPlatformTeaser.tsx` | Bloque de entrada en `HomePage` con enlaces a `/ats-ia` y `/nombre_recluta` |
| `src/components/admin/AdminApplicationsInbox.tsx` | Bandeja administrativa con filtros por etapa ATS, búsqueda y contacto rápido por WhatsApp |
