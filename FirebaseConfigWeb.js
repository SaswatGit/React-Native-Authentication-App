// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCNBWO5r5KlIlZp7X2EYiVplIiy64YO30o",
  authDomain: "userauth-b82f5.firebaseapp.com",
  projectId: "userauth-b82f5",
  storageBucket: "userauth-b82f5.firebasestorage.app",
  messagingSenderId: "730969188419",
  appId: "1:730969188419:web:044e948b97067262c4ccf6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleAuthProvider = new GoogleAuthProvider();

export {auth, googleAuthProvider};