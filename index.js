const express = require("express");
const app = express();

// middleware
app.use(express.json());

// in-memory storage
const urlMap = new Map();

// helper function
function generateCode() {
  return Math.random().toString(36).substring(2, 8);
}

// home route
app.get("/", (req, res) => {
  res.send("Server is running");
});

// create short url
app.post("/api/url", (req, res) => {
  const { longUrl } = req.body;

  if (!longUrl) {
    return res.status(400).json({ error: "longUrl is required" });
  }

  const code = generateCode();
  urlMap.set(code, longUrl);

  res.json({
    shortUrl: `http://localhost:3000/${code}`
  });
});

// redirect route
app.get("/:code", (req, res) => {
  const code = req.params.code;
  const longUrl = urlMap.get(code);

  if (!longUrl) {
    return res.status(404).send("URL not found");
  }

  res.redirect(longUrl);
});

// server start
app.listen(3000, () => {
  console.log("Server started on port 3000");
});
