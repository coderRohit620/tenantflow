import { prisma } from './src/config/db.js';

async function main() {
    try {
        await prisma.membership.findMany({
            where: { tenantId: "1" },
            include: {
                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                    }
                }
            }
        });
        console.log("SUCCESS!");
    } catch (e) {
        console.error("ERROR CAUGHT:");
        console.error(e.message);
    }
}
main();
