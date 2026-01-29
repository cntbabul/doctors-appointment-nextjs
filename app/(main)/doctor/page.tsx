import { getDoctorAppointments, getDoctorAvailability } from '@/actions/doctor';
import { getCurrentUser } from '@/actions/onboarding'
import { TabsContent } from '@radix-ui/react-tabs';
import { redirect } from 'next/navigation';
import React from 'react'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PageHeader } from '@/components/page-header';
import { Stethoscope, Calendar, Clock } from 'lucide-react';
import AvailabilitySettings from './_components/availability-settings';
import DoctorAppointmentsList from './_components/appointment-list';

export const metadata = {
    title: "Doctor Dashboard",
    description: "Doctor Dashboard",
}

const DoctorDashboard = async () => {
    const user = await getCurrentUser();

    if (!user || user.role !== "DOCTOR") {
        redirect("/onboarding")
    }
    if (user.verificationStatus !== "VERIFIED") {
        redirect("/onboarding")
    }

    const [appointmentsData, availabilityData] = await Promise.all([
        getDoctorAppointments(),
        getDoctorAvailability()
    ])


    return (
        <div className="min-h-screen bg-slate-950 relative overflow-hidden -mt-20 pt-24 pb-12">
            {/* Global Background Effects */}
            <div className="inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-size-[14px_24px] pointer-events-none fixed z-0" />
            <div className="absolute top-0 right-0 w-125 h-125 bg-emerald-500/10 rounded-full blur-[100px] -z-10" />
            <div className="absolute bottom-0 left-0 w-125 h-125 bg-blue-500/10 rounded-full blur-[100px] -z-10" />

            <div className="mx-auto px-4 md:px-8 relative z-10 w-full max-w-360">
                <div className="mb-8 animate-fade-in-up">
                    <PageHeader
                        title="Doctor Dashboard"
                        icon={<Stethoscope />}
                        backLink="/"
                        backLabel="Back to Home"
                    />
                </div>

                <Tabs defaultValue="appointments" className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
                    <TabsList className='lg:col-span-1 h-auto flex flex-row lg:flex-col justify-start w-full rounded-xl lg:space-y-4 space-x-2 lg:space-x-0 sticky top-24 z-20 p-0 bg-transparent'>
                        <TabsTrigger
                            value="appointments"
                            className='flex-1 lg:flex-none lg:w-full lg:flex lg:items-center lg:justify-start px-4 h-16 data-[state=active]:bg-slate-900/60 data-[state=active]:border-slate-800 data-[state=active]:border data-[state=active]:text-white data-[state=active]:shadow-xl transition-all duration-300 rounded-xl text-slate-500 hover:text-slate-300 hover:bg-slate-900/30 justify-center group border border-transparent'
                        >
                            <div className="flex items-center gap-3">
                                <div className="p-2 rounded-lg bg-slate-900/50 group-hover:bg-slate-800 group-data-[state=active]:bg-emerald-500/10 transition-colors border border-slate-800 group-data-[state=active]:border-emerald-500/20">
                                    <Calendar className='h-4 w-4 group-data-[state=active]:text-emerald-400 text-slate-400 group-hover:text-slate-200 transition-colors' />
                                </div>
                                <span className='text-sm font-semibold tracking-wide'>Appointments</span>
                            </div>
                        </TabsTrigger>

                        <TabsTrigger
                            value="availability"
                            className='flex-1 lg:flex-none lg:w-full lg:flex lg:items-center lg:justify-start px-4 h-16 data-[state=active]:bg-slate-900/60 data-[state=active]:border-slate-800 data-[state=active]:border data-[state=active]:text-white data-[state=active]:shadow-xl transition-all duration-300 rounded-xl text-slate-500 hover:text-slate-300 hover:bg-slate-900/30 justify-center group border border-transparent'
                        >
                            <div className="flex items-center gap-3">
                                <div className="p-2 rounded-lg bg-slate-900/50 group-hover:bg-slate-800 group-data-[state=active]:bg-emerald-500/10 transition-colors border border-slate-800 group-data-[state=active]:border-emerald-500/20">
                                    <Clock className='h-4 w-4 group-data-[state=active]:text-emerald-400 text-slate-400 group-hover:text-slate-200 transition-colors' />
                                </div>
                                <span className='text-sm font-semibold tracking-wide'>Availability</span>
                            </div>
                        </TabsTrigger>
                    </TabsList>

                    <div className="lg:col-span-3 space-y-6">
                        <TabsContent value="appointments" className='mt-0 animate-fade-in'>
                            <DoctorAppointmentsList appointments={appointmentsData.appointments || []} />
                        </TabsContent>
                        <TabsContent value="availability" className='mt-0 w-full animate-fade-in'>
                            <AvailabilitySettings slots={availabilityData.slots || []} />
                        </TabsContent>
                    </div>
                </Tabs>
            </div>
        </div>
    )
}

export default DoctorDashboard