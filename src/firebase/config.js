// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBAtLOp3NFNOdwE-4e2S6IXofZe94P-XNQ",
  authDomain: "ejemplo-c26122-63b54.firebaseapp.com",
  projectId: "ejemplo-c26122-63b54",
  storageBucket: "ejemplo-c26122-63b54.firebasestorage.app",
  messagingSenderId: "21362822273",
  appId: "1:21362822273:web:fd93b8c10281e2c1231180"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

//para cuando veamos el login
const auth = getAuth(app);

export { db, auth };
