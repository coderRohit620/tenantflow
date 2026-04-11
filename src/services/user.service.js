import { prisma } from "../config/db.js";

const createServiceUser = async (data) =>{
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
    const userByEmail = await prisma.user.findUnique({
        where:{ email },
    });
    return userByEmail;
};

const getUserById = async (id) => {
    const userById = await prisma.user.findUnique({
        where:{ id },
        select:{
            id:true,
            name:true,
            email:true,
            createdAt:true,
        }
    });
    return userById;
};

export {
    createServiceUser,
    getUserByTenant,
    getUserByEmail,
    getUserById
}




