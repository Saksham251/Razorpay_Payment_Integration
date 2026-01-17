const { createRazorpayInstance } = require("../config/razorpay.config");
const crypto = require("crypto");

const razorpayInstance = createRazorpayInstance();

exports.createOrder = async (req, res) => {
  // Do not accept amount from client
  const { courseId, amount } = req.body;

  // courseId se fetch karna chaiye price of that course - DB use karna hoga

  // create an order
  const options = {
    amount: amount * 100, // amount in smallest currency unit
    currency: "INR",
    receipt: "receipt_order_1",
  };

  try {
    razorpayInstance.orders.create(options, (err, order) => {
      if (err) {
        return res.status(500).json({
          status: false,
          message: "Something went wrong",
        });
      }
      return res.status(200).json(order);
    });
  } catch (error) {
    return res.status(500).json({
      status: false,
      message: "Something went wrong",
    });
  }
};
exports.verfiyPayment = async (req, res) => {
  const { order_id, payment_id, signature } = req.body;

  const body = order_id + "|" + payment_id;

  const expectedSignature = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
    .update(body)
    .digest("hex");

  if (expectedSignature === signature) {
    return res.json({
      success: true,
      message: "Payment verified successfully",
    });
  } else {
    return res.json({
      success: false,
      message: "Signature mismatch",
    });
  }
};
