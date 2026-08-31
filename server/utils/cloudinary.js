import "dotenv/config"
import { v2 as cloudinary } from 'cloudinary'
import fs from 'fs'

// Return "https" URLs by setting secure: true
cloudinary.config({
    cloudName : process.env.CLOUDINARY_CLOUD_NAME,
    apiKey : process.env.CLOUDINARY_API_KEY,
    apiSecret : process.env.CLOUDINARY_API_SECRET
});

// Log the configuration
const uploadOnCloudinary = async(localFilePath) => {

    try {
        if(!localFilePath) return null
        const response = await cloudinary.uploader.upload(localFilePath, {
            resource_type : "auto"
        })
        console.log(`File upload on Cloudinary successfully : ${response}`)
        fs.unlinkSync(localFilePath)
        return response         
    } catch (error) {
        console.error(`Something went wrong ${error}, Please try again`)
        fs.unlinkSync(localFilePath)
        return null
    }
}

export default uploadOnCloudinary