import { configDotenv } from 'dotenv';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from "pg"
configDotenv();

const pool = new Pool({
  connectionString: process.env.NeonDB_URL,
})

const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

const connectDB = async () => {
  try {
    await prisma.$connect();
    console.log(`\n PostgreSQL connected via Prisma !! `);
  } catch (error) {
    console.error("Prisma DB connection error:", error);
    process.exit(1);
  }
};

export { prisma , connectDB };