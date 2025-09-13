// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
import { getFirestore, collection, addDoc, getDoc, doc} from 'firebase/firestore';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDXQ_7od4SW3affNyXYcpCTBXXJ_NMl3pk",
  authDomain: "notesharer-a84d2.firebaseapp.com",
  projectId: "notesharer-a84d2",
  storageBucket: "notesharer-a84d2.firebasestorage.app",
  messagingSenderId: "420615309500",
  appId: "1:420615309500:web:b67685e9d8cbafdf0da8b9",
  measurementId: "G-XVCJGDDLGX"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);

const db = getFirestore(app);

export {db, collection, addDoc, getDoc, doc};