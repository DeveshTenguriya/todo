const express = require("express");
const userModel = require("../modules/user");
const bcrypt = require("bcrypt");

const router = express.Router();

router.get("/register", (req, res) => {
  res.render("register");
});

router.post("/register-information", async (req, res) => {
  const { username, email, password } = req.body;

  const hashpassword = await bcrypt.hash(password, 10);

  const newuser = await userModel.create({
    UserName: username,
    Gmail: email,
    Passcode: hashpassword,
  });

  res.redirect("/user/login");
  console.log(req.body);
});

router.get("/login", (req, res) => {
  res.render("login");
});

router.post("/login-information", async (req, res) => {
  const { username, password } = req.body;

  const user = await userModel.findOne({ UserName: username });

  if (!user) {
    return res
      .status(400)
      .json({ message: "username or password is incorrect" });
  }

  const isPasswordValid = await bcrypt.compare(password, user.Passcode);

  if (!isPasswordValid) {
    return res
      .status(400)
      .json({ message: "username or password is incorrect" });
  }

  res.send("login successful");
 
});

module.exports = router;
