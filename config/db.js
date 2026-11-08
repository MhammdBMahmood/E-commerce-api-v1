const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const URI = process.env.DB_URI;
const connectDB = () => {
    mongoose.connect(URI)
    .then((conn) => {
     console.log(`Database connected successfully: ${conn.connection.host}`);
    })
    // .catch((err) => {
    //     console.error(`Database connection error: ${err.message}`);
    //     process.exit(1);
    // });
    
}
module.exports = connectDB;