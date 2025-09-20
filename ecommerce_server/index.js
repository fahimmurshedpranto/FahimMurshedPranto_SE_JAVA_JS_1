const {
  PORT,
  WEB_CACHE,
  MAX_JSON_SIZE,
  URL_ENCODE,
  REQUEST_TIME,
  REQUEST_NUMBER,
  DATABASE,
} = require("./src/config/config.js");

// Basic Lib Import
const express = require("express");

const app = express();
const path = require("path");

// Security Middleware Lib Import
const rateLimit = require("express-rate-limit");
const helmet = require("helmet");
const cors = require("cors");
const hpp = require("hpp");
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");
const router = require("./src/route/api.js");

const corsOptions = {
  origin: ["http://localhost:5173"],
  credentials: true,
};

// Security Middleware Implement
app.use(cors(corsOptions));
app.use(cookieParser());
app.use(hpp());
app.use(helmet());
app.use(express.json({ limit: MAX_JSON_SIZE }));
app.use(express.urlencoded({ extended: URL_ENCODE }));

// Rate Limit
const limiter = rateLimit({
  windowMS: REQUEST_TIME,
  max: REQUEST_NUMBER,
});
app.use(limiter);

// Web Cahce
app.set("eTag", WEB_CACHE);

// mongoose Connection
const connectDB = async () => {
  try {
    await mongoose.connect(DATABASE, {
      autoIndex: true,
    });
    console.log("✅ Database connected successfully");
  } catch (error) {
    console.error(`❌ Database connection error: ${error.message}`);
  }
};

// Route
app.use("/ecommerce/api", router);
app.get("/", (req, res) =>{
  res.send("Welcome to my server");
})
const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();
