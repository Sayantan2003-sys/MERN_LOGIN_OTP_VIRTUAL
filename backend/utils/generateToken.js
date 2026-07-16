const jwt = require("jsonwebtoken");

const generateToken = (userId) => {

    const token = jwt.sign(
        {
            id: userId
        },
        process.env.JWT_SECRET,
        {
            expiresIn: process.env.JWT_EXPIRE
        }
    );
    return token;
};

module.exports = generateToken;