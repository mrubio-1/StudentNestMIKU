import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// 🔹 Replace these values with YOUR Firebase project config
const firebaseConfig = {
  apiKey: "AIzaSyChWribqzqO5p5YGINXyO7E98TYyLeDK8E",
  authDomain: "miku-61c96.firebaseapp.com",
  projectId: "miku-61c96",
  storageBucket: "miku-61c96.firebasestorage.app",
  messagingSenderId: "448390667673",
  appId: "1:448390667673:web:28813e5930befc54ecc708",
<<<<<<< HEAD
  measurementId: "G-F45XT4N8Z7"
=======
  measurementId: "G-F45XT4N8Z7",
>>>>>>> aebe5eeb2cf89aea229104dba386c2fad038e229
};

// 🔹 Initialize Firebase
const app = initializeApp(firebaseConfig);

// 🔹 Export Auth (for login/signup)
export const auth = getAuth(app);

// 🔹 Export Firestore (for users + messages)
export const db = getFirestore(app);