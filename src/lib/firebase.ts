import { getApp, getApps, initializeApp } from "firebase/app";
import {
  getAnalytics,
  isSupported,
  logEvent,
  setAnalyticsCollectionEnabled,
  type Analytics,
} from "firebase/analytics";
import {
  addDoc,
  collection,
  getFirestore,
  serverTimestamp,
} from "firebase/firestore";

const firebaseConfig = {
  apiKey:
    process.env.NEXT_PUBLIC_FIREBASE_API_KEY ??
    "AIzaSyB3GrmJVOTEriNLo3B2xM6goc-rhej3_2M",
  authDomain:
    process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN ??
    "predddevlanding.firebaseapp.com",
  projectId:
    process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID ?? "predddevlanding",
  storageBucket:
    process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET ??
    "predddevlanding.firebasestorage.app",
  messagingSenderId:
    process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID ?? "112946690442",
  appId:
    process.env.NEXT_PUBLIC_FIREBASE_APP_ID ??
    "1:112946690442:web:e5b5213257411fa03ef073",
  measurementId:
    process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID ?? "G-0FMCX2G7RZ",
};

export const firebaseApp =
  getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

export const db = getFirestore(firebaseApp);

let analyticsPromise: Promise<Analytics | null> | null = null;

export function getFirebaseAnalytics(): Promise<Analytics | null> {
  if (typeof window === "undefined") return Promise.resolve(null);
  if (!analyticsPromise) {
    analyticsPromise = isSupported()
      .then((supported) => {
        if (!supported) return null;
        const analytics = getAnalytics(firebaseApp);
        try {
          const pref = window.localStorage.getItem("predddev_privacy_ack");
          if (pref === "declined") {
            setAnalyticsCollectionEnabled(analytics, false);
          }
        } catch {
          // Ignore storage access errors
        }
        return analytics;
      })
      .catch(() => null);
  }
  return analyticsPromise;
}

export async function updateAnalyticsConsent(enabled: boolean): Promise<void> {
  const analytics = await getFirebaseAnalytics();
  if (analytics) {
    setAnalyticsCollectionEnabled(analytics, enabled);
  }
}

export interface ContactLeadInput {
  name: string;
  email: string;
  details: string;
}

export async function submitContactLead(
  input: ContactLeadInput
): Promise<string> {
  const docRef = await addDoc(collection(db, "leads"), {
    name: input.name.trim(),
    email: input.email.trim(),
    details: input.details.trim(),
    source: "predddev-site",
    createdAt: serverTimestamp(),
  });

  const analytics = await getFirebaseAnalytics();
  if (analytics) {
    logEvent(analytics, "generate_lead", {
      source: "contact_form",
    });
  }

  return docRef.id;
}
