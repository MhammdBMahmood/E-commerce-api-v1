const BrandsModle = require('../models/brandsModel');
const asyncHandler = require("express-async-handler")
const slugify = require('slugify');
const ApiError = require('../utils/apiError');


// @desc   Get all brands
// @route  GET /api/v1/brands
// @access Public
const getBrands = asyncHandler(async (req, res) => {
    const page = parseInt(req.query.page) * 1 || 1;
    const limit = parseInt(req.query.limit) * 1 || 5;
    const skip = (page - 1) * limit;
     
    // const total = await BrandsModle.countDocuments();
    // const brands = await BrandsModle.find().skip(skip).limit(limit).lean();
    const [total, brands] = await Promise.all([
        BrandsModle.countDocuments(),
        BrandsModle.find().skip(skip).limit(limit).lean()
    ]);

    res.status(200).json({
        success: true,
        page,
        results: brands.length,
        totalPages: Math.ceil(total / limit),
        message: "Brands retrieved successfully",
        data: brands
    });
});



// @desc   Get brand by ID
// @route  GET /api/v1/brands/:id
// @access Public
const getBrandById = asyncHandler(async (req, res, next) => {
    const { id } = req.params;
    const findBrand = await BrandsModle.findById(id);

    if (!findBrand) {
        return next(
            new ApiError(
                `Brand not found by id : ${id} `
                , 404
            )
        )
    }

    res.status(200).json({
        success: true,
        message: "Brand retrieved successfully",
        data: findBrand
    })
});



// @desc   Create new brand
// @route  POST /api/v1/brands
// @access Private/Admin
const createBrand = asyncHandler(async (req, res) => {
    const name = req.body.name;
    const newBrands = await BrandsModle.create({
        name: name,
        slug: slugify(name, { lower: true })
    });
    if (!newBrands) {
        return next(
            new ApiError(
                `Brand not created`
                , 400
            )
        )
    }
    res.status(201).json({
        success: true,
        data: newBrands
    });
});

// @desc   Update brand
// @route  PUT /api/v1/brands/:id
// @access Private/Admin
const updateBrandById = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const { name } = req.body;
    const updatedBrand = await BrandsModle.findByIdAndUpdate(
        { _id: id },
        {
            name: name,
            slug: slugify(name, { lower: true })
        },
        { returnDocument: 'after' }
    );
    if (!updatedBrand) {
        return next(
            new ApiError(
                `Brand not found by id : ${id} `
                , 404
            )
        )
    }
    res.status(200).json({
        success: true,
        data: updatedBrand
    });
})


const deleteBrandById = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const deletedBrand = await BrandsModle.findByIdAndDelete(id);
    
    if (!deletedBrand) {
        return next(
            new ApiError(
                `Brand not found by id : ${id} `
                , 404
            )
        )
    }

    res.status(200).json({
        success: true,
        message: "Brand deleted successfully"
    })
})

module.exports = {
    getBrands,
    createBrand,
    getBrandById,
    updateBrandById,
    deleteBrandById
};
