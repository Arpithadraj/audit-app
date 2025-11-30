// src/App.js
import { useEffect, useState } from "react";
import { saveVersion, getVersions } from "./api";

function App() {
  const [text, setText] = useState("");
  const [history, setHistory] = useState([]);

  const loadHistory = async () => {
    try {
      const data = await getVersions();
      setHistory(data);
    } catch (err) {
      console.error("Failed to load versions", err);
    }
  };

  useEffect(() => {
    loadHistory();
  }, []);

  const handleSave = async () => {
    if (text.trim() === "") {
      alert("Please enter text before saving.");
      return;
    }
    try {
      await saveVersion(text);
      setText("");
      loadHistory();
    } catch (err) {
      console.error("Save failed", err);
      alert("Could not save. Check backend is running.");
    }
  };

  return (
    <div style={{ maxWidth: 900, margin: "20px auto", fontFamily: "Arial, sans-serif" }}>
      <h1>Mini Audit Trail Generator</h1>

      <label><strong>Content Editor</strong></label>
      <textarea
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Type something..."
        style={{ width: "100%", height: 160, padding: 10, marginTop: 8 }}
      />

      <div style={{ marginTop: 10 }}>
        <button onClick={handleSave}>Save Version</button>
      </div>

      <h2 style={{ marginTop: 24 }}>Version History</h2>
      {history.length === 0 && <p>No versions yet.</p>}
      {history.map(v => (
        <div key={v.id} style={{ border: "1px solid #ddd", padding: 12, marginBottom: 10 }}>
          <div><strong>Timestamp:</strong> {new Date(v.timestamp).toLocaleString()}</div>
          <div><strong>Added:</strong> {v.addedWords.length ? v.addedWords.join(", ") : "None"}</div>
          <div><strong>Removed:</strong> {v.removedWords.length ? v.removedWords.join(", ") : "None"}</div>
          <div><strong>Old Length:</strong> {v.oldLength} — <strong>New Length:</strong> {v.newLength}</div>
          <div style={{ fontSize: 12, color: "#666", marginTop: 6 }}>ID: {v.id}</div>
        </div>
      ))}
    </div>
  );
}

export default App;
