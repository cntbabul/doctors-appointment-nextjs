"use server";

import { db } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { AppError } from "@/lib/types";

// set doctors available slot 
export async function setAvailabilitySlots(formData: FormData) {
    const { userId } = await auth();
    if (!userId) {
        throw new Error("Unauthorized");
    }

    try {
        const doctor = await db.user.findUnique({
            where: {
                clerkUserId: userId,
                role: "DOCTOR",
            },
        });

        if (!doctor) {
            throw new Error("Doctor not found");
        }
        //get ui data
        const startTime = formData.get("startTime") as string;
        const endTime = formData.get("endTime") as string;

        if (!startTime || !endTime) {
            throw new Error("Start Time end time required.");
        }
        if (startTime >= endTime) {
            throw new Error("Start Time must be before than end time.");
        }
        //check if the doctor already has a slot
        const existingSlots = await db.availability.findMany({
            where: {
                doctorId: doctor.id,
            },
        });

        //if slot exist, delete themm all
        if (existingSlots.length > 0) {
            const slotsWithNoAppointments = existingSlots.filter((slot) => slot.status !== "BOOKED")
            if (slotsWithNoAppointments.length > 0) {
                await db.availability.deleteMany({
                    where: {
                        id: {
                            in: slotsWithNoAppointments.map((slot) => slot.id),
                        },
                    },
                });
            }
        }
        //create new slot
        const newSlot = await db.availability.create({
            data: {
                doctorId: doctor.id,
                startTime: startTime,
                endTime: endTime,
                status: "AVAILABLE",
            },
        })
        revalidatePath("/doctor");
        return { success: true, slot: newSlot };
    } catch (error) {
        console.error("Failed to set availability slots:", error);
        throw new Error("Failed to set availability: " + (error as AppError).message);
    }
}

// get doctors current available slot 

export async function getDoctorAvailability() {
    const { userId } = await auth();
    if (!userId) {
        throw new Error("Unauthorized");
    }
    try {
        const doctor = await db.user.findUnique({
            where: {
                clerkUserId: userId,
                role: "DOCTOR",
            },
        });
        if (!doctor) {
            throw new Error("Doctor not found");
        }
        const availabilitySlots = await db.availability.findMany({
            where: {
                doctorId: doctor.id,
            },
            orderBy: {
                startTime: "asc",
            },
        });
        return { slots: availabilitySlots };


    } catch (error) {
        throw new Error("Failed to fetch availability slots " + (error as AppError).message);
    }
}

// doctors upcoming appointments
export async function getDoctorAppointments() {
    const { userId } = await auth();
    if (!userId) {
        throw new Error("Unauthorized");
    }
    try {
        const doctor = await db.user.findUnique({
            where: {
                clerkUserId: userId,
                role: "DOCTOR",
            },
        })
        if (!doctor) {
            throw new Error("Doctor not found");
        }
        const appointments = await db.appointment.findMany({
            where: {
                doctorId: doctor.id,
                status: {
                    in: ["SCHEDULED"],
                }
            },
            include: {
                patient: true,
            },
            orderBy: {
                startTime: "asc",
            },
        })
        return { appointments };
    } catch (error) {
        throw new Error("Failed to fetch appointments " + (error as AppError).message);
    }
}

//Cancel an appointment (can be done by both doctor and patient)

