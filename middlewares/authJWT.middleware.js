const jwt = require("jsonwebtoken");
require("dotenv").config();
const secret = process.env.SECRET;

const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  // ตรวจว่ามี Authorization header ไหม
  if (!authHeader) {
    return res.status(401).json({ message: "Token is missing" });
  }

  // แยก Bearer token
  const token = authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "Invalid token format" });
  }

  jwt.verify(token, secret, (err, decoded) => {
    if (err) {
      return res.status(403).json({ message: "Access Forbidden" });
    }

    req.username = decoded.username;
    req.authorId = decoded.id;
    next();
  });
};

module.exports = { verifyToken };
