import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyChWribqzqO5p5YGINXyO7E98TYyLeDK8E",
  authDomain: "miku-61c96.firebaseapp.com",
  projectId: "miku-61c96",
  storageBucket: "miku-61c96.firebasestorage.app",
  messagingSenderId: "448390667673",
  appId: "1:448390667673:web:28813e5930befc54ecc708",
  measurementId: "G-F45XT4N8Z7",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
