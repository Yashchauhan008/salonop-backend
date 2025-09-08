const express = require("express");
const router = express.Router({ mergeParams: true }); // allow access to salonId from parent route
const userController = require("../controllers/userController");

// Routes for users under a salon
router.post("/", userController.createUser);          // POST /api/salons/:salonId/users
router.get("/", userController.getUsersBySalon);      // GET  /api/salons/:salonId/users
router.put("/:userId", userController.updateUser);    // PUT  /api/salons/:salonId/users/:userId
router.delete("/:userId", userController.deleteUser); // DELETE /api/salons/:salonId/users/:userId

module.exports = router;
