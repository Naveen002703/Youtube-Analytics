const express = require("express");
const cors = require("cors");

const app = express();
require("dotenv").config();

app.use(cors());
app.use(express.json());

const analyticsRoutes = require("./routes/analytics");
app.use("/api/analytics", analyticsRoutes);

const chatRoutes = require("./routes/chat");
app.use("/api/chat", chatRoutes);

const profileRoutes = require("./routes/profile");
app.use("/api/profile", profileRoutes);

app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});