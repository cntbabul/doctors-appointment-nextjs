"use client";

import { useState, useEffect } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { format } from "date-fns";
import { Loader2, Clock, ArrowLeft, Calendar, CreditCard } from "lucide-react";
import { bookAppointment } from "@/actions/appointments";
import { toast } from "sonner";
import useFetch from "@/hooks/use-fetch";

import type { Slot } from "@/lib/types";

interface AppointmentFormProps {
    doctorId: string;
    slot: Slot;
    onBack: () => void;
    onComplete: () => void;
}

export function AppointmentForm({ doctorId, slot, onBack, onComplete }: AppointmentFormProps) {
    const [description, setDescription] = useState("");

    // Use the useFetch hook to handle loading, data, and error states
    const { loading, data, fn: submitBooking } = useFetch(bookAppointment);

    // Handle form submission
    const handleSubmit = async (e: any) => {
        e.preventDefault();

        // Create form data
        const formData = new FormData();
        formData.append("doctorId", doctorId);
        formData.append("startTime", slot.startTime);
        formData.append("endTime", slot.endTime);
        formData.append("description", description);

        // Submit booking using the function from useFetch
        await submitBooking(formData);
    };

    // Handle response after booking attempt
    useEffect(() => {
        if (data) {
            if (data.success) {
                toast.success("Appointment booked successfully!");
                onComplete();
            }
        }
    }, [data]);

    return (
        <form onSubmit={handleSubmit} className="space-y-6 animate-fade-in">
            <div className="bg-slate-950/50 p-6 rounded-xl border border-slate-800 space-y-4">
                <div className="flex items-center">
                    <div className="p-2 bg-emerald-500/10 rounded-lg mr-3">
                        <Calendar className="h-5 w-5 text-emerald-400" />
                    </div>
                    <div>
                        <p className="text-xs text-slate-500 uppercase tracking-wider font-medium">Date</p>
                        <span className="text-white font-medium">
                            {format(new Date(slot.startTime), "EEEE, MMMM d, yyyy")}
                        </span>
                    </div>
                </div>

                <div className="h-px bg-slate-800/50 w-full" />

                <div className="flex items-center">
                    <div className="p-2 bg-emerald-500/10 rounded-lg mr-3">
                        <Clock className="h-5 w-5 text-emerald-400" />
                    </div>
                    <div>
                        <p className="text-xs text-slate-500 uppercase tracking-wider font-medium">Time</p>
                        <span className="text-white font-medium">{slot.formatted}</span>
                    </div>
                </div>

                <div className="h-px bg-slate-800/50 w-full" />

                <div className="flex items-center">
                    <div className="p-2 bg-emerald-500/10 rounded-lg mr-3">
                        <CreditCard className="h-5 w-5 text-emerald-400" />
                    </div>
                    <div>
                        <p className="text-xs text-slate-500 uppercase tracking-wider font-medium">Cost</p>
                        <span className="text-slate-200 font-medium">2 credits</span>
                    </div>
                </div>
            </div>

            <div className="space-y-3">
                <Label htmlFor="description" className="text-slate-300 ml-1">
                    Describe your medical concern (optional)
                </Label>
                <Textarea
                    id="description"
                    placeholder="Please provide any details about your medical concern or what you'd like to discuss in the appointment..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="bg-slate-950/30 border-slate-800 focus:border-emerald-500/50 min-h-32 resize-none text-slate-200 placeholder:text-slate-600 rounded-xl"
                />
                <p className="text-xs text-slate-500 ml-1">
                    * This information will be securely shared with the doctor.
                </p>
            </div>

            <div className="flex justify-between pt-4">
                <Button
                    type="button"
                    variant="ghost"
                    onClick={onBack}
                    disabled={loading}
                    className="text-slate-400 hover:text-white hover:bg-slate-800"
                >
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back
                </Button>
                <Button
                    type="submit"
                    disabled={loading}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white min-w-40 shadow-lg shadow-emerald-900/20"
                >
                    {loading ? (
                        <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Booking...
                        </>
                    ) : (
                        "Confirm Booking"
                    )}
                </Button>
            </div>
        </form>
    );
}