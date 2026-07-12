const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const authRoutes = require("./routes/authRoutes");
const jobRoutes = require("./routes/jobRoutes");

// Test Route
app.get("/test", (req, res) => {
    res.send("Server is working");
});

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/jobs", jobRoutes);

const PORT = 3001;

// MongoDB Connection
mongoose.connect("mongodb+srv://nidhapoyil_db_user:nidha12345@cluster0.7j2sxmj.mongodb.net/jobApplicationDB?retryWrites=true&w=majority&appName=Cluster0")
.then(() => {
    console.log("MongoDB Connected");

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
})
.catch((err) => {
    console.log("MongoDB Error:", err);
});