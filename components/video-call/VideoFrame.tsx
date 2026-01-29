import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface VideoFrameProps {
    id: string;
    label: string;
    icon?: LucideIcon;
    fallbackText?: string;
    isLocal?: boolean;
    className?: string;
}

export function VideoFrame({
    id,
    label,
    icon: Icon,
    fallbackText = "Waiting for video...",
    isLocal = false,
    className
}: VideoFrameProps) {
    return (
        <div className={cn(
            "relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/50 backdrop-blur-sm shadow-2xl transition-all duration-300 group",
            isLocal ? "ring-1 ring-emerald-500/20" : "ring-1 ring-slate-700/50",
            className
        )}>
            {/* Label Badge */}
            <div className="absolute top-4 left-4 z-10">
                <div className={cn(
                    "px-3 py-1.5 rounded-full text-xs font-medium backdrop-blur-md flex items-center gap-2",
                    isLocal
                        ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                        : "bg-slate-800/60 text-slate-300 border border-slate-700/50"
                )}>
                    <span className={cn("w-1.5 h-1.5 rounded-full animate-pulse", isLocal ? "bg-emerald-500" : "bg-blue-500")} />
                    {label}
                </div>
            </div>

            {/* Video Container */}
            <div id={id} className="w-full h-full min-h-75 md:min-h-100 bg-slate-950/50 relative">
                {/* Fallback/Placeholder state - rendered behind the video or when empty */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-500 z-0">
                    {Icon && (
                        <div className="mb-4 p-6 rounded-full bg-slate-800/30 border border-slate-700/30 group-hover:scale-110 transition-transform duration-500">
                            <Icon className="w-12 h-12 opacity-50" />
                        </div>
                    )}
                    <p className="text-sm font-medium opacity-60">{fallbackText}</p>
                </div>
            </div>

            {/* Glossy overlay effect */}
            <div className="absolute inset-0 bg-linear-to-t from-slate-950/40 to-transparent pointer-events-none" />
        </div>
    );
}
