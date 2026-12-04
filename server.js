const express = require('express');
const dotenv = require('dotenv');
const morgan = require('morgan');
const dbConnect = require('./config/db');
const ApiError = require('./utils/apiError');
const globalError = require('./middlewares/errorMiddlware');
const categoriesRoutes = require('./routes/categoriesRoutes');
const subCategoryRoutes = require('./routes/subCategoryRoutes');
const brandsRoutes = require('./routes/brandsRoutes');
// Load enviroment variables
dotenv.config();


// Express app
const app = express();

// Connect To Database
dbConnect();

// Middlewares
app.use(express.json());

if (process.env.NODE_ENV === 'development') {
    app.use(morgan('dev'));
    console.log(`node : ${process.env.NODE_ENV}`)
}


// ROUTES
app.use("/api/v1/categories", categoriesRoutes);
app.use("/api/v1/subCategories", subCategoryRoutes);
app.use("/api/v1/brands", brandsRoutes);

// Handle undefined Routes
app.all( /(.*)/,(req, res, next) => {
    next(
        new ApiError(
            `Can't find this route : ${req.originalUrl}`
            , 404
        )
    )
});

// Global Error Handling Middleware
app.use(globalError);

// app.all(/(.*)/, (req, res, next) => {
//     const err = new Error("Can't find this route : " + req.originalUrl);
//     err.status = "fail";
//     err.statusCode = 404;
//     next(err);
// })

// app.use((err , req , res , next) => {
//    const statusCode = err.statusCode || 500;
//    const status = err.status || "error";

//    res.status(statusCode).json({
//     success : false ,
//     status : status,
//     error : err,
//     message : err.message ,
//     stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
//    })
// });

// Start Server

// Start Server
const PORT = process.env.PORT || 8000;
const server = app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

// Handle Unhandled Rejection Errors
process.on("unhandledRejection", (err) => {
    console.log(`Unhandled Rejection: ${err.name} | ${err.message}`);
    server.close(() => {
        console.log("Shutting down...");
        process.exit(1);
    });
});