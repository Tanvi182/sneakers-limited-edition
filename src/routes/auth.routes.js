
const express = require("express");

const {
  registerUserController,
  loginUserController,
  retrieveUserController,
  removeUserController
} = require("../controllers/auth.controllers");

const {
  registerValidation,
  loginValidation
} = require("../utils/validationResult.utils");

const { protect } = require("../middlewares/auth.middlewares");

const router = express.Router();

// REGISTER
router.post("/register", registerValidation, registerUserController);

// LOGIN
router.post("/login", loginValidation, loginUserController);

// CURRENT USER
router.get("/me", protect, retrieveUserController);

// LOGOUT
router.post("/logout", removeUserController);

module.exports = router;
