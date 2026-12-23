const mongoose = require('mongoose');
const env = require("./environments");


const connectDB = async () => {
    try {
        await mongoose.connect(env.mongoURI);
        console.log('MongoDB connected');
    } catch (error) {
        console.error('Error connecting to MongoDB:', error.message)
        process.exit(1);
    }
};

module.exports = connectDB;