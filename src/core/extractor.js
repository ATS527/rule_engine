function extractSchema(data, prefix = "") {
  let fields = [];
  for (const key in data) {
    const value = data[key];
    const path = prefix ? `${prefix}.${key}` : key;
    const type = Array.isArray(value) ? "array" : typeof value;

    if (value !== null && typeof value === "object" && !Array.isArray(value)) {
      fields = fields.concat(extractSchema(value, path));
    } else {
      let finalType = type;
      // Simple ISO date check
      if (
        type === "string" &&
        !isNaN(Date.parse(value)) &&
        value.match(/^\d{4}-\d{2}-\d{2}/)
      ) {
        finalType = "date";
      }
      fields.push({ path, type: finalType });
    }
  }
  return fields;
}

module.exports = { extractSchema };
