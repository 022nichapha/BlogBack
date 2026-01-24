const multer = require("multer");
const path = require("path");
const firebaseConfig = require("../config/firebase.config");
const { getStorage, ref, uploadBytesResumable, getDownloadURL } = require("firebase/storage");
const { initializeApp } = require("firebase/app");

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const firebaseStorage = getStorage(app);

// 🚩 แก้จุดนี้: ลบ .single("file") ออก เพื่อให้เรียกใช้ใน Router ได้อิสระ
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }, // ขยายเป็น 5MB กันเหนียว
  fileFilter: (req, file, cb) => {
    const fileTypes = /jpeg|jpg|png|gif|webp/;
    const extName = fileTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = fileTypes.test(file.mimetype);

    if (mimetype && extName) {
      return cb(null, true);
    } else {
      cb(new Error("รองรับเฉพาะไฟล์รูปภาพเท่านั้น! (jpeg, jpg, png, gif, webp)"));
    }
  },
});

async function uploadToFirebase(req, res, next) {
  if (!req.file) return next();

  try {
    const storageRef = ref(
      firebaseStorage,
      `uploads/${Date.now()}-${req.file.originalname}`
    );

    const metadata = { contentType: req.file.mimetype };
    const snapshot = await uploadBytesResumable(storageRef, req.file.buffer, metadata);

    // 🚩 บรรทัดสำคัญ: สร้าง URL เพื่อส่งให้ Controller
    req.file.firebaseUrl = await getDownloadURL(snapshot.ref);
    next();
  } catch (error) {
    console.error("Firebase Upload Error:", error);
    return res.status(500).json({
      message: "ไม่สามารถอัปโหลดรูปภาพไปยัง Firebase ได้: " + error.message,
    });
  }
}

module.exports = { upload, uploadToFirebase };