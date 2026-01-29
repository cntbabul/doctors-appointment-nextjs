import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Loader2, Wifi } from "lucide-react";

interface CallHeaderProps {
    isConnected: boolean;
    duration?: string; // Future implementation
}

export function CallHeader({ isConnected }: CallHeaderProps) {
    return (
        <div className="text-center space-y-4 mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/50 border border-slate-800 backdrop-blur-sm text-sm text-slate-400">
                <div className={cn(
                    "w-2 h-2 rounded-full",
                    isConnected ? "bg-emerald-500 animate-pulse" : "bg-yellow-500 animate-pulse"
                )} />
                {isConnected ? "Secure Connection Established" : "Connecting..."}
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
                Video Consultation
            </h1>
        </div>
    );
}
