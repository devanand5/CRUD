const mongoose = require('mongoose');

const connectDB = async () =>{
    try {
        await mongoose.connect('mongodb+srv://devaanand753_db_user:devaanand753_db_user_1@cluster0.e4cewo8.mongodb.net/')
        console.log('database connected successfully')
    } catch (error) {
        console.log('DB error', error.message);
        process.exit(1)
    }
}

module.exports = connectDB;

