const router = require("express").Router();
const ctrl = require("../controllers/bookingController");
const { authenticate, requireAdmin } = require("../middleware/auth");

router.use(authenticate);

router.get("/", ctrl.getUserBookings);
router.get("/:id", ctrl.getBookingById);
router.post("/", ctrl.createBooking);
router.patch("/:id/cancel", ctrl.cancelBooking);

// Admin
router.get("/admin/all", requireAdmin, ctrl.getAllBookings);

module.exports = router;
