require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const db = require("./database/db");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const authRouter = require("./routes/auth/auth.routes");
const adminRouter = require("./routes/admin");
const shopRouter = require("./routes/shop");

const app = express();
const PORT = process.env.PORT || 5000;

// DB connection
db();

app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "DELETE", "PUT"],
    allowedHeaders: [
      "Content-type",
      "Authorization",
      "Cache-Control",
      "Expires",
      "Pragma",
    ],
    credentials: true,
  }),
);

app.use(cookieParser());
app.use(express.json());
app.use("/api/auth", authRouter);
app.use("/api/admin", adminRouter);
app.use("/api/shop", shopRouter);

// server listening
app.listen(PORT, () => {
  console.log(`Server running on PORT ${PORT}`);
});
