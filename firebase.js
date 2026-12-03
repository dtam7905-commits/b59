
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
  getDocs,
  setDoc,
  collection,
  addDoc,
  query,
  where,
  orderBy,
  limit,
  onSnapshot,
  serverTimestamp,
  runTransaction
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

import {
  getFunctions,
  httpsCallable
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-functions.js";

// Cấu hình Firebase B59 CLUB
const firebaseConfig = {
  apiKey: "AIzaSyDFmvIqN8-3DPIL2vZ60TOhaSXl9RpfPYw",
  authDomain: "b59club.firebaseapp.com",
  projectId: "b59club",
  storageBucket: "b59club.firebasestorage.app",
  messagingSenderId: "923154955214",
  appId: "1:923154955214:web:b1d2f36deb01accde8899f",
  measurementId: "G-B764KBHGK6"
};

// Khởi tạo Firebase
const app = initializeApp(firebaseConfig);

// Authentication
export const auth = getAuth(app);

// Firestore
export const db = getFirestore(app);

// Cloud Functions
export const functions = getFunctions(app, "asia-southeast1");
export const callFunction = httpsCallable;

// Xuất các hàm sử dụng trong website
export {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,

  doc,
  getDoc,
  getDocs,
  setDoc,
  collection,
  addDoc,
  query,
  where,
  orderBy,
  limit,
  onSnapshot,
  serverTimestamp,
  runTransaction
};
