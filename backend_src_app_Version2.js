const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");
const principalRoutes = require("./routes/principalRoutes");
const studentRoutes = require("./routes/studentRoutes");
const teacherRoutes = require("./routes/teacherRoutes");
const { errorHandler } = require("./middleware/errorHandler");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/principal", principalRoutes);
app.use("/api/student", studentRoutes);
app.use("/api/teacher", teacherRoutes);

app.use(errorHandler);

module.exports = app;