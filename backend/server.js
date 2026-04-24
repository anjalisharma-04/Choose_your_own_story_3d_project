const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// ✅ ROUTES
const storyRoutes = require("./routes/storyRoutes");
app.use("/api/story", storyRoutes);

// ✅ ROOT TEST (optional but useful)
app.get("/", (req, res) => {
  res.send("API is running...");
});

// ✅ START SERVER
const PORT = 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});