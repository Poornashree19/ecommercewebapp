const express = require("express");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const router = express.Router();


function authMiddleware(req, res, next) {
  const token = req.headers["authorization"];
  if (!token) return res.status(403).json({ error: "No token" });

  jwt.verify(token.split(" ")[1], process.env.JWT_SECRET, (err, decoded) => {
    if (err) return res.status(403).json({ error: "Invalid token" });
    req.userId = decoded.id;
    next();
  });
}


router.post("/add", authMiddleware, async (req, res) => {
  const { productId, quantity } = req.body;
  const user = await User.findById(req.userId);

  const existing = user.cart.find(item => item.productId == productId);
  if (existing) {
    existing.quantity += quantity;
  } else {
    user.cart.push({ productId, quantity });
  }

  await user.save();
  res.json(user.cart);
});


router.get("/", authMiddleware, async (req, res) => {
  const user = await User.findById(req.userId).populate("cart.productId");
  res.json(user.cart);
});

module.exports = router;
