
const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const path = require("path");

require("dotenv").config({
    path: path.join(__dirname, "../.env")
});

async function main() {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("Connected to MongoDB");
}

const initDB = async () => {
    await Listing.deleteMany({});

    const updatedData = initData.data.map((obj) => ({
        ...obj,
        owner: "6af0b3f5d62c6543e4ae097f"
    }));

    await Listing.insertMany(updatedData);

    console.log("Database initialized with sample data");
};

async function start() {
    try {
        await main();
        await initDB();
    } catch (err) {
        console.error(err);
    } finally {
        await mongoose.connection.close();
    }
}

start();


