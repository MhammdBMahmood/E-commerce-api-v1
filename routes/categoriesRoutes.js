const express = require('express');
const { getCategories,
        creatCategories,
        getCategoryById,
        updateCategoryById,
        deleteCategoryById
 } = require('../controllers/categoryController.js');
 const 
 {
    getCategoryValidator,
    creatCategoryValidator,
    deleteCategoryValidator,
    updateCategoryValidator
 } = require ("../utils/validator/categoryValidator.js");
const subCategoriesRoute = require("./subCategoryRoutes.js")
const router = express.Router();


router.use('/:categoryId/subCategories' , subCategoriesRoute)

router.route('/')
.get(getCategories)
.post(creatCategoryValidator,creatCategories);

router.route('/:id')
.get(getCategoryValidator,getCategoryById)
.put(updateCategoryValidator,updateCategoryById)
.delete(deleteCategoryValidator,deleteCategoryById);




module.exports = router;