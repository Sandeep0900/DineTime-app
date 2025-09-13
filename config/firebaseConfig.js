// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";


// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC0IrH9t2KuOu1lZaHjKpuhPVEqkvHDkVw",
  authDomain: "dinetime-c4bfa.firebaseapp.com",
  projectId: "dinetime-c4bfa",
  storageBucket: "dinetime-c4bfa.firebasestorage.app",
  messagingSenderId: "451606525741",
  appId: "1:451606525741:web:910e5894892710ffa905a4",
  measurementId: "G-RFNGX25VCZ"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);