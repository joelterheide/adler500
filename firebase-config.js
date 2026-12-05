// Firebase-Konfiguration für die Synchronisierung über mehrere Geräte.
// Solange hier `null` steht, läuft Adler 500 rein lokal und zeigt keine Anmeldung an.
// Anleitung: SYNC-SETUP.md. Diese Werte sind nicht geheim und dürfen öffentlich im Code stehen;
// geschützt werden die Daten durch die Regeln in firestore.rules.
window.ADLER_FIREBASE = null;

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
