// utils/firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyC34YRBhBRzpvKYm-_rh5KglKQpvdM5HAc",
  authDomain: "smarthelmet-caa5b.firebaseapp.com",
  projectId: "smarthelmet-caa5b",
  storageBucket: "smarthelmet-caa5b.firebasestorage.app",
  messagingSenderId: "323582659117",
  appId: "1:323582659117:web:68d9b01185733d35be46a4"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
