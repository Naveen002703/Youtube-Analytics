const express = require("express");
const router = express.Router();

// Dummy YouTube profile data
router.get("/", (req, res) => {
  res.json({
    channelName: "My YouTube Channel",
    subscribers: 1200,
    totalViews: 45000,
    videos: 35
  });
});

module.exports = router;