const express = require("express");
const cors = require("cors");
const { v4: uuid } = require("uuid");

const app = express();
app.use(express.json());
app.use(cors());

let versions = [];
let lastSavedText = "";

function getDiff(oldText, newText) {
  const norm = s => (s || "").trim();
  const oldWords = norm(oldText) ? norm(oldText).split(/\s+/) : [];
  const newWords = norm(newText) ? norm(newText).split(/\s+/) : [];
  const added = newWords.filter(w => !oldWords.includes(w));
  const removed = oldWords.filter(w => !newWords.includes(w));
  return { added, removed };
}

app.post("/save-version", (req, res) => {
  const { content = "" } = req.body;
  const diff = getDiff(lastSavedText, content);
  const entry = {
    id: uuid(),
    timestamp: new Date().toISOString(),
    addedWords: diff.added,
    removedWords: diff.removed,
    oldLength: lastSavedText.length,
    newLength: content.length
  };
  versions.unshift(entry);
  lastSavedText = content;
  res.json({ success: true, entry });
});

app.get("/versions", (req, res) => {
  res.json(versions);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
