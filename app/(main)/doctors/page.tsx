import React from 'react'
import { SPECIALITIES } from '@/lib/specialities'
import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { Search } from 'lucide-react'

const DoctorsPage = () => {
    return (
        <div className="min-h-screen bg-slate-950 relative overflow-hidden -mt-20 pt-20">
            {/* Background Effects */}
            <div className="inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-size-[14px_24px] pointer-events-none fixed z-0" />
            <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] -z-10" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-[100px] -z-10" />

            <div className="mx-auto px-4 md:px-8 py-8 relative z-10 w-full max-w-360">
                {/* Header Section */}
                <div className="text-center max-w-3xl mx-auto mb-8 space-y-4 animate-fade-in-up">
                    <div className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-sm font-medium text-emerald-400 backdrop-blur-sm mb-4">
                        <span className="flex h-2 w-2 rounded-full bg-emerald-500 mr-2 animate-pulse"></span>
                        Find a Specialist
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                        Choose a <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-cyan-500">Specialty</span>
                    </h1>
                    <p className="text-slate-400 text-lg leading-relaxed">
                        Select a medical field below to find top-rated doctors available for video consultations and in-person appointments.
                    </p>

                    {/* Search Placeholder - Functional search could go here */}
                    {/* <div className="relative max-w-md mx-auto mt-8">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Search className="h-5 w-5 text-slate-500" />
                        </div>
                        <input 
                            type="text" 
                            className="block w-full pl-10 pr-3 py-3 border border-slate-700 rounded-full leading-5 bg-slate-900/50 text-slate-300 placeholder-slate-500 focus:outline-none focus:bg-slate-900 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all duration-300" 
                            placeholder="Search for symptoms or doctors..." 
                        />
                    </div> */}
                </div>

                {/* Specialties Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 animate-fade-in-up delay-100">
                    {SPECIALITIES.map((speciality, index) => (
                        <Link
                            key={speciality.name}
                            href={`/doctors/${speciality.name}`}
                            className="group block"
                        >
                            <Card className="h-full border-slate-800 bg-slate-900/40 backdrop-blur-sm transition-all duration-300 hover:bg-slate-800/60 hover:border-emerald-500/30 hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-900/10">
                                <CardContent className="p-8 flex flex-col items-center justify-center text-center h-full gap-4">
                                    <div className="w-16 h-16 rounded-2xl bg-linear-to-br from-slate-800 to-slate-900 border border-slate-700 flex items-center justify-center group-hover:scale-110 group-hover:border-emerald-500/50 transition-all duration-300 shadow-lg">
                                        <div className="text-emerald-400 group-hover:text-emerald-300 transition-colors">
                                            {/* Clone element to increase icon size if needed, or rely on CSS */}
                                            {React.isValidElement(speciality.icon) && React.cloneElement(speciality.icon, { className: "h-8 w-8" } as any)}
                                        </div>
                                    </div>
                                    <div className="space-y-1">
                                        <h3 className="font-semibold text-lg text-white group-hover:text-emerald-400 transition-colors">
                                            {speciality.name}
                                        </h3>
                                        <p className="text-xs text-slate-500 group-hover:text-slate-400 transition-colors">
                                            Browse Doctors
                                        </p>
                                    </div>
                                </CardContent>
                            </Card>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default DoctorsPage