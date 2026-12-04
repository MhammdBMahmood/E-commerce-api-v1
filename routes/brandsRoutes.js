const express = require('express');
const { getBrands,
        createBrand,
        getBrandById,
        updateBrandById,
        deleteBrandById
 } = require('../controllers/brandsController.js');
 const 
 {
    getBrandValidator,
    createBrandValidator,
    deleteBrandValidator,
    updateBrandValidator
 } = require ("../utils/validator/brandsValidator.js");
const router = express.Router();

router.route('/')
.get(getBrands)
.post(createBrandValidator,createBrand);

router.route('/:id')
.get(getBrandValidator,getBrandById)
.put(updateBrandValidator,updateBrandById)
.delete(deleteBrandValidator,deleteBrandById);




module.exports = router;