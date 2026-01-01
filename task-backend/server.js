const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cookieParser = require("cookie-parser");
require("dotenv").config(); // Load .env variables

// Import routes
const userRoutes = require("./src/routes/user.routes");
const adminRoutes = require("./src/routes/admin.routes");

// Create express app
const app = express();

/* ============================
   DATABASE CONNECTION
============================ */
const connectDB = require("./src/config/db")

connectDB();

/* ============================
   MIDDLEWARES
============================ */

// Enable CORS for frontend
app.use(
  cors({
    origin: "http://localhost:5173", // React frontend
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH']
  })
);

// Parse incoming JSON
app.use(express.json());

// Parse cookies
app.use(cookieParser());

/* ============================
   ROUTES
============================ */

app.use("/api/admin", adminRoutes);
app.use("/api/user", userRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("API is running...");
});

/* ============================
   START SERVER
============================ */

app.listen(5000, () => console.log(`Server started on port http://localhost:5000`));

