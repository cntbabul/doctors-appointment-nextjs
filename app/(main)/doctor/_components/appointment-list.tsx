'use client'
import useFetch from '@/hooks/use-fetch'
import { Appointment } from '@/lib/generated/prisma'
import { getDoctorAppointments } from '@/actions/doctor'
import { useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Calendar, } from 'lucide-react'
import { AppointmentCard } from '@/components/AppointmentCard'

const DoctorAppointmentsList = ({ appointments: initialAppointments = [] }: { appointments: Appointment[] }) => {
    const { loading, data, fn: fetchAppointments } = useFetch(getDoctorAppointments);
    useEffect(() => {
        fetchAppointments();
    }, []);
    const appointments = data?.appointments || initialAppointments;


    return (
        <Card className='border-slate-800 bg-slate-900/40 backdrop-blur-md shadow-xl'>
            <CardHeader className="border-b border-slate-800/50 pb-4">
                <CardTitle className='text-xl font-bold text-white flex items-center'>
                    <div className="p-2 bg-emerald-500/10 rounded-lg mr-3">
                        <Calendar className='h-5 w-5 text-emerald-400' />
                    </div>
                    Upcoming Appointments
                </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
                {loading ? (
                    <div className="flex justify-center py-8">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-500"></div>
                    </div>
                ) : appointments.length > 0 ? (
                    <div className='space-y-4'>
                        {appointments.map((appointment) => (
                            <div key={appointment.id} className="transform transition-all duration-300 hover:scale-[1.01]">
                                <AppointmentCard
                                    appointment={appointment}
                                    userRole="DOCTOR"
                                    refetchAppointments={fetchAppointments}
                                />
                            </div>
                        ))}
                    </div>

                ) : (
                    <div className='flex flex-col items-center justify-center py-12 text-center'>
                        <div className='h-16 w-16 rounded-full bg-slate-800/50 flex items-center justify-center mb-4 border border-slate-700'>
                            <Calendar className='h-8 w-8 text-slate-500' />
                        </div>
                        <h3 className='text-lg font-medium text-white mb-2'>No upcoming sessions</h3>
                        <p className="text-slate-400 max-w-sm">
                            You don&apos;t have any scheduled appointments yet. Make sure
                            your availability is up to date.
                        </p>
                    </div>
                )}
            </CardContent>

        </Card >
    )
}

export default DoctorAppointmentsList