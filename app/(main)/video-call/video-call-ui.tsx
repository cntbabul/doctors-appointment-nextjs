'use client';

import Script from "next/script";
import { toast } from "sonner";
import { User } from "lucide-react";
import { useVonageSession } from "@/hooks/useVonageSession";
import { VideoFrame } from "@/components/video-call/VideoFrame";
import { ControlBar } from "@/components/video-call/ControlBar";
import { CallHeader } from "@/components/video-call/CallHeader";
import { LoadingView } from "@/components/video-call/LoadingView";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

const VideoCall = ({ sessionId, token }: { sessionId: string, token: string }) => {
    const router = useRouter();

    // Check params immediately
    if (!sessionId || !token) {
        router.push("/appointments");
        return null;
    }

    const {
        isLoading,
        isConnected,
        scriptLoaded,
        isVideoEnabled,
        isAudioEnabled,
        handleScriptLoad,
        toggleVideo,
        toggleAudio,
        endCall
    } = useVonageSession({ sessionId, token });

    return (
        <div className="min-h-screen bg-slate-950 relative overflow-hidden flex flex-col">
            {/* Background Grid Effect */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-size-[14px_24px] pointer-events-none z-0" />

            {/* Decorative Blobs */}
            <div className="absolute -top-40 -right-40 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-blob pointer-events-none" />
            <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-blob animation-delay-2000 pointer-events-none" />

            <Script
                src="https://unpkg.com/@vonage/client-sdk-video@latest/dist/js/opentok.js"
                onLoad={handleScriptLoad}
                onError={() => toast.error("Failed to load video call script")}
            />

            <div className="container mx-auto px-4 py-8 relative z-10 flex-1 flex flex-col max-w-6xl">
                <CallHeader isConnected={isConnected} />

                <main className="flex-1 flex flex-col justify-center">
                    {isLoading && !isConnected ? (
                        <LoadingView message={scriptLoaded ? "Connecting to secure room..." : "Loading resources..."} />
                    ) : (
                        <div className="space-y-8 animate-fade-in-up">
                            {/* Video Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 h-full">
                                {/* Local Video (Me) */}
                                <VideoFrame
                                    id="publisher"
                                    label="You"
                                    icon={User}
                                    isLocal={true}
                                    fallbackText="Initializing camera..."
                                />

                                {/* Remote Video (Others) */}
                                <VideoFrame
                                    id="subscriber"
                                    label="Doctor"
                                    icon={User}
                                    isLocal={false}
                                    fallbackText={isConnected ? "Waiting for doctor to join..." : "Connecting..."}
                                />
                            </div>

                            {/* Controls */}
                            <div className="flex justify-center pt-4">
                                <ControlBar
                                    isVideoEnabled={isVideoEnabled}
                                    isAudioEnabled={isAudioEnabled}
                                    onToggleVideo={toggleVideo}
                                    onToggleAudio={toggleAudio}
                                    onEndCall={endCall}
                                    disabled={!isConnected}
                                />
                            </div>

                            <p className="text-center text-slate-500 text-sm animate-fade-in delay-500">
                                End-to-end encrypted • HIPPA Compliant
                            </p>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
}

export default VideoCall;