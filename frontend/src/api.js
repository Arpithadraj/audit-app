// src/api.js
const API = process.env.REACT_APP_API_URL || "http://localhost:5000";

export const saveVersion = async (content) => {
  const res = await fetch(`${API}/save-version`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ content })
  });
  return res.json();
};

export const getVersions = async () => {
  const res = await fetch(`${API}/versions`);
  return res.json();
};
