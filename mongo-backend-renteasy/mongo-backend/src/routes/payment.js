const router = require("express").Router();
const ctrl = require("../controllers/paymentController");
const { authenticate } = require("../middleware/auth");

router.use(authenticate);

router.post("/process", ctrl.processPayment);
router.get("/verify/:paymentId", ctrl.verifyPayment);

module.exports = router;
