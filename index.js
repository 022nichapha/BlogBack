const express = require("express");
require("dotenv").config();
const cors = require("cors");
const mongoose = require("mongoose");

const userRouter = require("./routers/user.router");
const postRouter = require("./routers/post.router");

const app = express();

// ✅ ตั้งค่า fallback และตัวแปรสภาพแวดล้อม
const PORT = process.env.PORT || 3000;
const BASE_URL = process.env.BASE_URL || "*";
const DB_URL = process.env.DB_URL;

// ✅ Middleware พื้นฐาน
app.use(
  cors({
    origin: BASE_URL,
    credentials: true,
  })
);
app.use(express.json()); // สำหรับอ่าน JSON body
app.use(express.urlencoded({ extended: true })); // สำหรับอ่าน URL-encoded body

// ✅ Test route
app.get("/", (req, res) => {
  res.send("<h1>Welcome to SE NPRU Blog Restful API</h1>");
});

// ✅ เชื่อมต่อ MongoDB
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

// ✅ Routes
app.use("/api/v1/user", userRouter);
app.use("/api/v1/post", postRouter);

// ✅ Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});