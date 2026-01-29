import { PageHeader } from '@/components/page-header';
import { redirect } from 'next/navigation'
import { getDoctorsBySpeciality } from '@/actions/doctors-listing';
import { DoctorCard } from '../_components/doctor-card'
import { Microscope } from 'lucide-react';

const SpecialityPage = async ({ params }: { params: Promise<{ speciality: string }> }) => {
    const { speciality } = await params;
    if (!speciality) {
        redirect("/doctors")
    }
    const { doctors, error } = await getDoctorsBySpeciality(speciality)

    // Safely decode the speciality for display
    const decodedSpeciality = decodeURIComponent(speciality);

    if (error) {
        console.error("Error fetching doctors:", error)
    }

    return (
        <div className="min-h-screen bg-slate-950 relative overflow-hidden -mt-20 pt-24 pb-12">
            {/* Global Background Effects */}
            <div className="inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-size-[14px_24px] pointer-events-none fixed z-0" />
            <div className="absolute top-0 right-0 w-125 h-125 bg-emerald-500/10 rounded-full blur-[100px] -z-10" />
            <div className="absolute bottom-0 left-0 w-125 h-125 bg-blue-500/10 rounded-full blur-[100px] -z-10" />

            <div className='mx-auto px-4 md:px-8 relative z-10 w-full max-w-360 space-y-8'>
                <div className="animate-fade-in-up">
                    <PageHeader
                        title={decodedSpeciality}
                        backLink='/doctors'
                        backLabel='All Specialities'
                    />
                </div>

                {doctors && doctors.length > 0 ? (
                    <div className='grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fade-in-up delay-100'>
                        {doctors.map((doctor) => (
                            <DoctorCard key={doctor.id} doctor={doctor} />
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-in border border-slate-800 rounded-2xl bg-slate-900/40 backdrop-blur-sm">
                        <div className="h-24 w-24 rounded-full bg-slate-800/50 flex items-center justify-center mb-6 border border-slate-700">
                            <Microscope className="h-12 w-12 text-slate-500" />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-3">
                            No doctors available in {decodedSpeciality}
                        </h3>
                        <p className="text-slate-400 max-w-md mx-auto text-lg">
                            We currently don't have any verified specialists in this field.
                            Please check back later or browse other specialties.
                        </p>
                    </div >
                )}
            </div >
        </div>
    )
}

export default SpecialityPage