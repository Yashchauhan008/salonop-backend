const express = require("express");
const router = express.Router({ mergeParams: true });
const serviceController = require("../controllers/serviceController");

router.post("/", serviceController.createService);             // POST /api/salons/:salonId/services
router.get("/getall", serviceController.getServices);                // GET /api/salons/:salonId/services
router.get("/:serviceId", serviceController.getServiceById);   // GET /api/salons/:salonId/services/:serviceId
router.put("/:serviceId", serviceController.updateService);    // PUT /api/salons/:salonId/services/:serviceId
router.delete("/:serviceId", serviceController.deleteService); // DELETE /api/salons/:salonId/services/:serviceId

module.exports = router;
