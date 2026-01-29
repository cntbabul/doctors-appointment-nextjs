"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
    User as UserIcon,
    Calendar,
    Clock,
    Medal,
    FileText,
    ChevronDown,
    ChevronUp,
    AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { SlotPicker } from './slot-picker';
import { AppointmentForm } from './appointment-form';
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Slot } from "@/lib/types";
import { User } from "@/lib/generated/prisma/client";

interface DaySlots {
    date: string;
    displayDate: string;
    slots: Slot[];
}

interface DoctorProfileProps {
    doctor: User;
    availableDays: DaySlots[];
}

export function DoctorProfile({ doctor, availableDays }: DoctorProfileProps) {
    const [showBooking, setShowBooking] = useState(false);
    const [selectedSlot, setSelectedSlot] = useState<Slot | null>(null);
    const router = useRouter();

    // total available slots
    const totalSlots = availableDays?.reduce((total, day) => total + day.slots.length, 0);

    const toggleBooking = () => {
        setShowBooking(!showBooking);
        if (!showBooking) {
            //scroll to booking section when expanding
            setTimeout(() => {
                document.getElementById("booking-section")?.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                })
            }, 100)
        }
    }
    const handleSlotSelect = (slot: Slot) => {
        setSelectedSlot(slot);
        // setShowBooking(true); //todo
    }
    const handleBookingComplete = () => {
        // setShowBooking(false);
        router.push("/appointments");
    }



    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Left column - Doctor Photo and Quick Info (fixed on scroll) */}
            <div className="md:col-span-1 animate-fade-in-up">
                <div className="md:sticky md:top-32">
                    <Card className="border-slate-800 bg-slate-900/40 backdrop-blur-md shadow-xl overflow-hidden">
                        <CardContent className="pt-8">
                            <div className="flex flex-col items-center text-center">
                                <div className="relative w-40 h-40 rounded-full overflow-hidden mb-6 bg-slate-800 ring-4 ring-slate-800/50 shadow-2xl">
                                    {doctor.imageUrl ? (
                                        <Image
                                            src={doctor.imageUrl}
                                            alt={doctor.name || "Doctor"}
                                            fill
                                            className="object-cover"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center bg-slate-800 text-slate-500">
                                            <UserIcon className="h-20 w-20" />
                                        </div>
                                    )}
                                </div>

                                <h2 className="text-2xl font-bold text-white mb-2">
                                    Dr. {doctor.name}
                                </h2>

                                <Badge
                                    variant="outline"
                                    className="bg-emerald-500/10 border-emerald-500/20 text-emerald-400 mb-6 px-4 py-1.5 rounded-full"
                                >
                                    {doctor.speciality}
                                </Badge>

                                <div className="flex items-center justify-center mb-6 text-slate-400 text-sm">
                                    <Medal className="h-4 w-4 text-emerald-500 mr-2" />
                                    <span>
                                        {doctor.experience} years experience
                                    </span>
                                </div>

                                <Button
                                    onClick={toggleBooking}
                                    className={`w-full transition-all duration-300 ${showBooking
                                        ? "bg-slate-700 hover:bg-slate-600 text-white"
                                        : "bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-500/20"}`}
                                >
                                    {showBooking ? (
                                        <>
                                            Hide Booking
                                            <ChevronUp className="ml-2 h-4 w-4" />
                                        </>
                                    ) : (
                                        <>
                                            Book Appointment
                                            <ChevronDown className="ml-2 h-4 w-4" />
                                        </>
                                    )}
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>

            {/* Right column - Doctor Details and Booking Section */}
            {/* Right column - Doctor Details and Booking Section */}
            <div className="md:col-span-2 space-y-8 animate-fade-in-up delay-100">
                <Card className="border-slate-800 bg-slate-900/40 backdrop-blur-md shadow-xl">
                    <CardHeader className="border-b border-slate-800/50 pb-6">
                        <CardTitle className="text-2xl font-bold text-white">
                            About Dr. {doctor.name}
                        </CardTitle>
                        <CardDescription className="text-slate-400">
                            Professional background and expertise
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="pt-6 space-y-8">
                        <div className="space-y-4">
                            <div className="flex items-center gap-2 mb-2">
                                <div className="p-2 bg-emerald-500/10 rounded-lg">
                                    <FileText className="h-5 w-5 text-emerald-400" />
                                </div>
                                <h3 className="text-white font-semibold text-lg">Description</h3>
                            </div>
                            <p className="text-slate-300 leading-relaxed whitespace-pre-line pl-1">
                                {doctor.description}
                            </p>
                        </div>

                        <Separator className="bg-slate-800" />

                        <div className="space-y-4">
                            <div className="flex items-center gap-2 mb-2">
                                <div className="p-2 bg-emerald-500/10 rounded-lg">
                                    <Clock className="h-5 w-5 text-emerald-400" />
                                </div>
                                <h3 className="text-white font-semibold text-lg">Availability</h3>
                            </div>
                            {totalSlots > 0 ? (
                                <div className="flex items-center p-4 bg-emerald-500/5 border border-emerald-500/10 rounded-xl">
                                    <Calendar className="h-5 w-5 text-emerald-400 mr-3" />
                                    <p className="text-slate-300">
                                        <span className="font-semibold text-white">{totalSlots} time slots</span> available for booking over the next 4 days
                                    </p>
                                </div>
                            ) : (
                                <Alert className="bg-red-900/10 border-red-900/20 text-red-200">
                                    <AlertCircle className="h-4 w-4 stroke-red-400" />
                                    <AlertDescription className="ml-2">
                                        No available slots for the next 4 days. Please check back later.
                                    </AlertDescription>
                                </Alert>
                            )}
                        </div>
                    </CardContent>
                </Card>

                {/* Booking Section - Conditionally rendered */}
                {showBooking && (
                    <div id="booking-section" className="animate-fade-in pt-4">
                        <Card className="border-slate-800 bg-slate-900/40 backdrop-blur-md shadow-2xl ring-1 ring-emerald-500/20">
                            <CardHeader className="border-b border-slate-800/50 pb-6 bg-slate-950/30">
                                <CardTitle className="text-xl font-bold text-white flex items-center">
                                    <div className="p-2 bg-emerald-500/10 rounded-lg mr-3">
                                        <Calendar className="h-5 w-5 text-emerald-400" />
                                    </div>
                                    Book an Appointment
                                </CardTitle>
                                <CardDescription className="ml-12 text-slate-400">
                                    Select a time slot and provide details for your consultation
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6 pt-6">
                                {totalSlots > 0 ? (
                                    <>
                                        {/* Slot selection step */}
                                        {!selectedSlot && (
                                            <SlotPicker
                                                days={availableDays}
                                                onSelectSlot={handleSlotSelect}
                                            />
                                        )}

                                        {/* Appointment form step */}
                                        {selectedSlot && (
                                            <AppointmentForm
                                                doctorId={doctor.id}
                                                slot={selectedSlot}
                                                onBack={() => setSelectedSlot(null)}
                                                onComplete={handleBookingComplete}
                                            />
                                        )}
                                    </>
                                ) : (
                                    <div className="text-center py-12">
                                        <div className="h-16 w-16 rounded-full bg-slate-800/50 flex items-center justify-center mb-4 mx-auto border border-slate-700">
                                            <Calendar className="h-8 w-8 text-slate-500" />
                                        </div>
                                        <h3 className="text-xl font-medium text-white mb-2">
                                            No available slots
                                        </h3>
                                        <p className="text-slate-400 max-w-sm mx-auto">
                                            This doctor doesn&apos;t have any available appointment
                                            slots for the next 4 days. Please check back later.
                                        </p>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </div>
                )}
            </div>
        </div>
    );
}