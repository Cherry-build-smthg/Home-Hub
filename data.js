// data.js: the only file that talks to Firebase (login + database).
// Firebase SDK is loaded from Google's CDN, pinned to one version.
import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js';
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js';
import {
  initializeFirestore, getFirestore, persistentLocalCache, persistentMultipleTabManager,
  collection, doc, onSnapshot, query, where, setDoc, deleteDoc
} from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js';
import { firebaseConfig, PEOPLE } from './firebase-config.js';

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Offline cache: the app keeps working without signal and syncs when back online.
let db;
try {
  db = initializeFirestore(app, { localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }) });
} catch (e) {
  db = getFirestore(app);
}

// ---------- Login ----------
export function watchUser(cb) { return onAuthStateChanged(auth, cb); }
export function signIn(key, password) { return signInWithEmailAndPassword(auth, PEOPLE[key].email, password); }
export function signOutNow() { return signOut(auth); }

// ---------- Items (dates, places, tasks, groceries, reminders, expenses, settlements) ----------
// Two live queries: everything Household, plus everything owned by this person.
// This matches firestore.rules, so Personal items of the other person are never downloaded.
export function watchItems(key, onData, onError) {
  const parts = { a: new Map(), b: new Map() };
  const ready = { a: false, b: false };
  const push = () => onData(Array.from(new Map([...parts.a, ...parts.b]).values()));
  const listen = (slot, q) => onSnapshot(q, snap => {
    const m = new Map();
    snap.forEach(d => m.set(d.id, { ...d.data(), id: d.id }));
    parts[slot] = m; ready[slot] = true;
    if (ready.a && ready.b) push();
  }, onError);
  const u1 = listen('a', query(collection(db, 'items'), where('scope', '==', 'household')));
  const u2 = listen('b', query(collection(db, 'items'), where('owner', '==', key)));
  return () => { u1(); u2(); };
}
export function newId() { return doc(collection(db, 'items')).id; }
export function saveItem(it) {
  const { id, ...rest } = it;
  return setDoc(doc(db, 'items', id), JSON.parse(JSON.stringify(rest)));
}
export function removeItem(id) { return deleteDoc(doc(db, 'items', id)); }

// ---------- Shared colour labels for Important dates ----------
export function watchLabels(onData, onError) {
  return onSnapshot(doc(db, 'settings', 'labels'), s => onData(s.exists() ? s.data().list : null), onError);
}
export function saveLabels(list) { return setDoc(doc(db, 'settings', 'labels'), { list: JSON.parse(JSON.stringify(list)) }); }

// ---------- Each person's own Home layout ----------
export function watchLayout(key, onData, onError) {
  return onSnapshot(doc(db, 'users', key), s => onData(s.exists() ? s.data().layout : null), onError);
}
export function saveLayout(key, layout) { return setDoc(doc(db, 'users', key), { layout: JSON.parse(JSON.stringify(layout)) }); }
