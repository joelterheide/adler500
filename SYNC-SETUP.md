# Synchronisierung einrichten (Google-Anmeldung)

Damit man sich in Adler 500 mit Google anmelden kann und die Texte auf allen Geräten gleich sind, braucht die App ein kostenloses **Firebase-Projekt**. Das dauert etwa 10 Minuten. Solange `firebase-config.js` leer ist (`null`), läuft die App wie bisher rein lokal.

## 1. Projekt anlegen
1. <https://console.firebase.google.com> öffnen und mit deinem Google-Konto anmelden.
2. **Projekt erstellen** → Name z. B. `adler500` → Google Analytics **ausschalten** → Projekt erstellen.

## 2. Web-App registrieren
1. In der Projektübersicht auf das Symbol **`</>`** (Web) klicken.
2. App-Name `Adler 500`, „Firebase Hosting“ **nicht** ankreuzen → **App registrieren**.
3. Es erscheint ein Code-Block mit `const firebaseConfig = { apiKey: …, authDomain: …, … }`. Diesen Block kopieren.
   Die Werte sind nicht geheim; geschützt werden die Daten durch die Firestore-Regeln (Schritt 5).

## 3. Google-Anmeldung einschalten
1. Links **Build → Authentication** → **Jetzt starten**.
2. Reiter **Anmeldemethode** → **Google** → **Aktivieren**, deine E-Mail als Support-Adresse wählen → **Speichern**.

### Optional: Anmeldung mit E-Mail und Passwort
Im selben Reiter **Anmeldemethode** → **Neuen Anbieter hinzufügen** → **E-Mail-Adresse/Passwort** → den ersten Schalter **Aktivieren** (den zweiten, „E-Mail-Link“, aus lassen) → **Speichern**.

## 4. Deine Adressen freigeben
**Authentication → Einstellungen → Autorisierte Domains → Domain hinzufügen**:
- `adler500.tehh.de`
- deine GitHub-Pages-Adresse, also `<benutzername>.github.io`

Ohne diesen Schritt meldet die App „Diese Adresse ist in Firebase nicht freigegeben“.

## 5. Datenbank anlegen
1. Links **Build → Firestore Database** → **Datenbank erstellen**.
2. Standort **`europe-west3 (Frankfurt)`** wählen (lässt sich später nicht ändern).
3. **Im Produktionsmodus starten**.
4. Reiter **Regeln**: den gesamten Inhalt von [`firestore.rules`](firestore.rules) einfügen → **Veröffentlichen**.
   Damit kann jede angemeldete Person nur ihre eigenen Texte lesen und schreiben.

## 6. Konfiguration eintragen
In [`firebase-config.js`](firebase-config.js) `null` durch das kopierte Objekt ersetzen, z. B.:

```js
window.ADLER_FIREBASE = {
  apiKey: "AIza…",
  authDomain: "adler500-xxxx.firebaseapp.com",
  projectId: "adler500-xxxx",
  storageBucket: "adler500-xxxx.appspot.com",
  messagingSenderId: "…",
  appId: "1:…:web:…"
};
```

Alternativ das Objekt einfach an Claude schicken, dann wird es eingetragen.

## 7. Datenschutzerklärung ausfüllen
Weil auch andere die App nutzen, braucht sie eine Datenschutzerklärung. In [`datenschutz.html`](datenschutz.html) die gelb markierten Platzhalter (Name, Anschrift, E-Mail) ersetzen. Die Vorlage ist keine Rechtsberatung, im Zweifel prüfen lassen oder mit einem Datenschutz-Generator abgleichen.

## Gut zu wissen
- **Kosten:** Der kostenlose Firebase-Tarif (Spark) reicht für viele Personen locker aus.
- **Name im Anmeldefenster:** Google zeigt dort zunächst die Projektadresse. Einen schöneren Namen und ein Logo stellst du in der Google Cloud Console unter „OAuth-Zustimmungsbildschirm“ ein.
- **Apple-Anmeldung** lässt sich später ergänzen (braucht das Apple Developer Program, 99 €/Jahr).
- **Home-Bildschirm-App auf dem iPhone:** Die Anmeldung läuft über ein Google-Fenster. Falls das in der installierten App nicht klappt, Bescheid geben – dafür gibt es eine Zusatzlösung mit einer Anmeldeseite auf der eigenen Domain.
