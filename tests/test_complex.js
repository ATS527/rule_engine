const { evaluateRules } = require("../src/core/evaluator");
const assert = require("assert");

console.log("Running complex rule tests...");

const payment = { amount: 100, currency: "USD", country: "US" };

// 1. Simple AND (Legacy)
const rulesAnd = [
  { field: "amount", operator: ">", value: 50 },
  { field: "currency", operator: "=", value: "USD" },
];
assert.strictEqual(
  evaluateRules(rulesAnd, payment),
  true,
  "Simple AND should pass"
);

// 2. Simple OR
const rulesOr = {
  combinator: "OR",
  rules: [
    { field: "amount", operator: ">", value: 1000 }, // False
    { field: "currency", operator: "=", value: "USD" }, // True
  ],
};
assert.strictEqual(
  evaluateRules(rulesOr, payment),
  true,
  "Simple OR should pass if one is true"
);

// 3. Nested Logic: (Amount > 50 AND Currency = USD) OR (Country = CA)
const nestedRules = {
  combinator: "OR",
  rules: [
    {
      combinator: "AND",
      rules: [
        { field: "amount", operator: ">", value: 50 },
        { field: "currency", operator: "=", value: "USD" },
      ],
    },
    { field: "country", operator: "=", value: "CA" },
  ],
};
assert.strictEqual(
  evaluateRules(nestedRules, payment),
  true,
  "Nested (T AND T) OR F should pass"
);

// 4. Nested Fail: (Amount > 500 AND ...) OR (Country = CA)
const nestedFail = {
  combinator: "OR",
  rules: [
    {
      combinator: "AND",
      rules: [
        { field: "amount", operator: ">", value: 500 }, // False
        { field: "currency", operator: "=", value: "USD" },
      ],
    },
    { field: "country", operator: "=", value: "CA" }, // False
  ],
};
assert.strictEqual(
  evaluateRules(nestedFail, payment),
  false,
  "Nested (F AND T) OR F should fail"
);

console.log("✅ All complex rule tests passed");
