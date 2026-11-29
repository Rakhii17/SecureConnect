const EventEmitter = require("events");

const eventEmitter = new EventEmitter();

eventEmitter.on("userRegistered", (username) => {
    console.log("New user registered:", username);
});

module.exports = eventEmitter;