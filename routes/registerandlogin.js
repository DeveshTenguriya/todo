const express = require("express");
const userModel = require("../modules/user");
const bcrypt = require("bcrypt");
const { body, validationResult } = require("express-validator");
const jwt = require("jsonwebtoken");

const router = express.Router();

// Route to render the registration page
router.get("/register", (req, res) => {
  res.render("register");
});

router.post(
  "/register-information",
  body("username")
    .trim()
    .isLength({ min: 3 })
    .withMessage("Username must be at least 3 characters long"),
  body("email")
    .trim()
    .isEmail()
    .isLength({ min: 8 })
    .withMessage("Email must be at least 8 characters long"),
  body("password")
    .trim()
    .isLength({ min: 5 })
    .withMessage("password must be at least 5 characters long"),

  async (req, res) => {
    const error = validationResult(req);

    if (!error.isEmpty()) {
      return res
        .status(400)
        .json({ errors: error.array(), message: "Entered data is not valid" });
    }

    const { username, email, password } = req.body;

    const hashpassword = await bcrypt.hash(password, 10);

    const newuser = await userModel.create({
      UserName: username,
      Gmail: email,
      Passcode: hashpassword,
    });

    res.redirect("/user/login");
    console.log(req.body);
  }
);

// Route to render the login page
router.get("/login", (req, res) => {
  res.render("login");
});

router.post(
  "/login-information",
  body("username").trim().isLength({ min: 3 }),
  body("password").trim().isLength({ min: 5 }),

  async (req, res) => {
    const error = validationResult(req);

    if (!error.isEmpty()) {
      return res
        .status(400)
        .json({ errors: error.array(), message: "Entered data is not valid" });
    }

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

    const token = jwt.sign(
      {
        id: user._id,
        username: user.UserName,
        email: user.Gmail,
      },
      process.env.JWT_SECRET
    );

    res.cookie("token", token);

    res.redirect("/auth/dashboard");
  }
);

module.exports = router;
