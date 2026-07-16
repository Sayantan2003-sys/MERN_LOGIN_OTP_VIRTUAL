const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {

    // Read Cookie
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({
            success: false,
            message: "Please Login First",
        })
    }

    try {
        // Verify JWT
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(401).json({

            success: false,

            message: "Token Expired. Please Login Again.",

        });
    }

};

module.exports = authMiddleware;