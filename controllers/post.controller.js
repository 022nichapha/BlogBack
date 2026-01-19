const PostModel = require("../models/Post");

// ================= CREATE POST =================
const createPost = async (req, res) => {
  try {
    const { title, summary, content } = req.body;
    const authorId = req.authorId;

    // ตรวจ body
    if (!title || !summary || !content) {
      return res.status(400).json({
        message: "Please provide all fields",
      });
    }

    // ตรวจไฟล์จาก multer
    if (!req.file || !req.file.firebaseUrl) {
      return res.status(400).json({
        message: "Image is required",
      });
    }

    const postDoc = await PostModel.create({
      title,
      summary,
      content,
      cover: req.file.firebaseUrl,
      supabaseURL: req.file.firebaseUrl,
      author: authorId,
    });

    res.status(201).json({
      message: "Create a new post successfully",
      data: postDoc,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message || "Cannot create post",
    });
  }
};

// ================= GET ALL POSTS =================
const getPosts = async (req, res) => {
  try {
    const posts = await PostModel.find()
      .populate("author", ["username"])
      .sort({ createdAt: -1 });

    res.json(posts);
  } catch (error) {
    res.status(500).json({
      message: error.message || "Cannot get posts",
    });
  }
};

// ================= GET POST BY ID =================
const getById = async (req, res) => {
  try {
    const post = await PostModel.findById(req.params.id)
      .populate("author", ["username"]);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    res.json(post);
  } catch (error) {
    res.status(500).json({
      message: error.message || "Cannot get post",
    });
  }
};

// ================= GET POSTS BY AUTHOR =================
const getByAuthorId = async (req, res) => {
  try {
    const posts = await PostModel.find({ author: req.params.id })
      .populate("author", ["username"])
      .sort({ createdAt: -1 });

    res.json(posts);
  } catch (error) {
    res.status(500).json({
      message: error.message || "Cannot get posts by author",
    });
  }
};

// ================= UPDATE POST =================
const updatePost = async (req, res) => {
  try {
    const post = await PostModel.findOne({
      _id: req.params.id,
      author: req.authorId,
    });

    if (!post) {
      return res.status(403).json({
        message: "Unauthorized",
      });
    }

    post.title = req.body.title;
    post.summary = req.body.summary;
    post.content = req.body.content;

    await post.save();
    res.json({ message: "Post updated successfully" });
  } catch (error) {
    res.status(500).json({
      message: error.message || "Cannot update post",
    });
  }
};

// ================= DELETE POST =================
const deletePost = async (req, res) => {
  try {
    const post = await PostModel.findOneAndDelete({
      _id: req.params.id,
      author: req.authorId,
    });

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    res.json({ message: "Post deleted successfully" });
  } catch (error) {
    res.status(500).json({
      message: error.message || "Cannot delete post",
    });
  }
};

// ✅ สำคัญที่สุด (ห้ามลืม)
module.exports = {
  createPost,
  getPosts,
  getById,
  getByAuthorId,
  updatePost,
  deletePost,
};
