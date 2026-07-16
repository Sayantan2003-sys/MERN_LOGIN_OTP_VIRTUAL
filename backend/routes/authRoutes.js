const express = require("express");
const router = express.Router();
const { body } = require("express-validator");
const { register, verifyOTP, } = require("../controllers/authController");
const { login, verifyLoginOTP, logout } = require("../controllers/loginController");
const authMiddleware = require("../middlewares/authMiddleware");
const { me } = require("../controllers/userController");


router.post("/register",
  [
    body("name")
      .notEmpty()
      .withMessage("Name is required"),

    body("email")
      .isEmail()
      .withMessage("Invalid Email"),

    body("password")
      .isLength({ min: 6 })
      .withMessage("Password must be at least 6 characters"),
  ],
  register
);

router.post("/verify-otp",
  [
    body("email")
      .isEmail()
      .withMessage("Invalid Email"),

    body("otp")
      .isLength({ min: 6, max: 6 })
      .withMessage("OTP must be 6 digits")
  ],
  verifyOTP
);

router.post("/login",
  [
    body("email")
      .isEmail()
      .withMessage("Invalid Email"),

    body("password")
      .notEmpty()
      .withMessage("Password is required"),
  ],
  login
);

router.post("/verify-login-otp",
  [
    body("email")
      .isEmail()
      .withMessage("Invalid Email"),

    body("otp")
      .isLength({ min: 6, max: 6 })
      .withMessage("OTP must be 6 digits"),
  ],
  verifyLoginOTP
);

router.post(
    "/logout",
    logout
);

router.get(
    "/me",
    authMiddleware,
    me
);

module.exports = router;