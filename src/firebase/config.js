// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyANLkNM5P07bOG9wthiJhrRRYbtM9-GzAc",
  authDomain: "purohit-doubtlab.firebaseapp.com",
  projectId: "purohit-doubtlab",
  storageBucket: "purohit-doubtlab.firebasestorage.app",
  messagingSenderId: "738472518310",
  appId: "1:738472518310:web:02807085e6bc71843c0a67",
  measurementId: "G-PGHKW4PB0M"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
const analytics = getAnalytics(app);