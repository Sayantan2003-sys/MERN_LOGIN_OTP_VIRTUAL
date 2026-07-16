const User = require("../models/User");
const OTP = require("../models/OTP");
const bcrypt = require("bcrypt");
const { validationResult } = require("express-validator");
const generateOTP = require("../utils/generateOTP");
const sendEmail = require("../utils/sendEmail");
const jwt = require("jsonwebtoken");

const register = async (req, res) => {
  try {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array(),
      });
    }

    const { name, email, password } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Email Already Registered",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      isVerified: false
    });

    await OTP.deleteMany({
      email,
      purpose: "register",
    });

    const otp = generateOTP();
    await OTP.create({
      email,
      otp,
      purpose: "register",
      expiresAt: new Date(Date.now() + 5 * 60 * 1000),
    });

    const html = `
      <div style="font-family:Arial;padding:20px">
          <h2>VirtualR Verification</h2>

          <p>Your OTP is</p>

          <h1>${otp}</h1>

          <p>This OTP is valid for 5 minutes.</p>

          <p>Do not share this OTP.</p>
      </div>`
    await sendEmail(email, "VirtualR Verification OTP", html)
    res.status(201).json({
      success: true,
      message: "OTP sent successfully",
      email: user.email,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

const verifyOTP = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array(),
      });
    }

    const { email, otp } = req.body;
    // Check user exists
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User Not Found",
      });
    }

    // Find OTP
    const otpData = await OTP.findOne({
      email,
      otp,
      purpose: "register",
    });
    if (!otpData) {
      return res.status(400).json({
        success: false,
        message: "OTP Is Invalid",
      });
    }

    // Check expiry
    if (otpData.expiresAt < new Date()) {
      await OTP.deleteOne({ _id: otpData._id });
      return res.status(400).json({
        success: false,
        message: "OTP Is Expired"
      });
    }

    // Verify User
    user.isVerified = true;
    await user.save();

    // Generate Token
    const token = jwt.sign(
      {
        id: user._id,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: process.env.JWT_EXPIRE,
      }
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
    });
    
    // Delete OTP after verification
    await OTP.deleteOne({
      _id: otpData._id,
    });
    res.status(200).json({
      success: true,
      message: "Account Verified Successfully",
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
}

module.exports = {
  register, verifyOTP
};