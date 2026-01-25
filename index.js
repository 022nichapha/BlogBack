const express = require("express");
require("dotenv").config();
const cors = require("cors");
const mongoose = require("mongoose");

const userRouter = require("./routers/user.router");
const postRouter = require("./routers/post.router");

const app = express();

// ✅ 1. ตั้งค่าตัวแปรสภาพแวดล้อม
const PORT = process.env.PORT || 3000;
const DB_URL = process.env.DB_URL;
// ดึง URL ของหน้าบ้านจาก .env ถ้าไม่มีให้ใช้ "*" (แต่แนะนำให้ใส่ใน .env ของ Render ครับ)
const BASE_URL = process.env.BASE_URL || "https://blog-mern-ll4u.vercel.app";

// ✅ 2. ตั้งค่า CORS (ประกาศที่เดียวพอ)
app.use(
  cors({
    origin: BASE_URL,
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
  })
);

// ✅ 3. Middleware สำหรับอ่านข้อมูล
app.use(express.json()); 
app.use(express.urlencoded({ extended: true }));

// ✅ 4. Test route
app.get("/", (req, res) => {
  res.send("<h1>Welcome to SE NPRU Blog Restful API</h1>");
});

// ✅ 5. Routes
app.use("/api/v1/user", userRouter);
app.use("/api/v1/post", postRouter);

// ✅ 6. เชื่อมต่อ MongoDB
if (!DB_URL) {
  console.error("❌ DB_URL is missing in .env");
} else {
  mongoose
    .connect(DB_URL)
    .then(() => console.log("✅ MongoDB connected"))
    .catch((err) =>
      console.error("❌ MongoDB connection error:", err.message)
    );
}

// ✅ 7. Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});