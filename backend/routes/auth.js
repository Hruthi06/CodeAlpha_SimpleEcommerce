const router = require("express").Router();
const User = require("../models/User");

router.post("/register", async (req, res) => {
  await User.create(req.body);
  res.json({ message: "User registered" });
});

router.post("/login", async (req, res) => {
  const user = await User.findOne(req.body);
  if (!user) return res.status(400).json({ message: "Invalid credentials" });
  res.json({ message: "Login success", user });
});

module.exports = router;
