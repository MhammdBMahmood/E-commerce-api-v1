
const globalErrorHandler = (err, req, res, next) => {
    err.statusCode = err.statusCode || 500;
    err.status = err.status || "error";

    if (process.env.NODE_ENV === "development") {
     return sendErrorForDevelopment(err, res);
    }
    else {
      return sendErrorForProduction(err, res);
    }
}

// Development Error
const sendErrorForDevelopment = (err, res) => {
    return res.status(err.statusCode).json({
        success: false,
        status :err.status ,
        error: err,
        message: err.message,
        stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
    })
}

// Production Error
const sendErrorForProduction = (err, res) => {
return res.status(err.statusCode).json({
    success: false,
    status : err.status ,
    message: err.message || "Internal Server Error"
})
}

module.exports = globalErrorHandler;