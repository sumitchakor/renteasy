const router = require("express").Router();
const ctrl = require("../controllers/vehicleController");
const { authenticate, requireAdmin } = require("../middleware/auth");

// Public
router.get("/", ctrl.getVehicles);
router.get("/locations", ctrl.getLocations);
router.get("/:id", ctrl.getVehicleById);

// Admin
router.post("/", authenticate, requireAdmin, ctrl.createVehicle);
router.patch("/:id", authenticate, requireAdmin, ctrl.updateVehicle);
router.delete("/:id", authenticate, requireAdmin, ctrl.deleteVehicle);

module.exports = router;
