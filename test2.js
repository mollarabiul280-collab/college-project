import { initializeApp } from 'firebase/app';
import { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { getFirestore, doc, getDoc, setDoc } from 'firebase/firestore';
import fs from 'fs';

const config = JSON.parse(fs.readFileSync('./firebase-applet-config.json', 'utf8'));
const app = initializeApp(config);
const auth = getAuth(app);
const db = getFirestore(app, config.firestoreDatabaseId);

async function test() {
  try {
    let cred;
    try {
      cred = await signInWithEmailAndPassword(auth, 'admin@example.com', 'admin123');
    } catch(err) {
      console.log('creating admin...', err.code);
      cred = await createUserWithEmailAndPassword(auth, 'admin@example.com', 'admin123');
    }
    console.log("Logged in:", cred.user.uid);
    const dref = doc(db, 'users', cred.user.uid);
    await setDoc(dref, { uid: cred.user.uid, role: 'patient' });
    let snap = await getDoc(dref);
    console.log("Role:", snap.data().role);
  } catch(e) {
    console.error("Test failed:", e);
  }
}
test();
