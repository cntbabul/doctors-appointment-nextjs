import { currentUser } from "@clerk/nextjs/server";
import { db } from "./prisma";

export async function checkUser() {
    const user = await currentUser();
    if (!user) {
        return null;
    }

    const loggedInUser = await db.user.findUnique({
        where: {
            clerkUserId: user.id
        },
        include: {
            transactions: {
                where: {
                    type: "CREDIT_PURCHASE",
                    createdAt: {
                        gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
                    }
                },
                orderBy: {
                    createdAt: "desc",
                },
                take: 1
            }
        }
    })
    if (loggedInUser) {
        return loggedInUser;
    }

    const name = `${user.firstName} ${user.lastName}`;

    // Check if user exists by email (to handle re-registration with same email but new Clerk ID)
    const existingUserByEmail = await db.user.findUnique({
        where: {
            email: user.emailAddresses[0].emailAddress
        }
    });

    if (existingUserByEmail) {
        return await db.user.update({
            where: {
                id: existingUserByEmail.id
            },
            data: {
                clerkUserId: user.id,
                imageUrl: user.imageUrl, // Optional: update other fields if needed
            },
            include: {
                transactions: true
            }
        });
    }

    const newUser = await db.user.create({
        data: {
            clerkUserId: user.id,
            name,
            imageUrl: user.imageUrl,
            email: user.emailAddresses[0].emailAddress,
            transactions: {
                create: {
                    type: "CREDIT_PURCHASE",
                    packageId: "free_user",
                    amount: 2,
                }
            }
        },
        include: {
            transactions: true
        }
    })
    return newUser;
}
