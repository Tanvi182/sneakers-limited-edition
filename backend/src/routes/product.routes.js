const express = require("express");




const router = require("express");
//Controllers

//Validations

//HTTPs Method

router.post("/", createProductControllers);
router.post("/", retrieveProductControllers);
router.post("/", updateProductControllers);
router.post("/", deleteProductControllers);


module.exports = router;