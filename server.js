
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const noteRoutes = require("./routes/noteRoutes");
const authMiddleware = require("./middleware/authMiddleware");
const roleMiddleware = require("./middleware/roleMiddleware");

const app = express();
const server = http.createServer(app);

// Create Socket.IO server
const io = new Server(server, {
    cors: {
        origin: "*"
    }
});

app.use(express.json());

// Connect Database
connectDB();

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/notes", noteRoutes);

// Home Route
app.get("/", (req, res) => {
    res.send("Secure Connect Server is Running!");
});

// Protected Profile Route
app.get("/api/profile", authMiddleware, (req, res) => {
    res.json({
        message: "Welcome! You accessed a protected route.",
        user: req.user
    });
});

// Admin Route
app.get(
    "/api/admin",
    authMiddleware,
    roleMiddleware("admin"),
    (req, res) => {
        res.json({
            message: "Welcome Admin! You have full access."
        });
    }
);

// Verify JWT before allowing Socket.IO connection
io.use((socket, next) => {
    const token = socket.handshake.auth.token;

    if (!token) {
        return next(new Error("Authentication required"));
    }

    try {
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        socket.user = decoded;
        next();

    } catch (error) {
        next(new Error("Invalid or expired token"));
    }
});

// Handle Socket.IO connections
io.on("connection", (socket) => {
    console.log("User connected:", socket.user.id);

    // Receive chat message
    socket.on("chatMessage", (message) => {

        if (typeof message !== "string" || !message.trim()) {
            return;
        }

        const chatData = {
            sender: socket.user.id,
            message: message.trim(),
            time: new Date()
        };

        console.log("New Message:", chatData);

        // Send message to all connected users
        io.emit("receiveMessage", chatData);
    });

    // Handle disconnection
    socket.on("disconnect", () => {
        console.log("User disconnected:", socket.user.id);
    });
});

// Start Server
const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
