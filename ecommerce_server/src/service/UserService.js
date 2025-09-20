const UserModel = require("../model/UserModel");
const bcrypt = require("bcryptjs");
const { EncodeToken } = require("../utility/TokenHelper");

const RegistrationService = async (req, res) => {
  const { name, email, password } = req.body;

  try {
    if (!name || !email || !password) {
      return { message: "All Field required" };
    }
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/;
    if (!passwordRegex.test(password)) {
      return {
        message: "Strong password required",
      };
    }

    let existUser = await UserModel.find({ email: email });
    if (!existUser) {
      return { status: "Duplicate", data: "User already exist" };
    }
    const salt = bcrypt.genSaltSync(10);
    const hashPassword = bcrypt.hashSync(password, salt);
    let newUser = UserModel({
      name: name,
      email: email,
      password: hashPassword,
    });

    let data = await newUser.save();
    const { password: _, ...userData } = data.toObject();
    return { status: "success", data: userData };
  } catch (error) {
    return { status: "fail", data: error.message };
  }
};

const SignUpService = async (req, res) => {
  const { email, password } = req.body;
  try {
    if (!email || !password) {
      return { message: "All Field required" };
    }
    const user = await UserModel.findOne({ email });
    if (!user) {
      return { message: "Invalid Credentials" };
    }
    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect) {
      return { message: "Invalid Credentials" };
    } else {
      let token = EncodeToken(user.email, user._id, res);
      const { password: _, ...userData } = user.toObject();
      return { status: "success", token: token, data: userData };
    }
  } catch (error) {
    return { status: "fail", data: error.message };
  }
};

const CheckUserService = async (req) => {
  try {
    let user = req.user;
    console.log(user);
    return { status: "success", data: user };
  } catch (error) {
    return { status: "fail", data: error.message };
  }
};

module.exports = {
  RegistrationService,
  SignUpService,
  CheckUserService,
};
