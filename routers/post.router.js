const express = require("express");
const router = express.Router();

// 1. ดึง Middleware ออกมาเป็น Object (ต้องมี { } เพราะไฟล์ middleware ส่งออกมาเป็นคู่)
const { upload, uploadToFirebase } = require("../middlewares/upload.middleware");

const verifyToken = require("../middlewares/authJWT.middleware");
const { 
  createPost, 
  getPosts, 
  getById, 
  getByAuthorId, 
  updatePost, 
  deletePost 
} = require("../controllers/post.controller");

// ===== GET ROUTES =====
router.get("/", getPosts);
router.get("/author/:id", getByAuthorId);
router.get("/:id", getById);

// ===== POST ROUTE (สร้างโพสต์) =====
// 🚩 ลำดับสำคัญมาก: 
// 1. verifyToken (เช็คสิทธิ์) 
// 2. upload.single (แกะ FormData ให้ req.body มีค่า) 
// 3. uploadToFirebase (ส่งรูปไป Cloud เพื่อเอา firebaseUrl)
// 4. createPost (บันทึกลง Database)
router.post(
  "/", 
  verifyToken, 
  upload.single("file"), 
  uploadToFirebase, 
  createPost
);

// ===== PUT ROUTE (แก้ไขโพสต์) =====
router.put(
  "/:id", 
  verifyToken, 
  upload.single("file"), 
  uploadToFirebase, 
  updatePost
);

// ===== DELETE ROUTE =====
router.delete("/:id", verifyToken, deletePost);

module.exports = router;