const express = require("express");
const router = express.Router();

const verifyToken = require("../middlewares/authJWT.middleware");

const {
  createPost,
  getPosts,
  getById,
  getByAuthorId,
  updatePost,
  deletePost,
} = require("../controllers/post.controller");

// ===== GET =====
router.get("/", getPosts);
router.get("/author/:id", getByAuthorId); // ✅ ต้องอยู่ก่อน
router.get("/:id", getById);

// ===== POST =====
router.post("/", verifyToken, createPost);

// ===== PUT =====
router.put("/:id", verifyToken, updatePost);

// ===== DELETE =====
router.delete("/:id", verifyToken, deletePost);

module.exports = router;
