const express = require('express');

const { getCategories,
        creatCategories,
        getCategoryById,
        updateCategory,
        deleteCategory
 } = require('../controllers/categoriesController');
const router = express.Router();

router.route('/')
.get(getCategories)
.post(creatCategories);

router.route('/:id')
.get(getCategoryById)
.put(updateCategory)
.delete(deleteCategory);




module.exports = router;