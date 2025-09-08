const express = require("express");
const Product = require("../models/Product");

const router = express.Router();


router.post("/", async (req, res) => {
  const product = new Product(req.body);
  await product.save();
  res.json(product);
});


router.get("/", async (req, res) => {
  const { category, minPrice, maxPrice } = req.query;
  let filter = {};
  if (category) filter.category = category;
  if (minPrice || maxPrice) filter.price = {};
  if (minPrice) filter.price.$gte = Number(minPrice);
  if (maxPrice) filter.price.$lte = Number(maxPrice);

  const products = await Product.find(filter);
  res.json(products);
});

module.exports = router;
