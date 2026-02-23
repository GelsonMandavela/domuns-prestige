// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
//import { getFirestore } from 'src/app/components/config/firebase.jsx';
import { getFirestore } from "firebase/firestore";



const firebaseConfig = {
  apiKey: "AIzaSyBQ5zdGSXvscIkYY-9BYCmkSqyaEnua1n0", //"YOUR_API_KEY",
  authDomain: "my-web-project-66ce2.firebaseapp.com", //"YOUR_AUTH_DOMAIN",
  projectId: "my-web-project-66ce2", //"YOUR_PROJECT_ID",
  //storageBucket: "my-web-project-66ce2.firebasestorage.app", //"YOUR_STORAGE_BUCKET",
  storageBucket: "my-web-project-66ce2.appspot.com",

  messagingSenderId: "756475684745", //"YOUR_MESSAGING_SENDER_ID",
  appId: "1:756475684745:web:85848aa548faff19742358", //"YOUR_APP_ID"
  measurementId: "G-F6LXCLTZF5"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };
