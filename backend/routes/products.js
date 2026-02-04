const router = require("express").Router();
const Product = require("../models/Product");

router.get("/", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

router.post("/", async (req, res) => {
  await Product.create(req.body);
  res.json({ message: "Product added" });
});

module.exports = router;
