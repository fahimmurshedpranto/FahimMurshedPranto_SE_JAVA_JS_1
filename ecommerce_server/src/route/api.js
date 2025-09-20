const express = require("express");
const {
  UserRegistration,
  UserSignIn,
  LogOutUser,
  CheckUser,
} = require("../controller/UserController");
const AuthVerifyMiddleware = require("../middlewares/AuthVerifyMiddleware");
const {
  CreateProduct,
  GetProducts,
  UpdateProduct,
  DeleteProduct,
  GetProductById,
} = require("../controller/ProductController");
const router = express.Router();

// User Related API
router.post("/UserRegistration", UserRegistration);
router.post("/UserSignIn", UserSignIn);
router.post("/UserLogOut", AuthVerifyMiddleware, LogOutUser);
router.get("/CheckUser", AuthVerifyMiddleware, CheckUser);

// product Related API
router.post("/CreateProduct", AuthVerifyMiddleware, CreateProduct);
router.get("/GetProducts", GetProducts);
router.get("/SingleProduct/:id", AuthVerifyMiddleware, GetProductById);
router.put("/UpdateProduct/:id", AuthVerifyMiddleware, UpdateProduct);
router.delete("/DeleteProduct/:id", AuthVerifyMiddleware, DeleteProduct);

module.exports = router;
