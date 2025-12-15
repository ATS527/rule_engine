const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");
const apiRoutes = require("./routes/api");
const uiRoutes = require("./routes/ui");

const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "../views"));

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
// app.use(express.static(path.join(__dirname, '../public')));

app.use("/api", apiRoutes);
app.use("/", uiRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
