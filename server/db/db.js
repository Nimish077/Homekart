import "dotenv/config";
import path from "path"
import mongoose from "mongoose"
import { DB_Name } from "../constants.js"

const connectDB = async () => {
    try {
        await mongoose.connect(`${process.env.MONGODB_URI}/${DB_Name}`)
        console.log(`Database Connected`)
    } catch (error) {
        console.error(error)
        throw error
    }
}

export default connectDB