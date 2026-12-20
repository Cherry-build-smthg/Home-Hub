// firebase-config.js
// 1) Paste your Firebase web app settings below (Firebase console > Project settings > Your apps).
// 2) Put the two real email addresses below. They must be lowercase and must match firestore.rules.
// These values are not secrets. Your data is protected by the login and by firestore.rules.

export const firebaseConfig = {
  apiKey: "AIzaSyDlK4z01mZ14XfLTrED80XXTsSzhtHmz1g",
  authDomain: "home-hub-777d3.firebaseapp.com",
  projectId: "home-hub-777d3",
  storageBucket: "home-hub-777d3.firebasestorage.app",
  messagingSenderId: "450827360985",
  appId: "1:450827360985:web:ec7c74e9c60795f5903cc8"
};

// "me" = Hils, "wife" = Mirs. Keep the keys "me" and "wife" exactly as they are.
export const PEOPLE = {
  me:   { name: "Hils", email: "hils-homehub@example.com" },
  wife: { name: "Mirs", email: "mirs-homehub@example.com" }
};
