import admin from "firebase-admin";

// ------------ إعداد Firebase ------------
if (!admin.apps.length) {
  // تحتاج تحميل ملف الخدمة Service Account JSON من Firebase
  const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);

  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
    databaseURL: "https://led2-a60fb-default-rtdb.firebaseio.com"
  });
}

const db = admin.database();

// ------------ دالة التعامل مع الطلبات ------------
export default async function handler(req, res) {
  if (req.method === "POST") {
    const { led, status } = req.body;

    if (!led || !status) {
      return res.status(400).json({ error: "Missing 'led' or 'status' in request" });
    }

    try {
      await db.ref(`/leds/${led}/status`).set(status);
      return res.status(200).json({ message: `LED ${led} updated to ${status}` });
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  } else {
    res.status(405).json({ error: "Method not allowed" });
  }
}
