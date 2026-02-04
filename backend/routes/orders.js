const router = require("express").Router();
const Order = require("../models/Order");

router.post("/", async (req, res) => {
  await Order.create(req.body);
  res.json({ message: "Order placed" });
});

module.exports = router;
