// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { collection, getFirestore } from "firebase/firestore";
import { getFunctions } from "firebase/functions";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyBgZAekfGgogbFKdNzv4tWW5KlTqzQICbI",
    authDomain: "shareshed-aaffe.firebaseapp.com",
    projectId: "shareshed-aaffe",
    storageBucket: "shareshed-aaffe.firebasestorage.app",
    messagingSenderId: "933658803709",
    appId: "1:933658803709:web:bf2cda7cd55344ed556d94"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const functions = getFunctions(app);

// Collection References
export const usersRef = collection(db, "users");
export const roomRef = collection(db, "rooms");
export const farmToolsRef = collection(db, "farm-tools");
export const bookingsRef = collection(db, "bookings");
export const waitingListRef = collection(db, "waiting-list"); // Added for waiting list

export default app;