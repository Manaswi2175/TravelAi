
import { initializeApp } from "firebase/app";
import { 
  getAuth, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged 
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyD-MZX8mVnFF1ZP1iv6eHxT_TyRPEvlVRk",
    authDomain: "wanderly-19666.firebaseapp.com",
    projectId: "wanderly-19666",
    storageBucket: "wanderly-19666.appspot.app",
    messagingSenderId: "141089362789",
    appId: "1:141089362789:web:a8bd145265044cbb08878c",
    measurementId: "G-XNC0ZQW58N"
  };

// Initialize Firebase
 export const app = initializeApp(firebaseConfig);
 const auth = getAuth(app);
 export const db =getFirestore(app);
//const analytics = getAnalytics(app);
// Email/Password Sign-Up
const signUpWithEmail = async (email, password) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    console.log("User Created:", userCredential.user);
  } catch (error) {
    console.error("Error signing up:", error.message);
  }
};

// Email/Password Sign-In
const signInWithEmail = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    console.log("User Signed In:", userCredential.user);
  } catch (error) {
    console.error("Error signing in:", error.message);
  }
};

// Logout Function
const logout = async () => {
  try {
    await signOut(auth);
    console.log("User Signed Out");
  } catch (error) {
    console.error("Error signing out:", error.message);
  }
};

// Check Auth State
const checkAuthState = (callback) => {
  onAuthStateChanged(auth, callback);
};

export { auth,signUpWithEmail, signInWithEmail, logout, checkAuthState };