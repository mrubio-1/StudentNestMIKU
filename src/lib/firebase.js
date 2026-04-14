import { getAnalytics, isSupported } from "firebase/analytics";
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyB-y0q9yzbKvA8qn9U4-PGPPglBi6hzJ6M",
  authDomain: "studentnest-60c29.firebaseapp.com",
  projectId: "studentnest-60c29",
  storageBucket: "studentnest-60c29.firebasestorage.app",
  messagingSenderId: "740651369273",
  appId: "1:740651369273:web:e91a96940833b4a34adee8",
  measurementId: "G-SSNS0W2FKK",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

if (typeof window !== "undefined") {
  void isSupported()
    .then((supported) => {
      if (supported) {
        getAnalytics(app);
      }
    })
    .catch(() => {
      // Analytics is optional for local development and unsupported browsers.
    });
}

export { app, auth };
