
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyCfaHbFqsgP1p-6bnO27gsRSgAI5iQP2bw",
  authDomain: "bdayproject-f6a15.firebaseapp.com",
  projectId: "bdayproject-f6a15",
  storageBucket: "bdayproject-f6a15.firebasestorage.app",
  messagingSenderId: "708361539186",
  appId: "1:708361539186:web:bca33b819c9e244a80fceb"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const storage = getStorage(app);

export { db, storage };