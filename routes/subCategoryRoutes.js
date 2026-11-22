const express = require("express");
const {
    creatSubCategory,
    getSubCategories,
    getSubCategoryById,
    updateSubCategryById,
    deleteSubCategoryById,
    setCategorIdToBody,
    creatFilterObj
} = require("../controllers/subCategryController");

const {
    creatSubCategoryValidator,
    updateSubCategoryValidator,
    deleteSubCategoryValidator,
    getSubCategoriesValidator 
} = require("../utils/validator/subCategoryValidator");

// mergeParams : Allow us to access paramters on other routers
const router = express.Router({mergeParams : true});

router.route('/')
.post(setCategorIdToBody,creatSubCategoryValidator, creatSubCategory)
.get(creatFilterObj,getSubCategories);

router.route('/:id')
.get(getSubCategoriesValidator,getSubCategoryById)
.put(updateSubCategoryValidator , updateSubCategryById)
.delete(deleteSubCategoryValidator , deleteSubCategoryById)

module.exports = router;