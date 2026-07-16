const User = require("../models/User");
const OTP = require("../models/OTP");
const bcrypt = require("bcrypt");
const { validationResult } = require("express-validator");
const generateOTP = require("../utils/generateOTP");
const sendEmail = require("../utils/sendEmail");
const generateToken = require("../utils/generateToken");

const login = async (req, res) => {

    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                errors: errors.array()
            });
        }

        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            res.status(404).json({
                success: false,
                message: "Email Not Found",
            });
        }

        if (!user.isVerified) {
            return res.status(401).json({
                success: false,
                messages: "Please verify your account first",
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({
                success: false,
                message: "Password Is Invalid",
            });
        }
        // Delete Previous Login OTP
        await OTP.deleteMany({
            email,
            purpose: "login",
        });
        // Generate New OTP
        const otp = generateOTP();
        await OTP.create({
            email,
            otp,
            purpose: "login",
            expiresAt: new Date(Date.now() + 5 * 60 * 1000),
        });

        // Email Template
        const html = `
        <div style="font-family:Arial;padding:20px">

            <h2>VirtualR Login Verification</h2>

            <p>Your Login OTP is</p>

            <h1>${otp}</h1>

            <p>This OTP is valid for 5 minutes.</p>

            <p>Do not share this OTP.</p>

        </div>
        `;
        await sendEmail(email, "VirtualR Login OTP", html);
        res.status(200).json({
            success: true,
            message: "Login OTP Sent Successfully",
            email,
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            success: false,
            message: "Server Error",
        });
    }
};

// ============================
// VERIFY LOGIN OTP
// ============================
const verifyLoginOTP = async (req, res) => {

    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                errors: errors.array()
            });
        }

        const { email, otp } = req.body;

        const otpData = await OTP.findOne({
            email,
            otp,
            purpose: "login"
        });

        if (!otpData) {
            return res.status(400).json({
                success: false,
                message: "Invalid OTP"
            });
        }
        // Check Expiry
        if (otpData.expiresAt < new Date()) {
            await OTP.deleteOne({ _id: otpData._id });

            return res.status(400).json({
                success: false,
                message: "OTP Expired",
            });
        }
        // Find User
        const user = await User.findOne({ email });

        // Generate JWT
        const token = generateToken(user._id);

        // Save Cookie
        res.cookie("token", token, {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            maxAge: 6 * 24 * 60 * 60 * 1000
        });

        // Delete OTP
        await OTP.deleteOne
            ({
                _id: otpData._id
            });

        res.status(200).json({
            success: true,
            message: "Login Successful",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
            },
        });

    } catch (error) {

        console.log(error);
        res.status(500).json({
            success: false,
            message: "Server Error",
        });

    }
}

// ============================
// LOGOUT
// ============================
 
const logout = (req, res) => {
    res.clearCookie("token");
    res.status(200).json({
        success: true,
        message: "Logout Successfull"
    });
}


module.exports = { login, verifyLoginOTP, logout };