import mongoose, { Schema } from "mongoose";

const orderSchema = new Schema(
    {
        orderId : {
            type : mongoose.Types.ObjectId,
            ref : "Order"
        },
        productId : {
            type : mongoose.Types.ObjectId,
            ref : "Product"
        },
        quantity : { 
            type : Number,
            required : true
        },
        price : {
            type : Number,
            required : true
        }
    }
)