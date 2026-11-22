const subCategory = require('../models/subCategoryModel');
const asyncHandler = require("express-async-handler")
const slugify = require('slugify');
const ApiError = require('../utils/apiError');
const SubCategoryModel = require('../models/subCategoryModel');

const setCategorIdToBody = (req, res, next) => {
    if (!req.body.category) req.body.category = req.params.categoryId;
    next();
}

const creatFilterObj = (req, res, next) => {
    let filterObject = {};
    if (req.params.categoryId)
        filterObject = { category: req.params.categoryId }
    req.filterObject = filterObject;
    next();
}



// @desc  Create new sub category
// @route  POST /api/v1/subCategories
// @access Private
const creatSubCategory = asyncHandler(async (req, res, next) => {
    const { name, category } = req.body;
    const newSubCategory = await subCategory.create({
        name,
        slug: slugify(name),
        category
    });
    if (!newSubCategory) {
        return next(
            new ApiError(
                `SubCategoryModel not created`,
                400
            )
        )
    }
    res.status(201).json({
        success: true,
        data: newSubCategory
    });
});

// @desc Get list of subCategories
//@rout GET /api/v1/subcategories
//@access Public
const getSubCategories = asyncHandler(async (req, res) => {
    const page = parseInt(req.query.page) * 1 || 1;
    const limit = parseInt(req.query.limit) * 1 || 5;
    const skip = (page - 1) * limit;

    const [total, subCategories] = await Promise.all([
        subCategory.countDocuments(),
        subCategory.find(req.filterObject)
            .skip(skip).
            limit(limit)
            .lean()
        // .populate({path : 'category' , select : 'name -_id'})
    ]);

    res.status(200).json({
        success: true,
        page,
        results: subCategories.length,
        totalPages: Math.ceil(total / limit),
        message: "SubCategories retrieved successfully",
        data: subCategories
    });
});

// @desc Get spicific SubCategoryModel by id
// @rout GET /api/v1/subcategories/:id
// @access Public
const getSubCategoryById = asyncHandler(async (req, res, next) => {
    const { id } = req.params;

    const findSubCategory = await subCategory.findById(id)
    // .populate({path : 'category' , select : 'name -_id'});

    if (!findSubCategory) {
        return next(
            new ApiError(
                `No subCategry found by id : ${id}`,
                404
            )
        )
    }

    res.status(200).json({
        success: true,
        message: "SubCategoryModel retrieved successfully",
        data: findSubCategory
    })
});

// @desc Update specific subCategory by id
// @rout PUT /api/v1/subcategories/:id
// @access Private
const updateSubCategryById = asyncHandler(async (req, res, next) => {
    const { id } = req.params;
    const { name, category } = req.body;
    const updateSubCtegory = await SubCategoryModel.findOneAndUpdate(
        {
            _id: id
        },
        {
            name: name,
            slug: slugify(name, { lower: true }),
            category: category
        },
        {
            new: true,
            runValidators: true
        }
    );
    if (!updateSubCtegory) {
        return next(
            new ApiError(
                `No subCategry found by id : ${id}`,
                404
            )
        )
    }
    res.status(200).json({
        success: true,
        message: "SubCategoryModel updated successfully",
        data: updateSubCtegory
    })
});


// @desc Delete specific subCategory by id
// @rout DELETE /api/v1/subcategories/:id
// @access Private
const deleteSubCategoryById = asyncHandler(async (req, res, next) => {
    const { id } = req.params;
    const deleteSubCategory = await SubCategoryModel.findByIdAndDelete(id);
    if (!deleteSubCategory) {
        return next(new ApiError(`No subCategory found for this id ${id}`, 404));
    }
    res.status(200).json({
        success: true,
        message: "SubCategoryModel deleted successfully",
    });

});







module.exports =
{
    creatSubCategory,
    getSubCategories,
    getSubCategoryById,
    updateSubCategryById,
    deleteSubCategoryById,
    setCategorIdToBody,
    creatFilterObj
}