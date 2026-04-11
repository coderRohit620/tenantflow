import prisma from "../config/db.js";
import { ApiError } from "../utils/ApiError.js";

const createUser = async (data) =>{
    const user = await prisma.user.create({
        data,
        select:{
            id:true,
            name:true,
            email:true,
            createdAt:true,
        }
    });

    return user;
};

const getUserByTenant = async (tenantId) => {
    const userByTenant = await prisma.membership.findMany({
        where:{
            tenantId,
        },
        include:{
            user:{
                select:{
                    id:true,
                    name:true,
                    email:true,
                }
            }
        }
    });
    return userByTenant;
};

const getUserByEmail = async (email) => {
    const userByEmail = prisma.user.findUnique({
        where:{ email }
    });
    return userByEmail;
};

const getUserById = async (id) => {
    const userById = prisma.user.findUnique({
        where:{ id }
    });
    return userById;
};

export {
    createUser,
    getUserByTenant,
    getUserByEmail,
    getUserById
}




