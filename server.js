const express = require("express");
const cors = require("cors");
const fs = require("fs");
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

const DATA_FILE = "progress.json";

// Load all progress data
function loadData() {
  if (!fs.existsSync(DATA_FILE)) return {};
  const raw = fs.readFileSync(DATA_FILE);
  return JSON.parse(raw);
}

// Save all progress data
function saveData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

// Endpoint to load progress
app.get("/load-progress", (req, res) => {
  const { username, courseId } = req.query;
  const data = loadData();
  const progressData = data[username]?.[courseId] || { progress: 0, completed: false };
  res.json({ progressData });
});

// Endpoint to save progress
app.post("/save-progress", (req, res) => {
  const { username, courseId, progress, completed } = req.body;
  const data = loadData();
  if (!data[username]) data[username] = {};
  data[username][courseId] = { progress, completed };
  saveData(data);
  res.json({ success: true });
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
