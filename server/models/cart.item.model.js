import mongoose, {Schema} from "mongoose";

const cartItemSchema = new Schema (
    {
        cartId : {
            type : mongoose.Types.ObjectId,
            ref : "Cart"
        },
        productId : {
            type : mongoose.Types.ObjectId,
            ref : "Product"
        }
    }, {timestamps : true})

export const CartItem = mongoose.model("CartItem", cartItemSchema)