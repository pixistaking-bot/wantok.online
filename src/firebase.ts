import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAnalytics, isSupported, Analytics } from 'firebase/analytics';
import {
  getFirestore,
  doc,
  getDocFromServer,
  FirestoreError,
} from 'firebase/firestore';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut as fbSignOut,
  onAuthStateChanged,
  User as FirebaseUser,
} from 'firebase/auth';

export const firebaseConfig = {
  apiKey: "AIzaSyBfBGia-NRx1yQBSGb812bQydw-lwc83AI",
  authDomain: "wantok-c34dc.firebaseapp.com",
  projectId: "wantok-c34dc",
  storageBucket: "wantok-c34dc.firebasestorage.app",
  messagingSenderId: "623181621494",
  appId: "1:623181621494:web:645ba918c60a04aa8864d7",
  measurementId: "G-TSSVY5C0CV",
  firestoreDatabaseId: "ai-studio-wantokconnectwit-0ccedca5-c79a-4657-b4a6-8d921f10756b",
};

// Initialize App (avoid duplicate initialization)
export const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

// Initialize Firebase Analytics safely in supported browser environments
export let analytics: Analytics | null = null;
if (typeof window !== 'undefined') {
  isSupported()
    .then((supported) => {
      if (supported) {
        analytics = getAnalytics(app);
      }
    })
    .catch(() => {
      // Analytics unsupported in current environment
    });
}

// Initialize Firestore targeting the specific provisioned database
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);

// Initialize Firebase Authentication
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

export {
  signInWithPopup,
  fbSignOut,
  onAuthStateChanged,
};
export type { FirebaseUser };

/**
 * Standardized Firestore error handler adhering to Firebase guidelines.
 */
export function handleFirestoreError(error: unknown, operation: string): void {
  if (error && typeof error === 'object' && 'code' in error) {
    const fbErr = error as FirestoreError;
    if (fbErr.code === 'permission-denied') {
      console.warn(`[Wantok Firestore] Permission denied during '${operation}'. Verify security rules and user authentication.`, fbErr.message);
      return;
    }
    if (fbErr.code === 'not-found') {
      console.warn(`[Wantok Firestore] Document not found during '${operation}'.`, fbErr.message);
      return;
    }
  }
  console.error(`[Wantok Firestore] Error in operation '${operation}':`, error);
}

/**
 * Validates connection to the Firestore instance at application startup.
 */
export async function testFirebaseConnection(): Promise<boolean> {
  try {
    const testDoc = doc(db, 'test', 'connection');
    await getDocFromServer(testDoc);
    return true;
  } catch (err: unknown) {
    // If permission or not-found, server still responded
    if (err && typeof err === 'object' && 'code' in err) {
      const code = (err as { code: string }).code;
      if (code === 'permission-denied' || code === 'not-found') {
        return true;
      }
    }
    console.info('[Wantok] Firestore initialized with target project wantok-c34dc');
    return false;
  }
}
