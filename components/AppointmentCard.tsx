"use client";
import { Appointment, User } from '@/lib/generated/prisma'
import { useState, useEffect } from "react";
import { format } from "date-fns";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
    Calendar,
    Clock,
    User as UserIcon,
    Stethoscope,
    Video,
    MoreVertical
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { AppointmentDetailsDialog } from "@/components/appointments/AppointmentDetailsDialog";

import {
    cancelAppointment,
    addAppointmentNotes,
    markAppointmentCompleted,
} from "@/actions/doctor";
import { generateVideoToken } from "@/actions/appointments";
import useFetch from "@/hooks/use-fetch";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

interface AppointmentCardProps {
    appointment: Appointment & {
        patient?: User | null;
        doctor?: User | null;
    };
    userRole: string;
    refetchAppointments?: () => void;
}

export function AppointmentCard({ appointment, userRole, refetchAppointments }: AppointmentCardProps) {
    const [open, setOpen] = useState(false);
    const [action, setAction] = useState<'cancel' | 'notes' | 'video' | null>(null);
    const router = useRouter();

    // Hook integration
    const { loading: cancelLoading, fn: submitCancel, data: cancelData } = useFetch(cancelAppointment);
    const { loading: tokenLoading, fn: submitTokenRequest, data: tokenData, error: tokenError } = useFetch(generateVideoToken);

    // Time helpers
    const formatDateTime = (dateString: string | Date) => {
        try { return format(new Date(dateString), "MMM d, yyyy"); } catch { return "Invalid date"; }
    }
    const formatTime = (dateString: string | Date) => {
        try { return format(new Date(dateString), "h:mm a"); } catch { return "Invalid time"; }
    }

    const isAppointmentActive = () => {
        const now = new Date();
        const start = new Date(appointment.startTime);
        const end = new Date(appointment.endTime);
        const timeDiff = start.getTime() - now.getTime();
        return (timeDiff <= 30 * 60 * 1000 && now < start) || (now >= start && now <= end);
    }

    // Actions
    const handleCancelAppointment = async () => {
        if (cancelLoading) return;
        if (window.confirm("Are you sure? This action cannot be undone.")) {
            const formData = new FormData()
            formData.append("appointmentId", appointment.id);
            await submitCancel(formData);
        }
    }

    const handleJoinVideoCall = async () => {
        if (tokenLoading) return;
        const formData = new FormData();
        formData.append("appointmentId", appointment.id);
        await submitTokenRequest(formData);
    }

    // Effects
    useEffect(() => {
        if (cancelData?.success) {
            toast.success("Appointment cancelled");
            setOpen(false);
            if (refetchAppointments) refetchAppointments(); else router.refresh();
        }
    }, [cancelData, refetchAppointments, router]);

    useEffect(() => {
        if (tokenData?.success) {
            router.push(`/video-call?sessionId=${tokenData.videoSessionId}&token=${tokenData.token}&appointmentId=${appointment.id}`);
        }
    }, [tokenData, appointment.id, router]);


    const otherParty = userRole === "DOCTOR" ? appointment.patient! : appointment.doctor!;
    const statusColor = {
        SCHEDULED: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
        COMPLETED: "bg-blue-500/10 text-blue-400 border-blue-500/20",
        CANCELLED: "bg-red-500/10 text-red-400 border-red-500/20",
    }[appointment.status] || "bg-slate-500/10 text-slate-400 border-slate-500/20";

    return (
        <Card className="group relative overflow-hidden border-slate-800 bg-slate-900/40 backdrop-blur-md transition-all hover:bg-slate-900/60 hover:border-emerald-500/30 hover:shadow-lg hover:shadow-emerald-900/10">
            {/* Status Strip */}
            <div className={cn("absolute left-0 top-0 bottom-0 w-1",
                appointment.status === "SCHEDULED" ? "bg-emerald-500" :
                    appointment.status === "CANCELLED" ? "bg-red-500" : "bg-blue-500"
            )} />

            <CardContent className="p-6 pl-8">
                <div className="flex flex-col md:flex-row justify-between gap-6 md:items-center">

                    {/* Main Info */}
                    <div className="flex items-start gap-4">
                        <div className="relative">
                            <div className="h-14 w-14 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                {userRole === "DOCTOR" ? <UserIcon className="h-6 w-6 text-emerald-400" /> : <Stethoscope className="h-6 w-6 text-emerald-400" />}
                            </div>
                            {isAppointmentActive() && appointment.status === "SCHEDULED" && (
                                <span className="absolute -top-1 -right-1 flex h-4 w-4">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500 border-2 border-slate-900"></span>
                                </span>
                            )}
                        </div>

                        <div className="space-y-1">
                            <h3 className="font-semibold text-lg text-white group-hover:text-emerald-300 transition-colors">
                                {userRole === "DOCTOR" ? otherParty?.name : `Dr. ${otherParty?.name}`}
                            </h3>
                            <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-400">
                                <div className="flex items-center gap-1.5">
                                    <Calendar className="h-3.5 w-3.5" />
                                    {formatDateTime(appointment.startTime)}
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <Clock className="h-3.5 w-3.5" />
                                    {formatTime(appointment.startTime)}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Actions & Status */}
                    <div className="flex flex-row md:flex-col lg:flex-row items-center gap-4 ml-14 md:ml-0">
                        <Badge variant="outline" className={cn("px-3 py-1 uppercase text-xs tracking-wider", statusColor)}>
                            {appointment.status}
                        </Badge>

                        <div className="flex items-center gap-2">
                            {appointment.status === "SCHEDULED" && isAppointmentActive() && (
                                <Button
                                    size="sm"
                                    className="bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-500/20"
                                    onClick={handleJoinVideoCall}
                                    disabled={tokenLoading}
                                >
                                    <Video className="h-4 w-4 mr-2" />
                                    Join
                                </Button>
                            )}
                            <Button
                                size="sm"
                                variant="outline"
                                className="border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800"
                                onClick={() => setOpen(true)}
                            >
                                Details
                            </Button>
                        </div>
                    </div>
                </div>
            </CardContent>

            {/* Dialog Component */}
            <AppointmentDetailsDialog
                open={open}
                onOpenChange={setOpen}
                appointment={appointment}
                userRole={userRole}
                action={action}
                tokenLoading={tokenLoading}
                cancelLoading={cancelLoading}
                handleJoinVideoCall={handleJoinVideoCall}
                handleCancelAppointment={handleCancelAppointment}
                isAppointmentActive={isAppointmentActive}
            />
        </Card>
    );
}

// Re-export for easier imports if needed elsewhere
export default AppointmentCard;
