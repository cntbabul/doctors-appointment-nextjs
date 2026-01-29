import { Button } from "@/components/ui/button";
import { Mic, MicOff, PhoneOff, Video, VideoOff } from "lucide-react";
import { cn } from "@/lib/utils";

interface ControlBarProps {
    isVideoEnabled: boolean;
    isAudioEnabled: boolean;
    onToggleVideo: () => void;
    onToggleAudio: () => void;
    onEndCall: () => void;
    disabled?: boolean;
}

export function ControlBar({
    isVideoEnabled,
    isAudioEnabled,
    onToggleVideo,
    onToggleAudio,
    onEndCall,
    disabled = false
}: ControlBarProps) {
    return (
        <div className="flex items-center justify-center gap-6 p-4 rounded-full bg-slate-900/80 backdrop-blur-md border border-slate-800 shadow-2xl animate-fade-in-up delay-100">
            <ControlButton
                onClick={onToggleVideo}
                active={isVideoEnabled}
                icon={isVideoEnabled ? Video : VideoOff}
                color="blue"
                disabled={disabled}
            />

            <Button
                size="lg"
                onClick={onEndCall}
                disabled={disabled}
                className="h-16 w-16 rounded-full bg-red-500 hover:bg-red-600 border-4 border-slate-950 shadow-lg shadow-red-500/20 hover:scale-110 transition-all duration-300 group"
            >
                <PhoneOff className="h-8 w-8 text-white group-hover:rotate-12 transition-transform" />
            </Button>

            <ControlButton
                onClick={onToggleAudio}
                active={isAudioEnabled}
                icon={isAudioEnabled ? Mic : MicOff}
                color="blue"
                disabled={disabled}
            />
        </div>
    );
}

function ControlButton({
    onClick,
    active,
    icon: Icon,
    disabled,
    color = "slate"
}: {
    onClick: () => void;
    active: boolean;
    icon: any;
    disabled?: boolean;
    color?: string;
}) {
    return (
        <Button
            variant="outline"
            size="lg"
            onClick={onClick}
            disabled={disabled}
            className={cn(
                "h-14 w-14 rounded-full border-2 transition-all duration-300 hover:scale-105",
                active
                    ? "bg-slate-800/50 border-slate-700 text-white hover:bg-slate-700"
                    : "bg-red-500/10 border-red-500/50 text-red-400 hover:bg-red-500/20"
            )}
        >
            <Icon className="h-6 w-6" />
        </Button>
    );
}
