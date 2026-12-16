/* =============================================================
   إنجاز | INJAZ — جسر Firebase (Firestore)
   يُحمَّل كوحدة ES مستقلة حتى لا يتعطّل التطبيق عند تعذّر
   الوصول إلى CDN — يعمل حينها بالتخزين المحلي فقط.
   ============================================================= */
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";
import { getFirestore, collection, doc, setDoc, updateDoc, onSnapshot, query, orderBy, serverTimestamp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDJWnl79n3lEppvlHsYhA0rc7bKAkNWw88",
  authDomain: "injaz-5a83f.firebaseapp.com",
  projectId: "injaz-5a83f",
  storageBucket: "injaz-5a83f.firebasestorage.app",
  messagingSenderId: "46215096826",
  appId: "1:46215096826:web:8975ee6b1c5fb9e63e9c43",
  measurementId: "G-4GB1GLNGNT"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

/* اسم مجموعة الطلبات */
export const ORDERS = "orders";

export {
  app,
  db,
  collection,
  doc,
  setDoc,
  updateDoc,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp
};
