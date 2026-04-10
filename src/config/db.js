
import { PrismaClient } from '@prisma/client';
import { DB_NAME } from '../constant';

const prisma = new PrismaClient();

const connectDB = async () => {
  try {
    const connectionInstance = await prisma.$connect
    (
      `${process.env.NeonDB_URL}/${DB_NAME}`
    );
    console.log(
      `\n PostgreSQL connected via Prisma !! DB HOST: ${connectionInstance.connection.host}` 
    );
  } catch (error) {
    console.error("Prisma DB connection error:", error);
    process.exit(1);
  }
};

export { prisma };
export default connectDB;