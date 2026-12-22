const express = require("express");


// Import routes
const authRoutes = require("./auth.routes");

const router = express.Router();


// Authentication Router 
router.use("/auth", authRoutes);
module.exports = router;