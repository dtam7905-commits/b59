
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  collection,
  addDoc,
  query,
  where,
  orderBy,
  onSnapshot,
  serverTimestamp,
  runTransaction
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

import {
  getFunctions,
  httpsCallable
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-functions.js";

const firebaseConfig = {
  apiKey: "AIzaSyDFmvIqN8-3DPIL2vZ60TOhaSXl9RpfPYw",
  authDomain: "b59club.firebaseapp.com",
  projectId: "b59club",
  storageBucket: "b59club.firebasestorage.app",
  messagingSenderId: "923154955214",
  appId: "1:923154955214:web:b1d2f36deb01accde8899f",
  measurementId: "G-B764KBHGK6"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

// Cloud Functions đặt cùng region với máy chủ sẽ triển khai.
export const functions = getFunctions(app, "asia-southeast1");
export const callFunction = httpsCallable;

export {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  doc,
  getDoc,
  setDoc,
  collection,
  addDoc,
  query,
  where,
  orderBy,
  onSnapshot,
  serverTimestamp,
  runTransaction
};
