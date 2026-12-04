const {
    check
} = require('express-validator');

const valiadtorMiddleware = require('../../middlewares/validatorMiddlware');


const idValidator = check("id")
    .isMongoId()
    .withMessage("Invalid Id Brand Format");

const nameValidator = check("name")
    .notEmpty()
    .withMessage("Brand Name Is Required ")
    .isLength({ min: 2, max: 32 })
    .withMessage("Brand name must be between 2 and 32 characters");


const getBrandValidator = [
    idValidator,
    valiadtorMiddleware
];

const createBrandValidator = [
    nameValidator,
    valiadtorMiddleware
];

const deleteBrandValidator = [
    idValidator,
    valiadtorMiddleware
];

const updateBrandValidator = [
    idValidator,
    check("name")
        .trim()
        .optional()
        .notEmpty()
        .withMessage("Brand Name Is Required ")
        .isLength({ min: 3, max: 32 })
        .withMessage("Brand name must be between 3 and 32 characters"),
        valiadtorMiddleware
];


module.exports =
{
    getBrandValidator,
    createBrandValidator,
    deleteBrandValidator,
    updateBrandValidator
}