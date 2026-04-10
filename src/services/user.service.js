import prisma from "../config/db.js";

const createUser = async (data) =>{
    return await prisma.user.create({
        data,
        select:{
            id:true,
            name:true,
            email:true,
            created_at:true,
        }
    });
};

const getUserByTenant = async (tenantId) => {
    return await prisma.membership.findMany({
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
};

const getUserByEmail = async (email) => {
    return await prisma.user.findUnique({
        where:{ email }
    });
};

const getUserById = async (id) => {
    return await prisma.user.findUnique({
        where:{ id }
    });
};

export {
    createUser,
    getUserByTenant,
    getUserByEmail,
    getUserById
}




