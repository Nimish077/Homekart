import mongoose, { Schema } from "mongoose";

const payment = ["COD", "UPI"]
const paymentSchema = new Schema(
    {
        orderId : {
            type : mongoose.Types.ObjectId,
            ref  : "Order"
        },
        paymentMethod : {
            type : String,
            enum : payment,
            default : "COD",
            required : true
        },
        paymentStatus : {
            type : Boolean,
            required : true,
            default : [false, "Pending"]
        }
    }, 
    {timestamps : true})

export const Payment = mongoose.model("Payment", paymentSchema)