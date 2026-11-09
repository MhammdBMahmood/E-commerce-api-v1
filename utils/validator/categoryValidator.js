const {
    check
} = require('express-validator');

const valdatorMiddleware = require('../../middlewares/validatorMiddlware');
const valiadtorMiddleware = require('../../middlewares/validatorMiddlware');


const idValidator = check("id")
    .isMongoId()
    .withMessage("Invalid Id Category Format");

const nameValidator = check("name")
    .notEmpty()
    .withMessage("Category Name Is Required ")
    .isLength({ min: 3, max: 32 })
    .withMessage("Category name must be between 3 and 32 characters");


const getCategoryValidator = [
    idValidator,
    valdatorMiddleware
];

const creatCategoryValidator = [
    nameValidator,
    valiadtorMiddleware
];

const deleteCategoryValidator = [
    idValidator,
    valiadtorMiddleware
];

const updateCategoryValidator = [
    idValidator,
    check("name")
        .trim()
        .optional()
        .notEmpty()
        .withMessage("Category Name Is Required ")
        .isLength({ min: 3, max: 32 })
        .withMessage("Category name must be between 3 and 32 characters"),
        valiadtorMiddleware
];


module.exports =
{
    getCategoryValidator,
    creatCategoryValidator,
    deleteCategoryValidator,
    updateCategoryValidator
}