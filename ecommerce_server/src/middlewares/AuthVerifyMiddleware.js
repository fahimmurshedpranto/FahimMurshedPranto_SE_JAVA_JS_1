const { DecodeToken } = require("../utility/TokenHelper");
const UserModel = require("../model/UserModel");

module.exports = async (req, res, next) => {
  try {
    // * Receive Token
    let token = req.headers["jwt"];
    if (!token) {
      token = req.cookies["jwt"];
    }

    // * Token decoding
    let decoded = DecodeToken(token);

    if (!decoded) {
      return res
        .status(401)
        .json({ status: "fail", message: "unauthorized user" });
    } else {
      const user = await UserModel.findById(decoded.userId).select("-password");
      if (!user) {
        return res.status(404).json({ message: "User Not Found" });
      }

      req.user = user;

      next();
    }
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
