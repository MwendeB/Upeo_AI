import { initializeApp } from "https://www.gstatic.com/firebasejs/9.6.10/firebase-app.js";
import {
  getAuth,
  onAuthStateChanged,
  signOut,
} from "https://www.gstatic.com/firebasejs/9.6.10/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyCphYOD1X86UfPbSxQzfe6TlIPAOIKmiCU",
  authDomain: "safe-chat-fd916.firebaseapp.com",
  databaseURL: "https://safe-chat-fd916-default-rtdb.firebaseio.com",
  projectId: "safe-chat-fd916",
  storageBucket: "safe-chat-fd916.firebasestorage.app",
  messagingSenderId: "30387382386",
  appId: "1:30387382386:web:6a737cae721493fcad7aeb",
  measurementId: "G-TR1ZPBHF7N"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

onAuthStateChanged(auth, (user) => {
  if (!user) {
    window.location.href = "index.html";
  }
});

document.getElementById("chatLogoutBtn")?.addEventListener("click", async () => {
  try {
    await signOut(auth);
  } catch (e) {
    console.error(e);
  }
  window.location.href = "index.html";
});
