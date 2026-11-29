
const { io } = require("socket.io-client");
const readline = require("readline");

const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZiMGM2OTM2MDQ1ODQ0N2ZmOTVkMzMzMyIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzk1OTc2MTU5LCJleHAiOjE3OTYwNjI1NTl9.iuBgfKkeuxxq1uARtqTzlACHbdkV_HTnSLAEUuEZvGo";
const socket = io("http://localhost:3000", {
    auth: {
        token: token
    }
});

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

socket.on("connect", () => {
    console.log("Connected to Secure Chat!");
    console.log("Type a message and press Enter:");
});

socket.on("connect_error", (error) => {
    console.log("Connection Error:", error.message);
});

socket.on("receiveMessage", (data) => {
    console.log("\nNew Message:", data.message);
    console.log("Sender:", data.sender);
});

rl.on("line", (message) => {
    socket.emit("chatMessage", message);
});

socket.on("disconnect", () => {
    console.log("Disconnected from chat");
});
