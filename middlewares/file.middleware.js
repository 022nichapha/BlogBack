const multer = require("multer");
const path = require("path");
const firebaseConfig = require("../config/firebase.config");

const {
  getStorage,
  ref,
  uploadBytesResumable,
  getDownloadURL,
} = require("firebase/storage");

const { initializeApp } = require("firebase/app");

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const firebaseStorage = getStorage(app);

// multer config
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 1 * 1024 * 1024 }, // 1MB
  fileFilter: (req, file, cb) => {
    checkFileType(file, cb);
  },
}).single("file"); // ต้องตรงกับ FormData.append("file", ...)

function checkFileType(file, cb) {
  const fileTypes = /jpeg|jpg|png|gif|webp/;
  const extName = fileTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = fileTypes.test(file.mimetype);

  if (mimetype && extName) {
    return cb(null, true);
  } else {
    cb(new Error("Images only!"));
  }
}

// upload to Firebase
async function uploadToFirebase(req, res, next) {
  if (!req.file) {
    return next();
  }

  try {
    const storageRef = ref(
      firebaseStorage,
      `uploads/${Date.now()}-${req.file.originalname}`
    );

    const metadata = {
      contentType: req.file.mimetype,
    };

    const snapshot = await uploadBytesResumable(
      storageRef,
      req.file.buffer,
      metadata
    );

    req.file.firebaseUrl = await getDownloadURL(snapshot.ref);
    next();
  } catch (error) {
    return res.status(500).json({
      message: error.message || "Firebase upload failed",
    });
  }
}

module.exports = { upload, uploadToFirebase };
