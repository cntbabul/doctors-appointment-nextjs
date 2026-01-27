"use server"

import { db } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server"
import { revalidatePath } from "next/cache";

export async function setUserRole(formData: FormData) {
    //todo:
    const { userId } = await auth();

    if (!userId) {
        throw new Error("unauthorized")
    }
    // find user from database
    const user = await db.user.findUnique({
        where: {
            clerkUserId: userId
        },

    })
    if (!user) {
        throw new Error("user not found in database")
    }
    const role = formData.get("role") as string;
    if (!role || !["PATIENT", "DOCTOR"].includes(role)) {
        throw new Error("invalid role selection")
    }
    try {
        if (role === "PATIENT") {
            await db.user.update({
                where: { clerkUserId: userId },
                data: { role: "PATIENT" }
            })
            revalidatePath("/");
            return { success: true, redirect: "/doctors" }
        }
        if (role === "DOCTOR") {
            const speciality = formData.get("speciality") as string;
            const experience = parseInt(formData.get("experience") as string, 10);
            const credentialUrl = formData.get("credentialUrl") as string;
            const description = formData.get("description") as string;

            if (!speciality || !experience || !credentialUrl || !description) {
                throw new Error("all fields are required")
            }
            await db.user.update({
                where: {
                    clerkUserId: userId,
                },
                data: {
                    role: "DOCTOR",
                    speciality,
                    experience,
                    credentialUrl,
                    description,
                    verificationStatus: "PENDING",
                }
            })
            revalidatePath("/");
            return { success: true, redirect: "/doctor/verification" }
        }
    } catch (error) {
        console.error("Error setting user role:", error);
        throw new Error("failed to set user role")
    }

}
export async function getCurrentUser() {
    const { userId } = await auth();
    if (!userId) {
        throw new Error("unauthorized")
    }
    try {
        const user = await db.user.findUnique({
            where: {
                clerkUserId: userId
            }
        })
        if (!user) {
            throw new Error("user not found in database")
        }
        return user;
    } catch (error) {
        console.error("Error getting current user:", error);
        throw new Error(`failed to get current user: ${(error as Error).message}`)
    }
}