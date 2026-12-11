const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectToDB = require("./config/db");

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
connectToDB();

// Routes
app.use("/api/auth", require("./routes/auth.route"));

app.use("/api/tickets", require("./routes/ticket.route"));

// Default Route
app.get("/", (req, res) => {
    res.send("Support Ticket API is running");
});

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});