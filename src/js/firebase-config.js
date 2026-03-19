// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getAuth , GoogleAuthProvider } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA5lF_AGiXctO7U-wbiPHim-QpIFHtGypU",
  authDomain: "auth-form-ffcd2.firebaseapp.com",
  projectId: "auth-form-ffcd2",
  storageBucket: "auth-form-ffcd2.firebasestorage.app",
  messagingSenderId: "642978881984",
  appId: "1:642978881984:web:4ddbd8834fbfd10b682825"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)
export const provider = new GoogleAuthProvider(app)