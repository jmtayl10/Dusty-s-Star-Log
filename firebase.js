import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Copied from my original projects.
const firebaseConfig = {
  apiKey: 'AIzaSyBzmolLRQTBZ3uxLrjkLZT1_rVVrzY6RO0',
  authDomain: 'dustystarlog.firebaseapp.com',
  projectId: 'dustystarlog',
  storageBucket: 'dustystarlog.firebasestorage.app',
  messagingSenderId: '893434272331',
  appId: '1:893434272331:web:472d0675648d1306b80bce',
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
