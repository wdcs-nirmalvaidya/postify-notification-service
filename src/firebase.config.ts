import * as admin from 'firebase-admin';
import * as fs from 'fs';
import * as path from 'path';

const initializeFirebase = () => {
  if (admin.apps.length > 0) return;

  const serviceAccountPath = path.resolve(process.cwd(), 'firebase-key.json');
  
  try {
    if (fs.existsSync(serviceAccountPath)) {
      const serviceAccount = JSON.parse(fs.readFileSync(serviceAccountPath, 'utf8'));
      admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
      });
      console.log('✅ Firebase Admin initialized successfully using firebase-key.json');
      return;
    }
  } catch (error) {
    console.error('⚠️ Could not initialize Firebase from firebase-key.json:', error.message);
  }

  // Fallback to environment variables
  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_PRIVATE_KEY;

  if (!projectId || !clientEmail || !privateKey) {
    console.warn(
      '⚠️ Missing Firebase environment variables and firebase-key.json is not found or invalid.',
    );
    return;
  }

  try {
    admin.initializeApp({
      credential: admin.credential.cert({
        projectId,
        clientEmail,
        privateKey: privateKey.replace(/\\n/g, '\n'),
      }),
    });
    console.log('✅ Firebase Admin initialized successfully using environment variables');
  } catch (error) {
    console.error('❌ Error initializing Firebase Admin:', error);
  }
};

export default initializeFirebase;
