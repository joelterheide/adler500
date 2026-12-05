// Firebase-Konfiguration für die Synchronisierung über mehrere Geräte.
// Solange hier `null` steht, läuft Adler 500 rein lokal und zeigt keine Anmeldung an.
// Anleitung: SYNC-SETUP.md. Diese Werte sind nicht geheim und dürfen öffentlich im Code stehen;
// geschützt werden die Daten durch die Regeln in firestore.rules.
window.ADLER_FIREBASE = {
  apiKey: "AIzaSyBOs8FZ63suN6KRTkv7JGjiEqm34t1dYIY",
  authDomain: "adler500-f68f6.firebaseapp.com",
  projectId: "adler500-f68f6",
  storageBucket: "adler500-f68f6.firebasestorage.app",
  messagingSenderId: "452981831058",
  appId: "1:452981831058:web:c59850a1017eb9c1b93d4b"
};

/* Beispiel – ersetze `null` oben durch dein Objekt aus der Firebase-Konsole:
window.ADLER_FIREBASE = {
  apiKey: "AIza…",
  authDomain: "dein-projekt.firebaseapp.com",
  projectId: "dein-projekt",
  storageBucket: "dein-projekt.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123"
};
*/
