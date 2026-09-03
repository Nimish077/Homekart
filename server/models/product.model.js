import mongoose, {Schema} from "mongoose";

const productSchema = new Schema(
    {
        sellerId : {
            type : mongoose.Types.ObjectId,
            ref : "User"
        },
        name : {
            type : String,
            required : [true, "Please Enter Product Name"],
            trim : true
        },
        description : {
            type : String,
            required : [true, "Give description"]
        },
        price : {
            type : Number,
            required : [true, "Please enter the price"],
        },
        stock : {
            type : Number,
            required : true
        },
        category : {
            type : String,
            required : true
        }
    }, {timestamps : true}
)

export const Product =  mongoose.model("Product", productSchema)