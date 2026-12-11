
const express = require("express");
const app = express();

// Database
require("./config/db");

// Routes
const tokenRoutes = require("./routes/tokenRoutes");

// Middleware
app.use(express.json());
app.use(express.static("public"));

// API
app.use("/api/tokens", tokenRoutes);

// Home
app.get("/", (req, res) => {
    res.sendFile(__dirname + "/public/index.html");
});

// Server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`QueueLess running on http://localhost:${PORT}`);
});
