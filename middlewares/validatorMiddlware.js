const {
    validationResult
} = require('express-validator');


// @description : This middleware is used to validate the request body using express-validator
const valiadtorMiddleware = (req , res , next) => {
    const errors =validationResult(req);
    if(!errors.isEmpty())
    {
        return res.status(400).json({errors : errors.array()});
    }
    next();
}

module.exports = valiadtorMiddleware;