const express = require("express");
const router = express.Router();
const { authenticateToken, authorizeRoles } = require("../middleware/auth");
const teacherController = require("../controllers/teacherController");

router.get("/dashboard", authenticateToken, authorizeRoles("teacher"), teacherController.dashboard);

module.exports = router;