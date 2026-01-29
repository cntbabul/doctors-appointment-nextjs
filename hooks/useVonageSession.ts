import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

declare global { // Ensure TypeScript knows about OT
    interface Window {
        OT: any;
    }
}

interface UseVonageSessionProps {
    sessionId: string;
    token: string;
}

export const useVonageSession = ({ sessionId, token }: UseVonageSessionProps) => {
    const [isLoading, setIsLoading] = useState(true);
    const [isConnected, setIsConnected] = useState(false);
    const [scriptLoaded, setScriptLoaded] = useState(false);
    const [isVideoEnabled, setIsVideoEnabled] = useState(true);
    const [isAudioEnabled, setIsAudioEnabled] = useState(true);

    const sessionRef = useRef<any>(null);
    const publisherRef = useRef<any>(null);
    const router = useRouter();

    const appId = process.env.NEXT_PUBLIC_VONAGE_APPLICATION_ID;

    const handleScriptLoad = () => {
        setScriptLoaded(true);
        if (!window.OT) {
            toast.error("Failed to load Vonage Video API");
            setIsLoading(false);
            return;
        }
    };

    const initializeSession = () => {
        if (!scriptLoaded) return; // Wait for script
        if (!appId || !sessionId || !token) {
            toast.error("Missing required video call parameters");
            router.push("/appointments");
            return;
        }

        try {
            sessionRef.current = window.OT.initSession(appId, sessionId);

            sessionRef.current.on("streamCreated", (event: any) => {
                sessionRef.current.subscribe(
                    event.stream,
                    "subscriber",
                    {
                        insertMode: "append",
                        width: "100%",
                        height: "100%",
                    },
                    (error: any) => {
                        if (error) toast.error("Error connecting to other participant's stream");
                    }
                );
            });

            sessionRef.current.on("sessionConnected", () => {
                setIsConnected(true);
                setIsLoading(false);

                publisherRef.current = window.OT.initPublisher(
                    "publisher",
                    {
                        insertMode: "replace",
                        width: "100%",
                        height: "100%",
                        publishAudio: isAudioEnabled,
                        publishVideo: isVideoEnabled,
                    },
                    (error: any) => {
                        if (error) {
                            console.error("Publisher error:", error);
                            toast.error("Error initializing camera/mic");
                        }
                    }
                );
            });

            sessionRef.current.on("sessionDisconnected", () => {
                setIsConnected(false);
            });

            sessionRef.current.connect(token, (error: any) => {
                if (error) {
                    toast.error("Error connecting to session");
                } else if (publisherRef.current) {
                    sessionRef.current.publish(publisherRef.current, (err: any) => {
                        if (err) toast.error("Error publishing stream");
                    });
                }
            });

        } catch (error) {
            console.error(error);
            toast.error("Failed to initialize video call");
            setIsLoading(false);
        }
    };

    // Trigger initialization when script is loaded
    useEffect(() => {
        if (scriptLoaded) {
            initializeSession();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [scriptLoaded]);

    const toggleVideo = () => {
        if (publisherRef.current) {
            const newState = !isVideoEnabled;
            publisherRef.current.publishVideo(newState);
            setIsVideoEnabled(newState);
        }
    };

    const toggleAudio = () => {
        if (publisherRef.current) {
            const newState = !isAudioEnabled;
            publisherRef.current.publishAudio(newState);
            setIsAudioEnabled(newState);
        }
    };

    const endCall = () => {
        if (publisherRef.current) {
            publisherRef.current.destroy();
            publisherRef.current = null;
        }
        if (sessionRef.current) {
            sessionRef.current.disconnect();
            sessionRef.current = null;
        }
        router.push("/appointments");
    };

    // Cleanup
    useEffect(() => {
        return () => {
            if (publisherRef.current) publisherRef.current.destroy();
            if (sessionRef.current) sessionRef.current.disconnect();
        };
    }, []);

    return {
        isLoading,
        isConnected,
        scriptLoaded,
        isVideoEnabled,
        isAudioEnabled,
        handleScriptLoad,
        toggleVideo,
        toggleAudio,
        endCall,
        publisherRef // Return if needed, but logic is handled here mostly. UI just needs the IDs.
    };
};
