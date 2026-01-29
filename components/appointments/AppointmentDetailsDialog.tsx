import { Badge } from "@/components/ui/badge";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, Loader2, Video, X } from "lucide-react";
import { format } from "date-fns";

interface AppointmentDetailsDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    appointment: any;
    userRole: string;
    action: string | null;
    tokenLoading: boolean;
    cancelLoading: boolean;
    handleJoinVideoCall: () => void;
    handleCancelAppointment: () => void;
    isAppointmentActive: () => boolean;
}

export function AppointmentDetailsDialog({
    open,
    onOpenChange,
    appointment,
    userRole,
    action,
    tokenLoading,
    cancelLoading,
    handleJoinVideoCall,
    handleCancelAppointment,
    isAppointmentActive
}: AppointmentDetailsDialogProps) {

    // Helper to format date/time
    const formatDateTime = (dateString: string | Date) => {
        try {
            return format(new Date(dateString), "MMM d, YYY 'at' h:mm a");
        } catch {
            return "Invalid date";
        }
    };

    const formatTime = (dateString: string | Date) => {
        try {
            return format(new Date(dateString), "h:mm a");
        } catch {
            return "Invalid time";
        }
    };

    const otherParty = userRole === "DOCTOR" ? appointment.patient : appointment.doctor;
    const otherPartyLabel = userRole === "DOCTOR" ? "PATIENT" : "DOCTOR";

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-2xl bg-slate-900/95 border-slate-800 backdrop-blur-md text-slate-100 shadow-2xl max-h-[85vh] overflow-y-auto">
                <DialogHeader className="border-b border-slate-800 pb-4">
                    <DialogTitle className="text-2xl font-bold bg-linear-to-r from-white to-slate-400 bg-clip-text text-transparent">
                        Appointment Details
                    </DialogTitle>
                    <DialogDescription className="text-slate-400">
                        {appointment.status === "SCHEDULED" ? "Manage your upcoming consultation" : "Review appointment history"}
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-6 py-6">
                    {/* Info Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Party Info */}
                        <div className="space-y-2 p-4 rounded-xl bg-slate-950/50 border border-slate-800">
                            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                                {otherPartyLabel}
                            </h4>
                            <div className="flex items-center gap-3">
                                <div className="h-10 w-10 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400 font-bold border border-emerald-500/20">
                                    {otherParty?.name?.charAt(0) || "?"}
                                </div>
                                <div>
                                    <p className="font-medium text-white">
                                        {userRole === "DOCTOR" ? otherParty?.name : `Dr. ${otherParty?.name}`}
                                    </p>
                                    <p className="text-sm text-slate-400">{otherParty?.email}</p>
                                </div>
                            </div>
                        </div>

                        {/* Time Info */}
                        <div className="space-y-2 p-4 rounded-xl bg-slate-900/50 border border-slate-800">
                            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                                Date & Time
                            </h4>
                            <div className="space-y-1">
                                <div className="flex items-center text-sm text-slate-300">
                                    <Calendar className="h-4 w-4 text-emerald-500 mr-2" />
                                    {formatDateTime(appointment.startTime)}
                                </div>
                                <div className="flex items-center text-sm text-slate-300">
                                    <Clock className="h-4 w-4 text-emerald-500 mr-2" />
                                    {formatTime(appointment.startTime)} - {formatTime(appointment.endTime)}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Status Badge */}
                    <div className="flex items-center justify-between p-4 rounded-lg bg-slate-800/20 border border-slate-800">
                        <span className="text-sm font-medium text-slate-400">Current Status</span>
                        <Badge
                            variant="outline"
                            className={
                                appointment.status === "COMPLETED" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" :
                                    appointment.status === "CANCELLED" ? "bg-red-500/10 text-red-400 border-red-500/20" :
                                        "bg-amber-500/10 text-amber-400 border-amber-500/20"
                            }
                        >
                            {appointment.status}
                        </Badge>
                    </div>

                    {/* Video Call CTA */}
                    {appointment.status === "SCHEDULED" && (
                        <div className="p-1 rounded-2xl bg-linear-to-r from-emerald-500/20 via-blue-500/20 to-purple-500/20">
                            <div className="bg-slate-950/90 rounded-xl p-6 text-center space-y-4">
                                <h4 className="font-semibold text-white">Video Consultation</h4>
                                <Button
                                    className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-medium h-12 shadow-lg shadow-emerald-500/20 transition-all hover:scale-[1.02]"
                                    disabled={!isAppointmentActive() || action === "video" || tokenLoading}
                                    onClick={handleJoinVideoCall}
                                >
                                    {tokenLoading ? (
                                        <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Connecting...</>
                                    ) : (
                                        <><Video className="mr-2 h-5 w-5" /> Join Secure Room</>
                                    )}
                                </Button>
                                {!isAppointmentActive() && (
                                    <p className="text-xs text-slate-500">
                                        Room opens 30 minutes before scheduled time
                                    </p>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Description Section */}
                    {appointment.patientDescription && (
                        <div className="space-y-2">
                            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                                Reason for Visit
                            </h4>
                            <div className="p-4 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 text-sm leading-relaxed">
                                {appointment.patientDescription}
                            </div>
                        </div>
                    )}
                </div>

                <DialogFooter className="border-t border-slate-800 pt-4 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between sm:gap-0">
                    {appointment.status === "SCHEDULED" && (
                        <Button
                            variant="ghost"
                            onClick={handleCancelAppointment}
                            disabled={cancelLoading}
                            className="text-red-400 hover:text-red-300 hover:bg-red-950/30"
                        >
                            {cancelLoading ? "Cancelling..." : "Cancel Appointment"}
                        </Button>
                    )}
                    <Button variant="secondary" onClick={() => onOpenChange(false)} className="bg-slate-800 text-slate-200 hover:bg-slate-700">
                        Dismiss
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
