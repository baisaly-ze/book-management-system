import { initializeApp } from "firebase/app";

import {
  getAuth,
  GoogleAuthProvider,
} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBHzCtQyWj2boPw_fRz8kZJBvVsXA9R-_U",
  authDomain: "readora-15fe0.firebaseapp.com",
  projectId: "readora-15fe0",
  storageBucket: "readora-15fe0.firebasestorage.app",
  messagingSenderId: "782940166837",
  appId: "1:782940166837:web:39e476b0e3b1fc525c7cfc",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const provider =
  new GoogleAuthProvider();