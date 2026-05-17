import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyAOJXIR3wtgqT1pPeRhAN0YxMV35M_kjRE",
  authDomain: "learnhub-d90f0.firebaseapp.com",
  databaseURL: "https://learnhub-d90f0-default-rtdb.firebaseio.com/",
  projectId: "learnhub-d90f0",
  storageBucket: "learnhub-d90f0.firebasestorage.app",
  messagingSenderId: "915655506034",
  appId: "1:915655506034:web:f1158960e20807b819aaeb"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getDatabase(app);