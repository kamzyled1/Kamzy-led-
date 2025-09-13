const express = require("express");
const router = express.Router();
const { authenticateToken, authorizeRoles } = require("../middleware/auth");
const principalController = require("../controllers/principalController");

router.post("/suspend", authenticateToken, authorizeRoles("principal"), principalController.suspendStudent);
router.get("/students", authenticateToken, authorizeRoles("principal"), principalController.listStudents);

module.exports = router;