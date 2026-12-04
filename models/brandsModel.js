const mongoose = require('mongoose')


const BrandsSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Brand name is required'],
            unique: [true, 'Brand name must be unique'],
            minlength: [2, 'Brand name must be at least 2 characters'],
            maxlength: [32, 'Brand name must be at most 32 characters'],
            trim: true
        },
        slug: {
            type: String,
            lowercase: true
        },
        image: {
            type: String,
        }
    }, { timestamps: true });

BrandsSchema.index({ createdAt: -1 });

const BrandsModel = mongoose.model('Brand', BrandsSchema);

module.exports = BrandsModel;