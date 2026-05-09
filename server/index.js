const express = require("express");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Import routes
const articleRoutes = require("./routes/articleRoutes");

// Use routes
app.use("/api/articles", articleRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("🚀 Vibrance Backend Running");
});

// Start server
const PORT = 5000;

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});