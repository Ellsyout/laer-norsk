/* =========================================================
   Konfigurace Firebase (přihlášení a záloha postupu)
   ---------------------------------------------------------
   Dokud je tu null, aplikace funguje normálně, jen bez přihlášení.
   Po vytvoření projektu ve Firebase sem vlož objekt firebaseConfig
   z Nastavení projektu → Tvoje aplikace → Web, například:

   window.FIREBASE_CONFIG = {
     apiKey: "…",
     authDomain: "…firebaseapp.com",
     projectId: "…",
     storageBucket: "…",
     messagingSenderId: "…",
     appId: "…"
   };

   Tyto údaje nejsou tajné – jsou určené k vložení do webové stránky.
   Data chrání pravidla Firestore (soubor firestore.rules).
   ========================================================= */
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyC915zM9IFisTPRAWdFuqdErPU5GaKUfbA",
  authDomain: "laer-norsk-753d4.firebaseapp.com",
  projectId: "laer-norsk-753d4",
  storageBucket: "laer-norsk-753d4.firebasestorage.app",
  messagingSenderId: "829128897153",
  appId: "1:829128897153:web:1199662f3a096a1ce51380"
};
