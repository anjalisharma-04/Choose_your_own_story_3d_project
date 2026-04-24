const express = require("express");
const router = express.Router();

// controller import
const { getStep } = require("../controllers/storyController");

// route
router.get("/:step", getStep);

module.exports = router;