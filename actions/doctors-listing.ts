'use server'
import { db } from "@/lib/prisma"

export const getDoctorsBySpeciality = async (speciality: string) => {
    try {
        const doctors = await db.user.findMany({
            where: {
                role: "DOCTOR",
                verificationStatus: "VERIFIED",
                speciality: speciality
            },
            orderBy: {
                name: "asc"
            }
        })
        return { doctors }
    } catch (error) {
        console.log(error, "Error fetching doctors by speciality(doctor-listing)")
        return { error: "Failed fettch doctors by speciality" }
    }
}
