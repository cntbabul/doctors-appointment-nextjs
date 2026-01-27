import { PrismaClient } from './lib/generated/prisma/client';

const prisma = new PrismaClient({} as any);

async function main() {
    try {
        const users = await prisma.user.findMany();
        console.log('Users:', users);
    } catch (e) {
        console.error('Error:', e);
    } finally {
        await prisma.$disconnect();
    }
}

main();
