import React, { useState } from 'react';
import { createUserWithEmailAndPassword, sendEmailVerification, signInWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore';
import { Eye, EyeOff, LoaderCircle, UserRound, ShieldCheck, Mail, LogIn } from 'lucide-react';
import { auth, db } from '../../lib/firebase';
import { verifyEmailIsReal } from '../../lib/emailValidator';

interface AccountSetupCardProps {
  isDark: boolean;
  surface: string;
  input: string;
  muted: string;
  onSuccess: (name: string, email: string) => void;
}

export const AccountSetupCard: React.FC<AccountSetupCardProps> = ({
  isDark,
  surface,
  input,
  muted,
  onSuccess,
}) => {
  const [accountForm, setAccountForm] = useState({ name: '', identification: '', email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [mode, setMode] = useState<'register' | 'login'>(() =>
    typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('modo') === 'ingresar'
      ? 'login'
      : 'register'
  );
  const [isCreatingAccount, setIsCreatingAccount] = useState(false);
  const [accountError, setAccountError] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (isCreatingAccount) return;
    setAccountError(null);

    const cleanEmail = accountForm.email.trim().toLowerCase();
    const cleanName = accountForm.name.trim();
    const cleanId = accountForm.identification.replace(/\s+/g, '').trim();

    if (mode === 'login' && accountForm.password.length < 8) {
      setAccountError('La contraseña debe tener al menos 8 caracteres por seguridad.');
      return;
    }

    if (mode === 'register' && cleanId.length < 6) {
      setAccountError('Ingresa tu número de cédula o identificación (mínimo 6 caracteres).');
      return;
    }

    setIsCreatingAccount(true);
    const emailActionSettings = typeof window !== 'undefined'
      ? { url: `${window.location.origin}/crear-perfil?modo=ingresar`, handleCodeInApp: false }
      : undefined;

    try {
      if (mode === 'login') {
        const credential = await signInWithEmailAndPassword(auth, cleanEmail, accountForm.password);
        const accountSnapshot = await getDoc(doc(db, 'users', credential.user.uid)).catch(() => null);
        const savedName = accountSnapshot?.data()?.displayName;
        if (!credential.user.emailVerified) {
          try { await sendEmailVerification(credential.user, emailActionSettings); } catch { /* El acceso no debe bloquearse por el proveedor de correo. */ }
        }
        onSuccess(typeof savedName === 'string' && savedName.trim() ? savedName : credential.user.displayName || cleanEmail.split('@')[0], cleanEmail);
        return;
      }
      // 1. Verificación exhaustiva de correo real (sintaxis RFC, anti-desechables y resolución DNS MX)
      const emailCheck = await verifyEmailIsReal(cleanEmail);
      if (!emailCheck.valid) {
        setAccountError(
          (emailCheck.reason || 'El correo electrónico ingresado no es válido.') +
          (emailCheck.suggestion ? ` (Sugerencia: ¿Quisiste escribir ${emailCheck.suggestion}?)` : '')
        );
        setIsCreatingAccount(false);
        return;
      }

      // 2. Creación en Firebase Authentication usando clave temporal derivada de la identificación
      //    (una vez verificado el correo, el usuario establece su nueva clave definitiva)
      const tempPassword = `NT#${cleanId}2026!`;
      const credential = await createUserWithEmailAndPassword(auth, cleanEmail, tempPassword);
      await updateProfile(credential.user, { displayName: cleanName });

      // 3. Registro atómico en Firestore con trazabilidad e identificación
      await setDoc(doc(db, 'users', credential.user.uid), {
        uid: credential.user.uid,
        displayName: cleanName,
        identification: cleanId,
        email: cleanEmail,
        role: 'candidate',
        accountType: 'candidate',
        status: 'pending_verification',
        emailVerified: false,
        passwordSetupPending: true,
        emailVerificationSentAt: serverTimestamp(),
        termsAccepted: true,
        policyVersion: '2026-v1',
        securityVersion: 2,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      // 4. Envío de correo de verificación
      try {
        await sendEmailVerification(credential.user, emailActionSettings);
      } catch {
        /* No bloquear el flujo si el envío de correo falla temporalmente */
      }

      onSuccess(cleanName, cleanEmail);
    } catch (error: any) {
      const code = String(error?.code || '');
      const message = String(error?.message || '');

      if (code.includes('email-already-in-use') || message.includes('EMAIL_EXISTS')) {
        setMode('login');
        setAccountError('Ese correo ya tiene una cuenta. Cambiamos el formulario a “Ingresar a mi perfil”.');
      } else if (code.includes('configuration-not-found') || message.includes('CONFIGURATION_NOT_FOUND')) {
        setAccountError(
          'El registro no está disponible temporalmente. Escríbenos por WhatsApp y el equipo te ayudará a completar tu perfil.'
        );
      } else if (code.includes('operation-not-allowed')) {
        setAccountError('El registro no está disponible temporalmente. Escríbenos por WhatsApp y el equipo te ayudará a completar tu perfil.');
      } else if (code.includes('weak-password')) {
        setAccountError('La contraseña debe tener al menos 8 caracteres.');
      } else {
        setAccountError('No pudimos crear tu cuenta en este momento. Revisa tus datos e inténtalo nuevamente.');
      }
    } finally {
      setIsCreatingAccount(false);
    }
  };

  return (
    <div className={`min-h-screen pt-20 pb-8 flex items-center justify-center ${isDark ? 'bg-[#06080B] text-white' : 'bg-[#F8FAFC] text-slate-900'}`}>
      <div className="max-w-md w-full mx-auto px-4 sm:px-6 my-auto">
        <form onSubmit={handleSubmit} className={`rounded-2xl sm:rounded-3xl border ${surface} p-6 sm:p-7 shadow-2xl`}>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/15 text-cyan-500 flex items-center justify-center shrink-0">
              <UserRound className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-wider text-cyan-500">{mode === 'register' ? 'Paso 1 de 4' : 'Acceso a Mi Nexo'}</p>
              <h1 className="text-xl sm:text-2xl font-black font-heading leading-tight">{mode === 'register' ? 'Crea tu cuenta profesional' : 'Ingresa a tu perfil'}</h1>
            </div>
          </div>

          <p className={`text-xs leading-relaxed ${muted} mb-4`}>
            {mode === 'register' ? 'Ingresa tus datos e identificación. Una vez verificado tu correo, crearás tu clave definitiva.' : 'Continúa tu perfil y revisa las postulaciones que ya has enviado.'}
          </p>

          <button
            type="button"
            onClick={() => { setMode((current) => current === 'register' ? 'login' : 'register'); setAccountError(null); }}
            className={`mb-4 w-full rounded-xl border px-4 py-3 text-sm font-black flex items-center justify-center gap-2 transition-colors ${isDark ? 'border-cyan-400/40 bg-cyan-400/10 text-cyan-300 hover:bg-cyan-400/20' : 'border-cyan-500/40 bg-cyan-50 text-cyan-700 hover:bg-cyan-100'}`}
          >
            <LogIn className="w-4 h-4" />
            {mode === 'register' ? 'Ya tengo cuenta · Ingresar a mi perfil' : 'Volver a crear mi cuenta'}
          </button>

          <div className="space-y-3">
            {mode === 'register' && (
              <>
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Nombre completo *</label>
                  <input
                    required
                    value={accountForm.name}
                    onChange={(e) => setAccountForm({ ...accountForm, name: e.target.value })}
                    placeholder="Ej. Pablo García"
                    className={`w-full rounded-xl border px-3.5 py-2.5 text-xs outline-none focus:border-cyan-500 transition-colors ${input}`}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Cédula / Identificación *</label>
                  <input
                    required
                    value={accountForm.identification}
                    onChange={(e) => setAccountForm({ ...accountForm, identification: e.target.value })}
                    placeholder="Ej. 1712345678"
                    className={`w-full rounded-xl border px-3.5 py-2.5 text-xs outline-none focus:border-cyan-500 transition-colors ${input}`}
                  />
                </div>
              </>
            )}

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Correo electrónico profesional (verificado) *
              </label>
              <div className="relative">
                <input
                  required
                  type="email"
                  value={accountForm.email}
                  onChange={(e) => setAccountForm({ ...accountForm, email: e.target.value })}
                  placeholder="tu@correo.com"
                  className={`w-full rounded-xl border px-3.5 py-2.5 pr-10 text-xs outline-none focus:border-cyan-500 transition-colors ${input}`}
                />
                <Mail className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
              <p className={`mt-1 text-[11px] ${muted}`}>Verificamos tu correo y luego podrás configurar tu nueva clave de acceso.</p>
            </div>

            {mode === 'login' && (
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Contraseña *</label>
                <div className="relative">
                <input
                  required
                  minLength={8}
                  type={showPassword ? 'text' : 'password'}
                  value={accountForm.password}
                  onChange={(e) => setAccountForm({ ...accountForm, password: e.target.value })}
                  placeholder="••••••••"
                  className={`w-full rounded-xl border px-3.5 py-2.5 pr-10 text-xs outline-none focus:border-cyan-500 transition-colors ${input}`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Ocultar contraseña' : 'Ver contraseña'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-cyan-400 active:scale-95 transition-colors cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                </button>
                </div>
              </div>
            )}
          </div>

          {accountError && (
            <div className="mt-3 rounded-xl bg-red-500/10 border border-red-500/30 px-3.5 py-2 text-xs text-red-500 leading-relaxed">
              <p className="font-semibold">{accountError}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={isCreatingAccount}
            className="mt-4 w-full rounded-xl py-3 px-4 bg-gradient-to-r from-cyan-500 via-[#00A9A3] to-teal-500 text-slate-950 font-black text-xs sm:text-sm flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer active:scale-95 transition-all shadow-lg shadow-cyan-500/20"
          >
            {isCreatingAccount ? (
              <>
                <LoaderCircle className="w-4 h-4 animate-spin" /> {mode === 'register' ? 'Creando espacio...' : 'Ingresando...' }
              </>
            ) : (
              <>
                <ShieldCheck className="w-4 h-4" /> {mode === 'register' ? 'Crear mi cuenta protegida' : 'Ingresar a mi perfil'}
              </>
            )}
          </button>

          <p className={`mt-3 text-[10px] text-center ${muted}`}>Tus documentos y datos quedan protegidos en tu espacio privado.</p>
        </form>
      </div>
    </div>
  );
};
