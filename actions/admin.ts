'use server'

import { db } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { VerificationStatus } from "@/lib/generated/prisma";

export async function verifyAdmin() {
    const { userId } = await auth();

    if (!userId) {
        return false;
    }

    try {
        const user = await db.user.findUnique({
            where: {
                clerkUserId: userId,
            }
        })
        return user?.role === "ADMIN";
    } catch (error) {
        console.log(error, "failed to verify admin");
        return false;
    }
}

export async function getPendingDoctors() {
    const isAdmin = await verifyAdmin();
    if (!isAdmin) throw new Error("Unauthorized");

    try {
        const pendingDoctors = await db.user.findMany({
            where: {
                role: "DOCTOR",
                verificationStatus: "PENDING",
            }, orderBy: {
                createdAt: "desc",
            }
        })
        return { doctors: pendingDoctors }
    } catch (error) {
        console.log(error, "failed to get pending doctors");
        throw new Error("failed to get pending doctors");
    }

}

export async function getVerifiedDoctors() {
    const isAdmin = await verifyAdmin();
    if (!isAdmin) throw new Error("Unauthorized");

    try {
        const verifiedDoctors = await db.user.findMany({
            where: {
                role: "DOCTOR",
                verificationStatus: "VERIFIED",
            }, orderBy: {
                createdAt: "asc",
            }
        })
        return { doctors: verifiedDoctors }
    } catch (error) {
        console.log(error, "failed to get verified doctors");
        throw new Error("failed to get verified doctors");
    }

}

export async function updateDoctorsStatus(formData: FormData) {
    const isAdmin = await verifyAdmin();
    if (!isAdmin) throw new Error("Unauthorized");

    const doctorId = formData.get("doctorId") as string;
    const status = formData.get("status") as string;
    if (!doctorId || !["VERIFIED", "REJECTED"].includes(status)) { throw new Error("Invalid data"); }

    try {
        await db.user.update({
            where: {
                id: doctorId,
            },
            data: {
                verificationStatus: status as VerificationStatus,
            }
        })
        revalidatePath("/admin");
        return { success: true }
    } catch (error) {
        console.log(error, "failed to update doctors status");
        throw new Error("failed to update doctors status");
    }

}

export async function updateDoctorActiveStatus(formData: FormData) {
    const isAdmin = await verifyAdmin();
    if (!isAdmin) throw new Error("Unauthorized");

    const doctorId = formData.get("doctorId") as string;
    const suspend = formData.get("suspend") === "true";
    if (!doctorId) { throw new Error("Doctor ID is required"); }

    try {
        const status = suspend ? "PENDING" : "VERIFIED";
        await db.user.update({
            where: {
                id: doctorId,
            },
            data: {
                verificationStatus: status as VerificationStatus,
            }
        })
        revalidatePath("/admin");
        return { success: true }
    } catch (error) {
        console.log(error, "failed to update doctors status");
        throw new Error("failed to update doctors status to suspend");
    }

}