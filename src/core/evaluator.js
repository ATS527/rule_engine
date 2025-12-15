const operators = require("./operators");
const { resolveValue } = require("./resolver");

function getValue(obj, path) {
  return path.split(".").reduce((acc, part) => acc && acc[part], obj);
}

function evaluateRules(rules, payment) {
  if (!rules) return true;

  // Handle root level: if it's an array, treat as implicit AND (backward compatibility)
  // If it's an object with 'combinator' and 'rules', it's a group.
  let currentRules = rules;
  let combinator = "AND";

  if (!Array.isArray(rules) && rules.rules) {
    currentRules = rules.rules;
    combinator = rules.combinator || "AND";
  }

  if (!Array.isArray(currentRules) || currentRules.length === 0) return true;

  for (const rule of currentRules) {
    let result = false;

    // Recursive case: Rule Group
    if (rule.rules) {
      result = evaluateRules(rule, payment);
    } else {
      // Base case: Single Rule
      const left = getValue(payment, rule.field);
      const right = resolveValue(rule.value);

      let opFunc = operators[rule.operator];

      if (!opFunc && rule.operator === "=") {
        if (typeof left === "number") opFunc = operators["="];
        else opFunc = operators["str_equals"];
      }

      if (!opFunc) {
        console.warn(`Unknown operator: ${rule.operator}`);
        result = false;
      } else {
        // Type coercion for dates
        let finalLeft = left;
        if (right instanceof Date && typeof left === "string") {
          finalLeft = new Date(left);
        }

        try {
          result = opFunc(finalLeft, right);
        } catch (e) {
          console.error(`Error evaluating rule ${JSON.stringify(rule)}:`, e);
          result = false;
        }
      }
    }

    // Apply Combinator Logic
    if (combinator === "AND") {
      if (!result) return false; // Fail fast
    } else if (combinator === "OR") {
      if (result) return true; // Pass fast
    }
  }

  // If we finished the loop:
  // For AND: all passed -> return true
  // For OR: none passed -> return false
  return combinator === "AND";
}

module.exports = { evaluateRules };
