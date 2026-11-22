const mongoose = require("mongoose");


const subCategorySchema = new mongoose.Schema(
    {
        name :{
            type : String ,
            trim : true ,
            unique : [true , "SubCategory name must be unique"],
            required : [true , "SubCategory name is required"],
            minlength : [2 , "SubCategory name must be at least 2 characters"],
            maxlength : [32 , "SubCategory name must be at most 32 characters"]
        },
        image : {
            type : String,
        },
        slug : {
            type : String,
            trim : true
        },
        category : {
            type : mongoose.Schema.ObjectId,
            ref : "Category",
            required : [true , "SubCategory must be belong to a category"]
        }
    } , {timestamps : true});


    const SubCategory = mongoose.model("SubCategory" , subCategorySchema);

    module.exports = SubCategory;