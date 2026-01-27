import { Appointment } from '@/lib/generated/prisma'
"use client";

import { useState, useEffect } from "react";
import { format } from "date-fns";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
    Calendar,
    Clock,
    User,
    Video,
    Stethoscope,
    X,
    Edit,
    Loader2,
    CheckCircle,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import {
    cancelAppointment,
    addAppointmentNotes,
    markAppointmentCompleted,
} from "@/actions/doctor";
import { generateVideoToken } from "@/actions/appointments";
import useFetch from "@/hooks/use-fetch";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

interface AppointmentCardProps {
    appointment: Appointment;
    userRole: string;
    refetchAppointments: () => void;
}

export function AppintmentCard({ appointment, userRole, refetchAppointments }: AppointmentCardProps) {
    const [open, setOpen] = useState(false);
    const [action, setAction] = useState<'cancel' | 'notes' | 'video' | null>(null);
    const [notes, setNotes] = useState(appointment.notes || "");
    const router = useRouter();

    //usefetch hooks for server actions
    const { loading: cancelLoading, fn: submitCancel, data: cancelData } = useFetch(cancelAppointment);
    const { loading: notesLoading, fn: submitNotes, data: notesData } = useFetch(addAppointmentNotes);
    const { loading: tokenLoading, fn: submitTokenRequest, data: tokenData, error: tokenError } = useFetch(generateVideoToken);
    const { loading: completeLoading, fn: submitMarkCompleted, data: completeData, } = useFetch(markAppointmentCompleted);

    //format date and time
    const formatDateTime = (dateString: string | Date) => {
        try {
            return format(new Date(dateString), "MMM d, YYY 'at' h:mm a")
        } catch (error) {
            return "Invalid date";
        }
    }
    const formatTime = (dateString: string | Date) => {
        try {
            return format(new Date(dateString), "h:mm a");
        } catch (error) {
            return "Invalid time";
        }
    }

    //check if appointment can be marked as completed
    const canMarkCompleted = () => {
        if (userRole !== "DOCTOR" || appointment.status !== "SCHEDULED") {
            return false;
        }
        const now = new Date();
        const appointmentEndTime = new Date(appointment.endTime);
        return now >= appointmentEndTime
    }

    //handle cancel appointment
    const handleCancelAppointment = async () => {
        if (cancelLoading) return;
        if (window.confirm("Are you sure you want to cancel this appointment? This can not be undone.")) {
            const formData = new FormData()
            formData.append("appointmentId", appointment.id);
            await submitCancel(formData);
        }
    }
    //handle mark as completed
    const handleMarkAsCompleted = async () => {
        if (completeLoading) return;

        //check if appointment end time is passed
        const now = new Date();
        const appointmentEndTime = new Date(appointment.endTime);
        if (now < appointmentEndTime) {
            alert(
                "Cannot mark appointment as completed before the Scheduled end tiem."
            )
            return;
        }
        if (window.confirm("Are you sure you want to mark this appointment as completed?")) {
            const formData = new FormData();
            formData.append("appointmentId", appointment.id);
            await submitMarkCompleted(formData);
        }
    }
    //handle add notes
    const handleAddNotes = async () => {
        if (notesLoading || userRole !== "DOCTOR") return;

        const formData = new FormData();
        formData.append("appointmentId", appointment.id);
        formData.append("notes", notes);
        await submitNotes(formData);
    }

    //handle join video call
    const handleJoinVideoCall = async () => {
        if (tokenLoading) return;
        const formData = new FormData();
        formData.append("appointmentId", appointment.id);
        await submitTokenRequest(formData);
    }
    //handle successfull operation
    useEffect(() => {
        if (cancelData?.success) {
            toast.success("Appointment cancelled successfully");
            setOpen(false);
            if (refetchAppointments) {
                refetchAppointments();
            } else {

                router.refresh();
            }
        }
    }, [cancelData, refetchAppointments, router])

    //mark as completed
    useEffect(() => {
        if (completeData?.success) {
            toast.success("Appointment marked as completed");
            setOpen(false);
            if (refetchAppointments) {
                refetchAppointments();
            } else {
                router.refresh();
            }
        }
    }, [completeData, refetchAppointments, router]);

    //add notes
    useEffect(() => {
        if (notesData?.success) {
            toast.success("Notes saved successfully");
            setAction(null);
            if (refetchAppointments) {
                refetchAppointments();
            } else {
                router.refresh();
            }
        }
    }, [notesData, refetchAppointments, router]);

    useEffect(() => {
        if (tokenData?.success) {
            // Redirect to video call page with token and session ID
            router.push(
                `/video-call?sessionId=${tokenData.videoSessionId}&token=${tokenData.token}&appointmentId=${appointment.id}`
            );
        }
        if (tokenError) {
            setAction(null);
        }
    }, [tokenData, tokenError, appointment.id, router]);
    // Determine if appointment is active (within 30 minutes of start time)
    const isAppointmentActive = () => {
        const now = new Date();
        const appointmentStartTime = new Date(appointment.startTime);
        const appointmentEndTime = new Date(appointment.endTime);
        //can join 30 minutes before start time and 30 minutes after end time
        const timeDiff = appointmentStartTime.getTime() - now.getTime();
        return (
            (timeDiff <= 30 * 60 * 1000 && now < appointmentStartTime) ||
            (now >= appointmentStartTime && now <= appointmentEndTime)
        )
    }








    return (
        <div>AppintmentCard</div>
    )
}
