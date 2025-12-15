const express = require("express");
const router = express.Router();
const { getRules } = require("../storage/db");

router.get("/", (req, res) => {
  const rules = getRules();
  res.render("index", { rules });
});

module.exports = router;
