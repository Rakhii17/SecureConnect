
const mongoose = require("mongoose");
require("dotenv").config();

const connectDB = async () => {
    try {
        let dbURL;

        if (process.env.DB_MODE === "atlas") {
            dbURL = process.env.ATLAS_DB_URL;
        } else {
            dbURL = process.env.LOCAL_DB_URL;
        }

        await mongoose.connect(dbURL);

        console.log("MongoDB Connected Successfully!");
        console.log("Database Mode:", process.env.DB_MODE);

    } catch (error) {
        console.log("Database Connection Failed:", error.message);
        process.exit(1);
    }
};

module.exports = connectDB;
