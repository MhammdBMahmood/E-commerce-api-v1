const CategoriesModles = require('../modules/categoryModules');
const asyncHandler = require("express-async-handler")
const slugify = require('slugify');
const ApiError = require('../utils/apiError');


// @desc   Get all categories
// @route  GET /api/v1/categories
// @access Public
const getCategories = asyncHandler(async (req, res) => {
    const page = parseInt(req.query.page) * 1 || 1;
    const limit = parseInt(req.query.limit) * 1 || 5;
    const skip = (page - 1) * limit;
     
    const total = await CategoriesModles.countDocuments();
    const categories = await CategoriesModles.find().skip(skip).limit(limit).lean();
    // const [total, categories] = await Promise.all([
    //     CategoriesModles.countDocuments(),
    //     CategoriesModles.find().skip(skip).limit(limit).lean()
    // ]);

    res.status(200).json({
        success: true,
        page,
        results: categories.length,
        totalPages: Math.ceil(total / limit),
        message: "Categories retrieved successfully",
        data: categories
    });
});



// @desc   Get category by ID
// @route  GET /api/v1/categories/:id
// @access Public
const getCategoryById = asyncHandler(async (req, res, next) => {
    const { id } = req.params;
    const findCategory = await CategoriesModles.findById(id);

    if (!findCategory) {
        return next(
            new ApiError(
                `Category not found by id : ${id} `
                , 404
            )
        )
    }

    res.status(200).json({
        success: true,
        message: "Category retrieved successfully",
        data: findCategory
    })
});



// @desc   Create new category
// @route  POST /api/v1/categories
// @access Private/Admin
const creatCategories = asyncHandler(async (req, res) => {
    const name = req.body.name;
    const newCategories = await CategoriesModles.create({
        name: name,
        slug: slugify(name, { lower: true })
    });
    if (!newCategories) {
        return next(
            new ApiError(
                `Category not created`
                , 400
            )
        )
    }
    res.status(201).json({
        success: true,
        data: newCategories
    });
});

// @desc   Update category
// @route  PUT /api/v1/categories/:id
// @access Private/Admin
const updateCategory = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const { name } = req.body;
    const updatedCategory = await CategoriesModles.findByIdAndUpdate(
        { _id: id },
        {
            name: name,
            slug: slugify(name, { lower: true })
        },
        { returnDocument: 'after' }
    );
    if (!updatedCategory) {
        return next(
            new ApiError(
                `Category not found by id : ${id} `
                , 404
            )
        )
    }
    res.status(200).json({
        success: true,
        data: updatedCategory
    });
})


const deleteCategory = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const deletedCategory = await CategoriesModles.findByIdAndDelete(id);
    
    if (!deletedCategory) {
        return next(
            new ApiError(
                `Category not found by id : ${id} `
                , 404
            )
        )
    }

    res.status(200).json({
        success: true,
        message: "Category deleted successfully"
    })
})

module.exports = {
    getCategories,
    creatCategories,
    getCategoryById,
    updateCategory,
    deleteCategory
};
