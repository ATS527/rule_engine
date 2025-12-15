const operators = {
  // Number
  "=": (a, b) => {
    if (isNaN(Number(a)) || isNaN(Number(b))) {
      return String(a) === String(b);
    }
    return Number(a) === Number(b);
  },
  "!=": (a, b) => {
    if (isNaN(Number(a)) || isNaN(Number(b))) {
      return String(a) !== String(b);
    }
    return Number(a) !== Number(b);
  },
  ">": (a, b) => Number(a) > Number(b),
  "<": (a, b) => Number(a) < Number(b),
  ">=": (a, b) => Number(a) >= Number(b),
  "<=": (a, b) => Number(a) <= Number(b),

  // String
  str_equals: (a, b) => String(a) === String(b), // Explicit string equals to avoid confusion
  contains: (a, b) => String(a).includes(b),
  starts_with: (a, b) => String(a).startsWith(b),

  // Boolean
  is: (a, b) => Boolean(a) === Boolean(b),

  // Date
  before: (a, b) => new Date(a) < new Date(b),
  after: (a, b) => new Date(a) > new Date(b),
};

// Alias for generic equals if needed, but UI should map specific types
operators["eq"] = (a, b) => a === b;

module.exports = operators;
