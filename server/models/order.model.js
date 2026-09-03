import mongoose, { Schema } from "mongoose";

const orderSchema = new Schema(
    {
        customerId : {
            type : mongoose.Types.ObjectId,
            ref : "User"
        },
        totalAmount : {
            type : Number,
            required : true
        },
        status : {
            type : Boolean,
            required : true
        }
    }, {timestamps : true})

export const Order = mongoose.model("Order", orderSchema)