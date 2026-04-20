/**
 * firebase.js — Firebase configuration & auth placeholders.
 *
 * SETUP:
 * 1. Create a Firebase project at https://console.firebase.google.com
 * 2. Enable Google Sign-In under Authentication > Sign-in method
 * 3. Copy your web app config and set the values in your .env file
 * 4. Uncomment the real implementation below and remove the mock stubs
 *
 * ENVIRONMENT VARIABLES REQUIRED:
 *   VITE_FIREBASE_API_KEY
 *   VITE_FIREBASE_AUTH_DOMAIN
 *   VITE_FIREBASE_PROJECT_ID
 *   VITE_FIREBASE_STORAGE_BUCKET
 *   VITE_FIREBASE_MESSAGING_SENDER_ID
 *   VITE_FIREBASE_APP_ID
 */

// ─── REAL IMPLEMENTATION (uncomment when ready) ───────────────────────────────
//
// import { initializeApp } from 'firebase/app';
// import { getAuth, GoogleAuthProvider, signInWithPopup, signOut as fbSignOut } from 'firebase/auth';
//
// const firebaseConfig = {
//   apiKey:            import.meta.env.VITE_FIREBASE_API_KEY,
//   authDomain:        import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
//   projectId:         import.meta.env.VITE_FIREBASE_PROJECT_ID,
//   storageBucket:     import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
//   messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
//   appId:             import.meta.env.VITE_FIREBASE_APP_ID,
// };
//
// const app = initializeApp(firebaseConfig);
// const auth = getAuth(app);
// const provider = new GoogleAuthProvider();
//
// export const signInWithGoogle = async () => {
//   const result = await signInWithPopup(auth, provider);
//   return result.user;
// };
//
// export const signOut = async () => {
//   await fbSignOut(auth);
// };
// ─────────────────────────────────────────────────────────────────────────────


// ─── MOCK STUB (active while Firebase is not configured) ─────────────────────

/**
 * Simulates Google Sign-In. Returns a mock user object after a short delay.
 * Replace with the real signInWithPopup call above in production.
 */
export const signInWithGoogle = async () => {
  await new Promise((resolve) => setTimeout(resolve, 1200)); // simulate network
  return {
    uid: 'mock-uid-12345',
    displayName: 'Demo Responder',
    email: 'demo@crisisalert.app',
    photoURL: null,
  };
};

/**
 * Simulates sign-out.
 */
export const signOut = async () => {
  await new Promise((resolve) => setTimeout(resolve, 300));
  console.info('[Firebase Stub] User signed out');
};
