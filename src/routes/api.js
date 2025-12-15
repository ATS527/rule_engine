const express = require("express");
const router = express.Router();
const { getRules, saveRules } = require("../storage/db");
const { evaluateRules } = require("../core/evaluator");
const { extractSchema } = require("../core/extractor");

router.get("/rules", (req, res) => {
  res.json(getRules());
});

router.post("/rules", (req, res) => {
  const rules = req.body;
  // Basic validation could go here
  saveRules(rules);
  res.json({ success: true, count: rules.length });
});

router.post("/evaluate", (req, res) => {
  const payment = req.body;
  const rules = getRules();
  const result = evaluateRules(rules, payment);
  res.json({ result });
});

router.post("/schema", (req, res) => {
  const payment = req.body;
  const schema = extractSchema(payment);
  res.json(schema);
});

module.exports = router;
