const express = require("express");
require("dotenv").config();
const cors = require("cors");
const mongoose = require("mongoose");

const userRouter = require("./routers/user.router");
const postRouter = require("./routers/post.router");

const app = express();

// ✅ fallback กัน crash
const PORT = process.env.PORT || 3000;
const BASE_URL = process.env.BASE_URL || "*";
const DB_URL = process.env.DB_URL;

// middleware
app.use(
  cors({
    origin: BASE_URL,
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// test route
app.get("/", (req, res) => {
  res.send("<h1>Welcome to SE NPRU Blog Restful API</h1>");
});

// mongodb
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

// routes
app.use("/api/v1/user", userRouter);
app.use("/api/v1/post", postRouter);

// start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
