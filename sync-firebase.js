// Adler 500 – Anbindung an Firebase (Google-Anmeldung + Firestore).
// Wird nur geladen, wenn in firebase-config.js eine Konfiguration steht.
// Daten liegen unter users/{uid}/docs/{docId}; die Regeln in firestore.rules
// erlauben jeder Person nur den Zugriff auf ihre eigenen Texte.
const V = '10.12.2', B = `https://www.gstatic.com/firebasejs/${V}/`;
let A, F, auth, db, cb, unsub = null;

export async function start(config, callbacks) {
  cb = callbacks;
  const [appMod, authMod, fsMod] = await Promise.all([
    import(B + 'firebase-app.js'), import(B + 'firebase-auth.js'), import(B + 'firebase-firestore.js')
  ]);
  A = authMod; F = fsMod;
  const app = appMod.initializeApp(config);
  auth = A.initializeAuth(app, {
    persistence: [A.indexedDBLocalPersistence, A.browserLocalPersistence],
    popupRedirectResolver: A.browserPopupRedirectResolver
  });
  auth.languageCode = 'de';
  try {
    db = F.initializeFirestore(app, { ignoreUndefinedProperties: true, localCache: F.persistentLocalCache({ tabManager: F.persistentMultipleTabManager() }) });
  } catch {
    db = F.initializeFirestore(app, { ignoreUndefinedProperties: true });
  }
  A.getRedirectResult(auth).catch(e => cb.onError(e));
  A.onAuthStateChanged(auth, user => {
    if (unsub) { unsub(); unsub = null; }
    const provider = user && user.providerData[0] ? user.providerData[0].providerId : '';
    cb.onUser(user ? { uid: user.uid, name: user.displayName || '', email: user.email || '', provider } : null);
    if (!user) return;
    unsub = F.onSnapshot(F.collection(db, 'users', user.uid, 'docs'), { includeMetadataChanges: false }, snap => {
      const list = snap.docChanges().filter(c => c.type !== 'removed').map(c => ({ id: c.doc.id, ...c.doc.data() }));
      cb.onRemote(list, snap.metadata.fromCache);
    }, e => cb.onError(e));
  });
}

export async function signIn() {
  const p = new A.GoogleAuthProvider();
  p.setCustomParameters({ prompt: 'select_account' });
  try { await A.signInWithPopup(auth, p); }
  catch (e) {
    if (e.code === 'auth/popup-blocked' || e.code === 'auth/operation-not-supported-in-this-environment') return A.signInWithRedirect(auth, p);
    if (e.code === 'auth/popup-closed-by-user' || e.code === 'auth/cancelled-popup-request') return;
    throw e;
  }
}

export const signOut = () => A.signOut(auth);

// Anmeldung mit E-Mail und Passwort
export const signInEmail = (email, pw) => A.signInWithEmailAndPassword(auth, email, pw);
export const signUpEmail = (email, pw) => A.createUserWithEmailAndPassword(auth, email, pw);
export const resetPassword = email => A.sendPasswordResetEmail(auth, email);

// upserts: vollständige Texte; deletes: [[id, Zeitpunkt]] – als Grabstein, damit andere Geräte mitlöschen
export async function write(uid, upserts, deletes) {
  const ops = [...upserts.map(d => ['set', d]), ...deletes.map(([id, ts]) => ['del', id, ts])];
  for (let i = 0; i < ops.length; i += 400) {
    const b = F.writeBatch(db);
    for (const o of ops.slice(i, i + 400)) {
      if (o[0] === 'set') b.set(F.doc(db, 'users', uid, 'docs', o[1].id), o[1]);
      else b.set(F.doc(db, 'users', uid, 'docs', o[1]), { deleted: true, updated: o[2] });
    }
    await b.commit();
  }
}

// Alle Cloud-Daten und das Konto selbst löschen (Recht auf Löschung)
export async function deleteEverything(uid, pw) {
  const u = auth.currentUser;
  // E-Mail-Konten bestätigen vorab mit dem Passwort (Firebase verlangt eine frische Anmeldung)
  if (pw && u.email) await A.reauthenticateWithCredential(u, A.EmailAuthProvider.credential(u.email, pw));
  const snap = await F.getDocs(F.collection(db, 'users', uid, 'docs'));
  for (let i = 0; i < snap.docs.length; i += 400) {
    const b = F.writeBatch(db);
    snap.docs.slice(i, i + 400).forEach(d => b.delete(d.ref));
    await b.commit();
  }
  try { await A.deleteUser(u); }
  catch (e) {
    if (e.code !== 'auth/requires-recent-login') throw e;
    await A.reauthenticateWithPopup(u, new A.GoogleAuthProvider());
    await A.deleteUser(u);
  }
}
