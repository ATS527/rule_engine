function resolveValue(value) {
  if (typeof value !== "string" || !value.startsWith("$now")) {
    return value;
  }

  const now = new Date();
  // Regex to capture operator and offset: $now - 1d, $now+5m
  const match = value.match(/^\$now\s*([+-])\s*(\d+)([mhd])$/);

  if (!match) return now;

  const [_, op, amountStr, unit] = match;
  const amount = parseInt(amountStr, 10);
  const multiplier = op === "+" ? 1 : -1;

  let offsetMs = 0;
  if (unit === "m") offsetMs = amount * 60 * 1000;
  if (unit === "h") offsetMs = amount * 60 * 60 * 1000;
  if (unit === "d") offsetMs = amount * 24 * 60 * 60 * 1000;

  return new Date(now.getTime() + offsetMs * multiplier);
}

module.exports = { resolveValue };
