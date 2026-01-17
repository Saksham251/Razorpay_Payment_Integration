const express = require("express");
const { createOrder, verfiyPayment } = require("../controllers/payments.controller");
const router = express.Router();

router.post("/createOrder",createOrder);
router.post("/verifyPayment",verfiyPayment);

module.exports = router;
