import mongoose, {Schema} from "mongoose";

const cartSchema = new Schema(
    {
        customerId : mongoose.Types.ObjectId,
        ref : "User"
    }, {timestamps : true}
)


export const Cart = mongoose.model("Cart", cartSchema)