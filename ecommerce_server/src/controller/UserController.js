const {
  RegistrationService,
  SignUpService,
  CheckUserService,
} = require("../service/UserService");

const UserRegistration = async (req, res) => {
  let result = await RegistrationService(req, res);
  return res.status(201).json(result);
};

const UserSignIn = async (req, res) => {
  let result = await SignUpService(req, res);
  return res.status(200).json(result);
};

const LogOutUser = async (req, res) => {
  try {
    res.cookie("jwt", "", { maxAge: 0 });
    res.status(200).json({ status: "success", message: "Logout Success" });
  } catch (err) {
    res.status(500).json({ status: "fail", message: err.message });
  }
};

const CheckUser = async (req, res) => {
  let result = await CheckUserService(req);
  return res.status(200).json(result);
};

module.exports = {
  UserRegistration,
  UserSignIn,
  LogOutUser,
  CheckUser,
};
