const fs = require("fs");
const path = require("path");

const DB_FILE = path.join(__dirname, "../../data/rules.json");

// Ensure data dir exists
if (!fs.existsSync(path.dirname(DB_FILE))) {
  fs.mkdirSync(path.dirname(DB_FILE), { recursive: true });
}

function getRules() {
  if (!fs.existsSync(DB_FILE)) return [];
  try {
    const data = fs.readFileSync(DB_FILE, "utf8");
    return JSON.parse(data);
  } catch (e) {
    return [];
  }
}

function saveRules(rules) {
  fs.writeFileSync(DB_FILE, JSON.stringify(rules, null, 2));
}

module.exports = { getRules, saveRules };
