import { initializeApp } from "firebase/app";
import {
  getDatabase,
  ref,
  set,
  onValue,
  runTransaction,
} from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyAIxn-DsGAr7QW0zWgdtARVYR7JTn4P0Wg",
  authDomain: "scoutboard-e505f.firebaseapp.com",
  databaseURL:
    "https://scoutboard-e505f-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "scoutboard-e505f",
  storageBucket: "scoutboard-e505f.firebasestorage.app",
  messagingSenderId: "707457425308",
  appId: "1:707457425308:web:8319d80c718097bf87f259",
};

const app = initializeApp(firebaseConfig);

// ✅ match your imports
export const db = getDatabase(app);

export { ref, set, onValue, runTransaction };
