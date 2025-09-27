
import * as admin from 'firebase-admin';

// 환경 변수에서 서비스 계정 키(JSON 문자열)를 가져옵니다.
const serviceAccountString = process.env.FIREBASE_SERVICE_ACCOUNT_KEY;

if (!serviceAccountString) {
  throw new Error('FIREBASE_SERVICE_ACCOUNT_KEY 환경 변수가 설정되지 않았습니다.');
}

let serviceAccount;
try {
  serviceAccount = JSON.parse(serviceAccountString);
} catch (error) {
  throw new Error('FIREBASE_SERVICE_ACCOUNT_KEY 환경 변수가 올바른 JSON 형식이 아닙니다.');
}

// Firebase Admin SDK 초기화
if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET
  });
}

const firestore = admin.firestore();
const storage = admin.storage();

export { firestore, storage };
