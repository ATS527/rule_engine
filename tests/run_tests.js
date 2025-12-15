const { evaluateRules } = require("../src/core/evaluator");
const { extractSchema } = require("../src/core/extractor");
const { resolveValue } = require("../src/core/resolver");

const assert = require("assert");

console.log("Running tests...");

// 1. Extractor Test
const samplePayment = {
  amount: 1000,
  currency: "USD",
  date: "2025-01-01",
  meta: { isTest: true },
};
const schema = extractSchema(samplePayment);
assert.strictEqual(schema.find((f) => f.path === "amount").type, "number");
assert.strictEqual(schema.find((f) => f.path === "date").type, "date");
assert.strictEqual(
  schema.find((f) => f.path === "meta.isTest").type,
  "boolean"
);
console.log("✅ Extractor tests passed");

// 2. Resolver Test
const now = new Date();
const resolvedNow = resolveValue("$now");
assert(Math.abs(resolvedNow.getTime() - now.getTime()) < 1000); // within 1s

const resolvedOffset = resolveValue("$now - 1h");
assert(Math.abs(resolvedOffset.getTime() - (now.getTime() - 3600000)) < 1000);
console.log("✅ Resolver tests passed");

// 3. Evaluator Test
const rules = [
  { field: "amount", operator: ">", value: 500 },
  { field: "currency", operator: "str_equals", value: "USD" },
];
assert.strictEqual(evaluateRules(rules, samplePayment), true);

const rulesFail = [{ field: "amount", operator: ">", value: 5000 }];
assert.strictEqual(evaluateRules(rulesFail, samplePayment), false);

// Date logic
const dateRules = [{ field: "date", operator: "before", value: "2026-01-01" }];
assert.strictEqual(evaluateRules(dateRules, samplePayment), true);

console.log("✅ Evaluator tests passed");
console.log("All tests passed!");
