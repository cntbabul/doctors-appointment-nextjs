import React from 'react';
import { getDoctorById } from "@/actions/appointments";
import { redirect } from "next/navigation";
import { PageHeader } from "@/components/page-header";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
    const resolvedParams = await params;
    const id = resolvedParams?.id;

    if (!id) return { title: "Doctor Not Found" };

    try {
        const { doctor } = await getDoctorById(id);
        if (!doctor) {
            return {
                title: "Doctor Not Found",
            };
        }

        return {
            title: `Dr. ${doctor.name} -MediMeet`,
            description: `Book an appointment with Dr. ${doctor.name}, ${doctor.speciality} specialist with ${doctor.experience} years of experience`,
        };
    } catch {
        return {
            title: "Error Loading Doctor",
        };
    }
}

export default async function DoctorProfileLayout({ children, params }: { children: React.ReactNode; params: Promise<{ id: string }> }) {
    const resolvedParams = await params;
    const id = resolvedParams?.id;

    if (!id) {
        redirect("/doctors");
    }

    try {
        const { doctor } = await getDoctorById(id);
        if (!doctor) {
            redirect("/doctors");
        }

        return (
            <div className='container mx-auto'>
                <PageHeader
                    title={`Dr. ${doctor.name}`}
                    backLink={`/doctors/${doctor.speciality}`}
                    backLabel={`Back to ${doctor.speciality}`}
                />
                {children}
            </div>
        );
    } catch (e) {
        // If it's a redirect error, let it bubble up
        if ((e as Error).message === 'NEXT_REDIRECT') throw e;
        redirect("/doctors");
    }
}
