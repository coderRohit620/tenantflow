import { asyncHandler } from "../utils/acynHandler.js"
import ApiError from "../utils/ApiError.js"
import ApiResponse from "../utils/ApiResponse.js"
import * as userService from "../services/user.service.js"

const createUser = asyncHandler(async(req,res) =>{
    const {name , email , password } = req.body;

    if(!name || !email || !password ){
        throw new ApiError(400,"All fields are required")
    }

    const existingUser = await userService.getUserByEmail(email);
    if(existingUser){
        throw new ApiError(409,"User alredy exist with this email");
    }

    const user = await userService.createUser({
        name,email,password
    });

    return res
    .status(201)
    .json(
        new ApiResponse(201,user,"User created successfully")
    )

})

const getUser = asyncHandler(async(req,res) =>{
    const users = await userService.getUserByTenant(req.tenantId);

    if(!users || users.length === 0){
        throw new ApiError(404," No User Found");
    }

    return res
    .status(200)
    .json(
        new ApiResponse(200,users,"Users fetched successfully")
    )
})

export {
    createUser,
    getUser
}
