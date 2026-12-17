import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, indexedDBLocalPersistence, setPersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// Configuración oficial de Firebase Nexo Talento (studio-2340725787-ed6b5)
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || 'AIzaSyAgdpPtkLpmg_vmqZTUypu5ZZFAtZvd_r4',
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || 'studio-2340725787-ed6b5.firebaseapp.com',
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || 'studio-2340725787-ed6b5',
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || 'studio-2340725787-ed6b5.firebasestorage.app',
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '500020968892',
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || '1:500020968892:web:4a4dbdd4403b511e2c3fb9'
};

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const authPersistenceReady = setPersistence(auth, indexedDBLocalPersistence);
export const db = getFirestore(app);
export const storage = getStorage(app);
export default app;
