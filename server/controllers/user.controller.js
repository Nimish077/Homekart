import {asyncHandler} from "../utils/asyncHandler.js"
import { ApiError } from "../utils/ApiError.js"
import { User } from "../models/user.model.js"
import { ApiResponse } from "../utils/ApiResponse.js"


const options = {
    httpOnly: true,
    secure: true
}

const generateAccessTokenAndRefreshToken = async (userId) => {
    try {
        const user = await User.findById(userId)
        if (!user) {
            throw new ApiError(404, "User not found")
        }
        const accessToken = user.generateAccessToken()
        const refreshToken = user.generateRefreshToken()

        user.refreshToken = refreshToken
        await user.save({ validateBeforeSave: false })

        return { accessToken, refreshToken }
    } catch (error) {
        throw new ApiError(500, "Something went wrong while generating tokens")
    }
}

const registerUser = asyncHandler(async (req, res) => {
    /** 
     * req.body -> email
     * if email already exist send OTP and login
     * else OTP register user and ask name
    **/

    const { email, name } = req.body || {}
    if (!email || !name) {
        throw new ApiError(400, "Email and Name are required")
    }
    const existedUser = await User.findOne({ email })
    if (existedUser) {
        throw new ApiError(409, "User already exist")
    }

    const user = await User.create({
        email: email,
        name: name
    })
    const createdUser = await User.findById(user._id)
    if (!createdUser) {
        throw new ApiError(500, "Something went wrong while registering the user")
    }

    return res.status(201).json(
        new ApiResponse(201, createdUser, "User registered successfully")
    )
})

const loginUser = asyncHandler(async (req, res) => {
    /** 
     * req.body <- email,
     * if email matches send OTP, if not throw error
     * login user
    **/

    const { email } = req.body || {}
    if (!email) {
        throw new ApiError(400, "Enter your email")
    }

    const user = await User.findOne({ email })
    if (!user) {
        throw new ApiError(404, "User not found, please signUp")
    }

    const { accessToken, refreshToken } = await generateAccessTokenAndRefreshToken(user._id)

    return res
        .status(200)
        .cookie("accessToken", accessToken, options)
        .cookie("refreshToken", refreshToken, options)
        .json(new ApiResponse(200, user, "Login Successfully"))
})

const logoutUser = asyncHandler(async(req, res) => 
    {
        await User.findByIdAndUpdate(req.user._id, 
            {
                $set : {refreshToken : undefined}
            },
            {
                new : true
            }
        )

        res
        .status(201)
        .clearCookie("accessToken", options)
        .clearCookie("refreshToken", options)
        .json(new ApiResponse(201, {}, "User Logged Out Successfully"))
    })

export { registerUser, loginUser, logoutUser }