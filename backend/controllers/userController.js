const User = require("../models/User");

const me = async(req, res) => {

    try {
        const user = await User.findById(req.user.id).select("-password");

        if(!user) {
             return res.status(404).json({
                success: false,
                message: "User Not Found",
            });
        }

        res.status(200).json({
            success: true,
            user,
        });

    } catch (error) {
         console.log(error);

        res.status(500).json({

            success: false,

            message: "Server Error",

    });
}

}

module.exports = { me};