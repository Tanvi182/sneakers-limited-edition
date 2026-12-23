const express = require("express");


// Import routes
const productRoutes = require("./product.routes")
const authRoutes = require("./auth.routes");

const router = express.Router();


// Authentication Router 
router.use("/auth", authRoutes);

//Product Router
router.use("/product", productRoutes);
module.exports = router;