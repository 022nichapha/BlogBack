const express = require("express");
const router = express.Router();

const { verifyToken } = require("../middlewares/authJWT.middleware");
const {
  getAllPosts,
  getPostById,
  getPostByAuthorId,
  createPost,
  updatePost,
  deletePost,
} = require("../controllers/post.controller");

// 🔓 Public routes
router.get("/", getAllPosts);
router.get("/:id", getPostById);
router.get("/author/:id", getPostByAuthorId);

// 🔒 Protected routes (ต้องมี token)
router.post("/", verifyToken, createPost);
router.put("/:id", verifyToken, updatePost);
router.delete("/:id", verifyToken, deletePost);

module.exports = router;
