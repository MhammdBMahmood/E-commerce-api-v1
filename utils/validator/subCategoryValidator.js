const {
    check
} = require('express-validator');


const valiadtorMiddleware = require('../../middlewares/validatorMiddlware');


const idValidator = check("id")
    .isMongoId()
    .withMessage("Invalid Id SubCategory Format");

const nameValidator =
    [
        check("name")
            .notEmpty()
            .withMessage("SubCategory Name Is Required ")
            .isLength({ min: 3, max: 32 })
            .withMessage("SubCategory name must be between 3 and 32 characters"),
        check("category")
            .notEmpty()
            .withMessage("SubCategory must be belong to a category")
            .isMongoId()
            .withMessage("Invalid Id Category Format")
    ];

const getSubCategoriesValidator = [
    idValidator,
    valiadtorMiddleware
];

const creatSubCategoryValidator = [
    nameValidator,
    valiadtorMiddleware
];

const deleteSubCategoryValidator = [
    idValidator,
    valiadtorMiddleware
];

const updateSubCategoryValidator = [
    idValidator,
    check("name")
        .trim()
        .optional()
        .notEmpty()
        .withMessage("SubCategory Name Is Required ")
        .isLength({ min: 3, max: 32 })
        .withMessage("SubCategory name must be between 3 and 32 characters"),
    valiadtorMiddleware
];


module.exports =
{
    getSubCategoriesValidator,
    creatSubCategoryValidator,
    deleteSubCategoryValidator,
    updateSubCategoryValidator
}