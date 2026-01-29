import { getPatientAppointments } from "@/actions/patient";
import { PageHeader } from "@/components/page-header";
import { AppointmentCard } from "@/components/AppointmentCard";
import { Calendar } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/actions/onboarding";

export default async function PatientAppointmentsPage() {
    const user = await getCurrentUser();
    if (!user || user.role !== "PATIENT") {
        redirect("/onboarding");
    }
    const { appointments, error } = await getPatientAppointments();

    return (
        <div className="min-h-screen bg-slate-950 relative overflow-hidden -mt-20 pt-20">
            {/* Global Background Effects */}
            <div className="inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-size-[14px_24px] pointer-events-none fixed z-0" />
            <div className="absolute top-0 right-0 w-125 h-125 bg-emerald-500/10 rounded-full blur-[100px] -z-10" />

            <div className="container mx-auto px-4 md:px-8 py-12 relative z-10 max-w-360">
                <PageHeader
                    icon={<Calendar />}
                    title="Your Schedule"
                    backLink="/doctors"
                    backLabel="Find More Doctors"
                />

                <div className="space-y-6 animate-fade-in-up">
                    <div className="flex items-center justify-between mb-4 px-2 text-slate-400 text-sm font-medium uppercase tracking-wider">
                        <span>Upcoming Sessions</span>
                        <span>{appointments?.length || 0} scheduled</span>
                    </div>

                    {error ? (
                        <Card className="border-red-900/20 bg-red-900/10 backdrop-blur-sm">
                            <CardContent className="p-8 text-center">
                                <p className="text-red-400 text-lg">Unable to load appointments: {error}</p>
                            </CardContent>
                        </Card>
                    ) : appointments && appointments.length > 0 ? (
                        <div className="grid grid-cols-1 gap-6">
                            {appointments.map((appointment: any) => (
                                <AppointmentCard
                                    key={appointment.id}
                                    appointment={appointment}
                                    userRole="PATIENT"
                                />
                            ))}
                        </div>
                    ) : (
                        <Card className="border-slate-800 bg-slate-900/40 backdrop-blur-md">
                            <CardContent className="flex flex-col items-center justify-center py-16 text-center">
                                <div className="h-20 w-20 rounded-full bg-slate-800/50 flex items-center justify-center mb-6 border border-slate-700">
                                    <Calendar className="h-10 w-10 text-slate-500" />
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-3">
                                    No appointments yet
                                </h3>
                                <p className="text-slate-400 max-w-md mx-auto mb-8 text-lg">
                                    You haven't booked any consultations. Search for a specialist to get started.
                                </p>
                                <a
                                    href="/doctors"
                                    className="inline-flex items-center justify-center rounded-lg bg-emerald-600 px-8 py-3 text-sm font-medium text-white shadow-lg shadow-emerald-500/20 hover:bg-emerald-700 hover:scale-105 transition-all"
                                >
                                    Book First Appointment
                                </a>
                            </CardContent>
                        </Card>
                    )}
                </div>
            </div>
        </div>
    );
}