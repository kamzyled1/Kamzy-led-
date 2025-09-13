const mongoose = require("mongoose");
const dotenv = require("dotenv");
const app = require("./app");

dotenv.config();

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    app.listen(process.env.PORT || 5000, () => {
      console.log("Backend server running...");
    });
  })
  .catch((err) => {
    console.error("Failed to connect to MongoDB", err);
  });