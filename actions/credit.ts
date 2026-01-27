'use server'

import { db } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { format } from "date-fns";
import { checkUser } from "@/lib/checkUser";
import { AppError } from "@/lib/types";


//credit allocation per plan
const PLAN_CREDITS = {
    free_user: 2,
    standard: 10,
    premium: 24,
};

// each appointment cost 1 credit
const APPOINTMENT_CREDIT_COST = 2;

/**
 * Checks user's subscription and allocates monthly credits if needed
 * This should be called on app initialization (e.g., in a layout component)
 */
export async function checkAndAllocateCredits(user: any) {

    try {
        if (!user) {
            return null;
        }
        if (user.role !== "PATIENT") {
            return null;
        }

        //check user subscription
        const { has } = await auth();
        //check if user has a subscription
        const hasBasic = has({ plan: "free_user" });
        const hasStandard = has({ plan: "standard" });
        const hasPremium = has({ plan: "premium" });

        let currentPlan = null;
        let creditsToAllocate = 0;

        if (hasPremium) {
            currentPlan = "premium";
            creditsToAllocate = PLAN_CREDITS.premium;
        } else if (hasStandard) {
            currentPlan = "standard";
            creditsToAllocate = PLAN_CREDITS.standard;
        } else if (hasBasic) {
            currentPlan = "free_user";
            creditsToAllocate = PLAN_CREDITS.free_user;
        }

        // if no plan 
        if (!currentPlan) {
            return user;
        }

        // Check if we already allocated for this plan this month
        const currentMonth = format(new Date(), "yyyy-MM");
        //  If there's a transaction this month, check if it's for the same plan
        if (user.transactions.length > 0) {
            const latestTransaction = user.transactions[0];
            const transactionMonth = format(new Date(latestTransaction.createdAt), "yyy-MM");
            const transactionPlan = latestTransaction.packageId;

            if (transactionMonth === currentMonth && transactionPlan === currentPlan) {
                return user;
            }
        }

        const updatedUser = await db.$transaction(async (tx) => {
            await tx.creditTransaction.create({
                data: {
                    userId: user.id,
                    amount: creditsToAllocate,
                    type: "CREDIT_PURCHASE",
                    packageId: currentPlan,
                }
            })
            // update user credits & create transaction record
            const updatedUser = await db.$transaction(async (tx) => {
                await tx.creditTransaction.create({
                    data: {
                        userId: user.id,
                        amount: creditsToAllocate,
                        type: "CREDIT_PURCHASE",
                        packageId: currentPlan,
                    }
                })
                //update users credit balance
                const updatedUser = await tx.user.update({
                    where: {
                        id: user.id,
                    },
                    data: {
                        credits: {
                            increment: creditsToAllocate,
                        }
                    }
                })
                return updatedUser;
            })
        })

        //revalidated paths to reflect changes
        revalidatePath("/doctors")
        revalidatePath("/appointments")
        return updatedUser;

    } catch (error) {
        console.error("Error checking/allocating credits:", (error as AppError).message);
        return null;
    }
}


//Deducts credits for booking an appointment
export async function deductCreditsForAppointment(userId: any, doctorId: any) {
    try {
        const user = await db.user.findUnique({
            where: {
                id: userId,
            },
        })
        const doctor = await db.user.findUnique({
            where: {
                id: doctorId,
            },
        })

        if (!user) {
            throw new Error("User not found");
        }

        if (user.credits < APPOINTMENT_CREDIT_COST) {
            throw new Error("Not enough credits to book an appointment. Please purchase more credits.");
        }
        if (!doctor) {
            throw new Error("Doctor not found");
        }
        //deduct credits from patient to doctor
        const result = await db.$transaction(async (tx) => {
            // Create transaction record for patient (deduction)
            await tx.creditTransaction.create({
                data: {
                    userId: user.id,
                    amount: -APPOINTMENT_CREDIT_COST,
                    type: "APPOINTMENT_DEDUCTION",
                },
            });

            // Create transaction record for doctor (addition)
            await tx.creditTransaction.create({
                data: {
                    userId: doctor.id,
                    amount: APPOINTMENT_CREDIT_COST,
                    type: "APPOINTMENT_DEDUCTION", // Using same type for consistency
                },
            });

            // Update patient's credit balance (decrement)
            const updatedUser = await tx.user.update({
                where: {
                    id: user.id,
                },
                data: {
                    credits: {
                        decrement: APPOINTMENT_CREDIT_COST,
                    },
                },
            });

            // Update doctor's credit balance (increment)
            await tx.user.update({
                where: {
                    id: doctor.id,
                },
                data: {
                    credits: {
                        increment: APPOINTMENT_CREDIT_COST,
                    },
                },
            });

            return updatedUser;
        });

        return { success: true, user: result, error: null };
    } catch (error) {
        console.error("Error deducting credits for appointment:", error);
        return { success: false, error: (error as AppError).message, user: null };
    }
}