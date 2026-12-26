
const dns = require("dns");
dns.setServers(["1.1.1.1", "8.8.8.8"]);

const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const outfitRoutes = require("./routes/outfitRoutes");

const app = express();

app.use(cors({
  origin: [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "https://style-sense-ai-lyart.vercel.app"
  ],
}));

app.use(express.json({ limit: "10mb" }));

app.get("/", (req, res) => {
  res.send("StyleSense AI Backend is running successfully!");
});

app.use("/api/auth", authRoutes);
app.use("/api/outfits", outfitRoutes);

const startServer = async () => {
  try {
    await connectDB();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`StyleSense AI server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
