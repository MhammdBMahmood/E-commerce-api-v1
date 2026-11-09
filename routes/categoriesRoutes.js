const express = require('express');
const { getCategories,
        creatCategories,
        getCategoryById,
        updateCategory,
        deleteCategory
 } = require('../controllers/categoriesController');
 const 
 {
    getCategoryValidator,
    creatCategoryValidator,
    deleteCategoryValidator,
    updateCategoryValidator
 } = require ("../utils/validator/categoryValidator.js");
const router = express.Router();

router.route('/')
.get(getCategories)
.post(creatCategoryValidator,creatCategories);

router.route('/:id')
.get(getCategoryValidator,getCategoryById)
.put(updateCategoryValidator,updateCategory)
.delete(deleteCategoryValidator,deleteCategory);




module.exports = router;