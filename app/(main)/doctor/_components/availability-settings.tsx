'use client'
import useFetch from "@/hooks/use-fetch";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { setAvailabilitySlots } from "@/actions/doctor";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCircle, Clock, Loader2 } from "lucide-react";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";



const AvailabilitySettings = ({ slots }: { slots: any }) => {
    const [showForm, setShowForm] = useState(false);
    const { loading, fn: submitSlots, data } = useFetch(setAvailabilitySlots)
    const { register, handleSubmit, formState: { errors } } = useForm({
        defaultValues: {
            startTime: "",
            endTime: "",

        }
    });
    function createLocalDateFromTime(timeStr: string) {
        const [hours, minutes] = timeStr.split(":").map(Number);
        const now = new Date();
        const date = new Date(
            now.getFullYear(),
            now.getMonth(),
            now.getDate(),
            hours,
            minutes
        );
        return date;
    }
    // Handle slot submission
    const onSubmit = async (data: { startTime: string; endTime: string }) => {
        if (loading) return;

        const formData = new FormData();

        const today = new Date().toISOString().split("T")[0];


        // Create date objects
        const startDate = createLocalDateFromTime(data.startTime);
        const endDate = createLocalDateFromTime(data.endTime);

        if (startDate >= endDate) {
            toast.error("End time must be after start time");
            return;
        }

        // Add to form data
        formData.append("startTime", startDate.toISOString());
        formData.append("endTime", endDate.toISOString());

        await submitSlots(formData);
    };
    useEffect(() => {
        if (data && data?.success) {
            setShowForm(false);
            toast.success("Availability slots updated successfully");
        }
    }, [data]);
    const formatTimeString = (dateString: string) => {
        try {
            return format(new Date(dateString), "h:mm a");
        } catch (e) {
            return "Invalid time";
        }
    };

    return (
        <Card className="border-slate-800 bg-slate-900/40 backdrop-blur-md shadow-xl">
            <CardHeader className="border-b border-slate-800/50 pb-4">
                <CardTitle className="text-xl font-bold text-white flex items-center">
                    <div className="p-2 bg-emerald-500/10 rounded-lg mr-3">
                        <Clock className="h-5 w-5 text-emerald-400" />
                    </div>
                    Availability Settings
                </CardTitle>
                <CardDescription className="ml-12 text-slate-400">
                    Define when patients can book appointments with you
                </CardDescription>

            </CardHeader>
            <CardContent className="pt-6 space-y-6">
                {!showForm ? (
                    <>
                        <div className="space-y-4">
                            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-4">
                                Active Time Slots
                            </h3>
                            {slots.length === 0 ? (
                                <div className="p-6 rounded-xl bg-slate-950/50 border border-slate-800 text-center">
                                    <p className="text-slate-400">No availability set. Add slots to start accepting bookings.</p>
                                </div>
                            ) : (<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {slots.map((slot: any) => (
                                    <div
                                        key={slot.id}
                                        className="flex items-center justify-between p-4 rounded-xl bg-slate-950/50 border border-slate-800 hover:border-emerald-500/30 transition-all group"
                                    >
                                        <div className="flex items-center">
                                            <div className="bg-emerald-500/10 p-2 rounded-full mr-3 group-hover:bg-emerald-500/20 transition-colors">
                                                <Clock className="h-4 w-4 text-emerald-400" />
                                            </div>
                                            <div>
                                                <p className="text-white font-medium">
                                                    {formatTimeString(slot.startTime)} - {formatTimeString(slot.endTime)}
                                                </p>
                                                <p className="text-xs text-slate-500">
                                                    {slot.appointment ? (
                                                        <span className="text-yellow-500">Booked</span>
                                                    ) : (
                                                        <span className="text-emerald-500">Available</span>
                                                    )}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>)}
                        </div>
                        <Button
                            onClick={() => setShowForm(true)}
                            className="w-full bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-500/20 h-12 text-base"
                        >
                            Add New Availability Slot
                        </Button>
                    </>
                ) : (
                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        className="space-y-6 p-6 rounded-xl bg-slate-950/50 border border-slate-800"
                    >
                        <div className="flex items-center justify-between mb-2">
                            <h3 className="text-lg font-medium text-white">
                                Set Daily Availability
                            </h3>
                            <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                onClick={() => setShowForm(false)}
                                className="text-slate-400 hover:text-white"
                            >
                                Cancel
                            </Button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label htmlFor="startTime" className="text-slate-300">Start Time</Label>
                                <Input
                                    id="startTime"
                                    type="time"
                                    {...register("startTime", {
                                        required: "start time is required",
                                    })}
                                    className="bg-slate-900 border-slate-700 text-white h-12 focus:ring-emerald-500 focus:border-emerald-500"
                                />
                                {errors.startTime && (
                                    <p className="text-sm font-medium text-red-500">
                                        {errors.startTime.message}
                                    </p>
                                )}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="endTime" className="text-slate-300">End Time</Label>
                                <Input
                                    id="endTime"
                                    type="time"
                                    {...register("endTime", {
                                        required: "end time is required",
                                    })}
                                    className="bg-slate-900 border-slate-700 text-white h-12 focus:ring-emerald-500 focus:border-emerald-500"
                                />
                                {errors.endTime && (
                                    <p className="text-sm font-medium text-red-500">
                                        {errors.endTime.message}
                                    </p>
                                )}
                            </div>
                        </div>
                        <div className="flex justify-end pt-2">
                            <Button
                                type="submit"
                                disabled={loading}
                                className="bg-emerald-600 hover:bg-emerald-500 text-white min-w-35"
                            >
                                {loading ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                        Saving...
                                    </>
                                ) : ("Save Availability")}
                            </Button>
                        </div>
                    </form>
                )}

                <div className="mt-8 p-4 rounded-lg bg-blue-500/5 border border-blue-500/10">
                    <h4 className="font-medium text-blue-400 mb-2 flex items-center text-sm">
                        <AlertCircle className="h-4 w-4 mr-2" />
                        How Availability Works
                    </h4>
                    <p className="text-slate-400 text-sm leading-relaxed">
                        Setting your daily availability allows patients to book appointments
                        during those hours. This schedule repeats for all days. You
                        can update your availability at any time, but existing booked
                        appointments will remain unchanged.
                    </p>
                </div>

            </CardContent>

        </Card>
    )
}

export default AvailabilitySettings