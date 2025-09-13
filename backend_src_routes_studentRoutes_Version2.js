const express = require("express");
const router = express.Router();
const { authenticateToken, authorizeRoles } = require("../middleware/auth");
const studentController = require("../controllers/studentController");

router.get("/dashboard", authenticateToken, authorizeRoles("student"), studentController.dashboard);

module.exports = router;