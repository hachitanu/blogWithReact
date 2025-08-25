import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {getAuth, GoogleAuthProvider} from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyATsUtVNAe1cLrglwCxYWyqPLZTjOPf2DE",
  authDomain: "blog-c8a1a.firebaseapp.com",
  projectId: "blog-c8a1a",
  storageBucket: "blog-c8a1a.firebasestorage.app",
  messagingSenderId: "100263197497",
  appId: "1:100263197497:web:2ec23e5b88ad22e21e06e8",
  measurementId: "G-HMYR2R8CCM"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

const auth = getAuth(app);
const provider = new GoogleAuthProvider();
const db = getFirestore(app);

export { app, analytics, auth, provider, db };