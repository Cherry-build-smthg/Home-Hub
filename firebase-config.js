// firebase-config.js
// 1) Paste your Firebase web app settings below (Firebase console > Project settings > Your apps).
// 2) Put the two real email addresses below. They must be lowercase and must match firestore.rules.
// These values are not secrets. Your data is protected by the login and by firestore.rules.

export const firebaseConfig = {
  apiKey: "PASTE_HERE",
  authDomain: "PASTE_HERE",
  projectId: "PASTE_HERE",
  storageBucket: "PASTE_HERE",
  messagingSenderId: "PASTE_HERE",
  appId: "PASTE_HERE"
};

// "me" = Hils, "wife" = Mirs. Keep the keys "me" and "wife" exactly as they are.
export const PEOPLE = {
  me:   { name: "Hils", email: "hils-home@example.com" },
  wife: { name: "Mirs", email: "mirs-home@example.com" }
};
