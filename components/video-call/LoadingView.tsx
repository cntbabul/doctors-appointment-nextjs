import { Loader2 } from "lucide-react";

export function LoadingView({ message = "Preparing your session..." }: { message?: string }) {
    return (
        <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-6 animate-fade-in">
            <div className="relative">
                <div className="absolute inset-0 bg-emerald-500/20 rounded-full blur-xl animate-pulse" />
                <div className="relative h-20 w-20 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center shadow-2xl">
                    <Loader2 className="h-10 w-10 text-emerald-500 animate-spin" />
                </div>
            </div>
            <div className="text-center space-y-2">
                <h3 className="text-xl font-semibold text-white">{message}</h3>
                <p className="text-slate-400 text-sm">Please allow camera and microphone access</p>
            </div>
        </div>
    );
}
