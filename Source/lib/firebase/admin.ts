import { initializeApp, getApps, cert } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { CircuitBreaker } from '@/lib/circuit-breaker';

// Modern firebase-admin (v12+) uses modular imports.
// This completely avoids Turbopack default-export unwrap bugs.
if (!getApps().length) {
  try {
    initializeApp({
      credential: cert({
        projectId: process.env.FIREBASE_PROJECT_ID,
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
        privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
      }),
    });
  } catch (error) {
    console.error('Firebase admin initialization error:', error);
    throw error; // Hard fail if env vars are broken
  }
}

export const authAdmin = getAuth();

const firebaseBreaker = new CircuitBreaker('Firebase-Auth', {
  failureThreshold: 3,
  requestTimeoutMs: 10000,
  maxConcurrent: 50,
});

export const safeAuthAdmin = {
  verifySessionCookie: (sessionCookie: string, checkRevoked?: boolean) => 
    firebaseBreaker.execute(() => authAdmin.verifySessionCookie(sessionCookie, checkRevoked)),
  verifyIdToken: (idToken: string, checkRevoked?: boolean) => 
    firebaseBreaker.execute(() => authAdmin.verifyIdToken(idToken, checkRevoked)),
  createUser: (properties: any) => 
    firebaseBreaker.execute(() => authAdmin.createUser(properties)),
  deleteUser: (uid: string) => 
    firebaseBreaker.execute(() => authAdmin.deleteUser(uid)),
  updateUser: (uid: string, properties: any) => 
    firebaseBreaker.execute(() => authAdmin.updateUser(uid, properties)),
  getUserByEmail: (email: string) => 
    firebaseBreaker.execute(() => authAdmin.getUserByEmail(email)),
};
