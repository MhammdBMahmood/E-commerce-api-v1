// @description : This file is used to create a custom error class for API errors.
class ApiError extends Error { 
   constructor(message , statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.status = `${statusCode}`.startsWith(4) ? "fail" : "err";

    this.isOperational = true;

    Error.captureStackTrace(this , this.constructor);

   }    
}

module.exports = ApiError;