export async function cancelAppointment(formData: FormData) {
    const { userId } = await auth();
    if (!userId) {
        throw new Error("Unauthorized");
    }
    try {
        const user = await db.user.findUnique({
            where: {
                clerkUserId: userId,
            },
        })
        if (!user) {
            throw new Error("User not found");
        }
        const appointmentId = formData.get("appointmentId") as string;
        if (!appointmentId) {
            throw new Error("Appointment ID is required");
        }
        const appointment = await db.appointment.findUnique({
            where: {
                id: appointmentId,
            },
            include: {
                patient: true,
                doctor: true,
            },
        })
        if (!appointment) {
            throw new Error("Appointment not found");
        }
        if (appointment.doctorId !== user.id && appointment.patientId !== user.id) {
            throw new Error("You are not authorized to cancel this appointment(only doctor and patient can cancel the appointment)");
        }
        await db.$transaction(async (tx) => {
            await tx.appointment.update({
                where: {
                    id: appointmentId,
                },
                data: {
                    status: "CANCELLED",
                },
            })

            // credit refund 
            await tx.creditTransaction.create({
                data: {
                    userId: appointment.patientId,
                    amount: 2,
                    type: "APPOINTMENT_DEDUCTION",
                },
            })
            // update patients credit balance
            await tx.user.update({
                where: {
                    id: appointment.patientId,
                },
                data: {
                    credits: {
                        increment: 2,
                    }
                }
            })
            // update doctors credit balance
            await tx.user.update({
                where: {
                    id: appointment.doctorId,
                },
                data: {
                    credits: {
                        decrement: 2,
                    }
                }
            })
        })
        // Determine which path to revalidate based on user role
        if (user.role === "DOCTOR") {
            revalidatePath("/doctor");
        } else if (user.role === "PATIENT") {
            revalidatePath("/appointments");
        }

        return { success: true };
    } catch (error) {
        throw new Error("Failed to cancel appointment " + (error as AppError).message);
    }
}

// add notes to an appointment
export async function addAppointmentNotes(formData: FormData) {
    const { userId } = await auth();

    if (!userId) {
        throw new Error("Unauthorized");
    }

    try {
        const doctor = await db.user.findUnique({
            where: {
                clerkUserId: userId,
                role: "DOCTOR",
            },
        });

        if (!doctor) {
            throw new Error("Doctor not found");
        }

        const appointmentId = formData.get("appointmentId") as string;
        const notes = formData.get("notes") as string;

        if (!appointmentId || !notes) {
            throw new Error("Appointment ID and notes are required");
        }

        // Verify the appointment belongs to this doctor
        const appointment = await db.appointment.findUnique({
            where: {
                id: appointmentId,
                doctorId: doctor.id,
            },
        });

        if (!appointment) {
            throw new Error("Appointment not found");
        }

        // Update the appointment notes
        const updatedAppointment = await db.appointment.update({
            where: {
                id: appointmentId,
            },
            data: {
                notes,
            },
        });

        revalidatePath("/doctor");
        return { success: true, appointment: updatedAppointment };
    } catch (error) {
        console.error("Failed to add appointment notes:", error);
        throw new Error("Failed to update notes: " + (error as AppError).message);
    }
}


// Mark an appointment as completed (only by doctor after end time)
export async function markAppointmentCompleted(formData: FormData) {
    const { userId } = await auth();

    if (!userId) {
        throw new Error("Unauthorized");
    }

    try {
        const doctor = await db.user.findUnique({
            where: {
                clerkUserId: userId,
                role: "DOCTOR",
            },
        });

        if (!doctor) {
            throw new Error("Doctor not found");
        }

        const appointmentId = formData.get("appointmentId") as string;

        if (!appointmentId) {
            throw new Error("Appointment ID is required");
        }

        // Find the appointment
        const appointment = await db.appointment.findUnique({
            where: {
                id: appointmentId,
                doctorId: doctor.id, // Ensure appointment belongs to this doctor
            },
            include: {
                patient: true,
            },
        });

        if (!appointment) {
            throw new Error("Appointment not found or not authorized");
        }

        // Check if appointment is currently scheduled
        if (appointment.status !== "SCHEDULED") {
            throw new Error("Only scheduled appointments can be marked as completed");
        }

        // Check if current time is after the appointment end time
        const now = new Date();
        const appointmentEndTime = new Date(appointment.endTime);

        if (now < appointmentEndTime) {
            throw new Error(
                "Cannot mark appointment as completed before the scheduled end time"
            );
        }

        // Update the appointment status to COMPLETED
        const updatedAppointment = await db.appointment.update({
            where: {
                id: appointmentId,
            },
            data: {
                status: "COMPLETED",
            },
        });

        revalidatePath("/doctor");
        return { success: true, appointment: updatedAppointment };
    } catch (error) {
        console.error("Failed to mark appointment as completed:", error);
        throw new Error(
            "Failed to mark appointment as completed: " + (error as AppError).message
        );
    }
}