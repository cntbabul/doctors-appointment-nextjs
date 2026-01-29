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
            <div className="min-h-screen bg-slate-950 relative overflow-hidden -mt-20 pt-24 pb-12">
                {/* Global Background Effects */}
                <div className="inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-size-[14px_24px] pointer-events-none fixed z-0" />
                <div className="absolute top-0 right-0 w-125 h-125 bg-emerald-500/10 rounded-full blur-[100px] -z-10" />
                <div className="absolute bottom-0 left-0 w-125 h-125 bg-blue-500/10 rounded-full blur-[100px] -z-10" />

                <div className='mx-auto px-4 md:px-8 relative z-10 w-full max-w-360'>
                    <PageHeader
                        title={`Dr. ${doctor.name}`}
                        backLink={`/doctors/${doctor.speciality}`}
                        backLabel={`Back to ${doctor.speciality}`}
                    />
                    {children}
                </div>
            </div>
        );
    } catch (e) {
        // If it's a redirect error, let it bubble up
        if ((e as Error).message === 'NEXT_REDIRECT') throw e;
        redirect("/doctors");
    }
}
