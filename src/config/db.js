const mongoose = require('mongoose');
const { MONGO_URI } = require('./envConfig');

const connectDB = async function() {
    try {
        mongoose.connect(MONGO_URI);
        console.log('database is connected');
    } catch (error) {
        console.log('error');
    }
};

module.exports=connectDB;