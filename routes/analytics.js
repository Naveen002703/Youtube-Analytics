const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.json({
    views: 15000,
    subscribers: 800,
    likes: 2000,
    bestUploadTime: "6 PM - 9 PM"
  });
});

module.exports = router;