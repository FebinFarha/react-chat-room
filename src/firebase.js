// src/firebase.js

import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBX_J9xvgjvBqZD8ObTfFwjZzIj4_ZwAU4",
  authDomain: "react-chat-app-f74e2.firebaseapp.com",
  projectId: "react-chat-app-f74e2",
  storageBucket: "react-chat-app-f74e2.firebasestorage.app",
  messagingSenderId: "240357907640",
  appId: "1:240357907640:web:4198bcd1255a163315e84d"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getFirestore(app);