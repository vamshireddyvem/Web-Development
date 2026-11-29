// mock-secrets-api.js — stand-in while secrets-api.appbrewery.com is down
import express from "express";

const app = express();
const secrets = [
  { id: 1, secret: "I secretly love pineapple on pizza.", emScore: 5, username: "test", timestamp: new Date().toISOString() },
  { id: 2, secret: "I still sleep with a nightlight.", emScore: 7, username: "test", timestamp: new Date().toISOString() },
  { id: 3, secret: "I talk to my plants.", emScore: 3, username: "test", timestamp: new Date().toISOString() },
];

app.get("/random", (req, res) => res.json(secrets[Math.floor(Math.random() * secrets.length)]));
app.get("/all", (req, res) => res.json(secrets));
app.get("/filter", (req, res) => res.json(secrets.filter(s => s.emScore >= Number(req.query.score || 0))));
app.get("/secrets/:id", (req, res) => res.json(secrets.find(s => s.id === Number(req.params.id)) || {}));

app.listen(4000, () => console.log("Mock Secrets API on http://localhost:4000"));