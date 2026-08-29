    const mongoose = require("mongoose");

    const productSchema = new mongoose.Schema(
    {
        name: {
        type: String,
        },

        category: {
            type: String,
            enum: ["skinCare", "hairCare"],
            default: "skinCare",
        },  

        price: {
        type: Number,
        },

        stock: {
        type: Number,
        }
    }
    );

    module.exports = mongoose.model("auth", productSchema);