const express = require("express");
const fs = require("fs");
const path = require("path");
const app = express();

const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, "data.json");
const ADMIN_PASS = "28Topgrass!";

app.use(express.json());

app.use(function (req, res, next) {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
  if (req.method === "OPTIONS") return res.sendStatus(200);
  next();
});

function readData() {
  try {
    return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
  } catch (e) {
    return [];
  }
}

function writeData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

app.get("/api/recommendations", function (req, res) {
  if (req.headers.authorization !== ADMIN_PASS) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  res.json(readData());
});

app.post("/api/recommendations", function (req, res) {
  if (req.headers.authorization !== ADMIN_PASS) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  var data = readData();
  data.push({ text: req.body.text, time: req.body.time || new Date().toLocaleString() });
  writeData(data);
  res.json({ success: true });
});

app.listen(PORT, function () {
  console.log("Server running on port " + PORT);
});
