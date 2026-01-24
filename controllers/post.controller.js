const PostModel = require("../models/Post");

// ================= CREATE POST =================
const createPost = async (req, res) => {
  try {
    // ป้องกันการ crash ถ้า req.body ไม่ถูกส่งมา
    if (!req.body) {
      return res.status(400).json({ message: "ข้อมูลที่ส่งมาไม่ถูกต้อง" });
    }

    const { title, summary, content } = req.body;
    const authorId = req.authorId;

    // 1. ตรวจสอบว่ากรอกข้อมูลตัวอักษรครบไหม
    if (!title || !summary || !content) {
      return res.status(400).json({
        message: "กรุณากรอกข้อมูลให้ครบถ้วน (หัวข้อ, เรื่องย่อ, เนื้อหา)",
      });
    }

    // 2. ตรวจสอบไฟล์รูปภาพ (ต้องผ่าน middleware uploadToFirebase มาก่อน)
    if (!req.file || !req.file.firebaseUrl) {
      return res.status(400).json({
        message: "กรุณาอัปโหลดรูปภาพประกอบด้วยครับ",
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
      message: "สร้างโพสต์ใหม่สำเร็จแล้ว",
      data: postDoc,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message || "ไม่สามารถสร้างโพสต์ได้ในขณะนี้",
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
      message: error.message || "ไม่สามารถดึงข้อมูลโพสต์ได้",
    });
  }
};

// ================= GET POST BY ID =================
const getById = async (req, res) => {
  try {
    const post = await PostModel.findById(req.params.id)
      .populate("author", ["username"]);

    if (!post) {
      return res.status(404).json({ message: "ไม่พบโพสต์ที่ต้องการ" });
    }

    res.json(post);
  } catch (error) {
    res.status(500).json({
      message: error.message || "เกิดข้อผิดพลาดในการดึงข้อมูลโพสต์",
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
      message: error.message || "ไม่สามารถดึงโพสต์ของผู้เขียนท่านนี้ได้",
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
        message: "คุณไม่มีสิทธิ์แก้ไขโพสต์นี้ หรือไม่พบโพสต์",
      });
    }

    // อัปเดตเฉพาะที่มีการส่งมาใหม่ ถ้าไม่มีให้ใช้ค่าเดิม
    post.title = req.body.title || post.title;
    post.summary = req.body.summary || post.summary;
    post.content = req.body.content || post.content;

    // ตรวจสอบรูปภาพใหม่ (ถ้ามี)
    if (req.file && req.file.firebaseUrl) {
      post.cover = req.file.firebaseUrl;
      post.supabaseURL = req.file.firebaseUrl;
    }

    await post.save();
    res.json({ message: "อัปเดตโพสต์สำเร็จ" });
  } catch (error) {
    res.status(500).json({
      message: error.message || "ไม่สามารถอัปเดตโพสต์ได้",
    });
  }
};

// ================= DELETE POST =================
const deletePost = async (req, res) => {
  try {
    // ลบโดยตรวจสอบความเป็นเจ้าของโพสต์
    const post = await PostModel.findOneAndDelete({
      _id: req.params.id,
      author: req.authorId,
    });

    if (!post) {
      return res.status(404).json({ message: "ไม่พบโพสต์ที่ต้องการลบ หรือคุณไม่มีสิทธิ์ลบ" });
    }

    res.json({ message: "ลบโพสต์สำเร็จ" });
  } catch (error) {
    res.status(500).json({
      message: error.message || "ไม่สามารถลบโพสต์ได้",
    });
  }
};

module.exports = {
  createPost,
  getPosts,
  getById,
  getByAuthorId,
  updatePost,
  deletePost,
};