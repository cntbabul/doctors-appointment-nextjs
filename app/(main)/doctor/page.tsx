import { getDoctorAppointments, getDoctorAvailability } from '@/actions/doctor';
import { getCurrentUser } from '@/actions/onboarding'
import { TabsContent } from '@radix-ui/react-tabs';
import { redirect } from 'next/navigation';
import React from 'react'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Calendar, Clock } from 'lucide-react';
import AvailabilitySettings from './_components/availability-settings';
import DoctorAppointmentsList from './_components/appointment-list';

export const metadata = {
    title: "Doctor Dashboard",
    description: "Doctor Dashboard",
}

const DoctorDashboard = async () => {
    const user = await getCurrentUser();

    const [appointmentsData, availabilityData] = await Promise.all([
        getDoctorAppointments(),
        getDoctorAvailability()
    ])
    if (!user || user.role !== "DOCTOR") {
        redirect("/onboarding")
    }
    if (user.verificationStatus !== "VERIFIED") {
        redirect("/onboarding")
    }


    return (
        <div className="md:col-span-3">
            <Tabs
                defaultValue="appointments"
                className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                <TabsList className='md:col-span-1 bg-muted/30 border h-14 md:h-28 flex sm:flex-row  md:flex-col w-full p-2 md:p-1 rounded-md md:space-y-2 sm:space-x-2 md:space-x-0'>
                    <TabsTrigger value="appointments" className='flex-1 md:flex md:items-center md:justify-start md:px-4 md:py-3 w-full'>
                        <Calendar className='h-4 w-4 mr-2 hidden md:inline' />
                        <span className='hidden md:inline'>Appointments</span>
                    </TabsTrigger>
                    <TabsTrigger value="availability" className='flex-1 md:flex md:items-center md:justify-start md:px-4 md:py-3 w-full'>
                        <Clock className='h-4 w-4 mr-2 hidden md:inline' />
                        <span className='hidden md:inline'>Availability</span>
                    </TabsTrigger>
                </TabsList>

                <TabsContent value="appointments" className='lg:col-span-3'>
                    <DoctorAppointmentsList appointments={appointmentsData.appointments || []} />
                </TabsContent>
                <TabsContent value="availability" className='w-full lg:col-span-3'>
                    <AvailabilitySettings slots={availabilityData.slots || []} />
                </TabsContent>
            </Tabs>
        </div>
    )
}

export default DoctorDashboard