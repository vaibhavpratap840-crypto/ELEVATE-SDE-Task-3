require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { initDatabase } = require("./config/db");
const publicRoutes = require("./routes/publicRoutes");
const adminRoutes = require("./routes/adminRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Health check
app.get("/", (req, res) => {
  res.json({
    success: true,
    service: "CredVault Backend API",
    version: "1.0.0",
  });
});

// Mount routes
app.use("/api", publicRoutes);
app.use("/api/admin", adminRoutes);

// 404 fallback
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Endpoint not found",
  });
});

initDatabase()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`CredVault Backend running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Database initialization failed:", err);
    process.exit(1);
  });
