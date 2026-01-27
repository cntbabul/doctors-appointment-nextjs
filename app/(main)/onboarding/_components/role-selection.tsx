import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card";
import { Loader2, Stethoscope, User } from "lucide-react";

interface RoleSelectionProps {
    handlePatientSelection: () => Promise<void>;
    setStep: (step: string) => void;
    loading: boolean;
}

const RoleSelection = ({
    handlePatientSelection,
    setStep,
    loading,
}: RoleSelectionProps) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card
                className="border-emerald-900/20 hover:border-emerald-700/40 cursor-pointer transition-all"
                onClick={handlePatientSelection}
            >
                <CardContent className="pt-6 pb-6 flex flex-col items-center text-center">
                    <div className="p-4 bg-emerald-900/20 rounded-full mb-4">
                        <User className="h-8 w-8 text-emerald-400" />
                    </div>
                    <CardTitle className="text-xl font-semibold text-white mb-2">
                        Join as a Patient
                    </CardTitle>
                    <CardDescription className="mt-4">
                        Book appointments with doctors and manage your health.
                    </CardDescription>
                    <Button
                        className="w-full mt-3 bg-emerald-600 hover:bg-emerald-700"
                        disabled={loading}
                    >
                        {loading ? (
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        ) : (
                            " Continue as Patient"
                        )}
                    </Button>
                </CardContent>
            </Card>
            <Card
                className="border-emerald-900/20 hover:border-emerald-700/40 cursor-pointer transition-all"
                onClick={() => !loading && setStep("doctor-form")}
            >
                <CardContent className="pt-6 pb-6 flex flex-col items-center text-center">
                    <div className="p-4 bg-emerald-900/20 rounded-full mb-4">
                        <Stethoscope className="h-8 w-8 text-emerald-400" />
                    </div>
                    <div>
                        <CardTitle className="text-xl font-semibold text-white mb-2">
                            Join as a Doctor
                        </CardTitle>
                        <CardDescription className="mt-4">
                            Create your professional profile, set your availability and
                            Provide Consultations.
                        </CardDescription>
                    </div>
                    <Button className="w-full mt-3 bg-emerald-600 hover:bg-emerald-700">
                        Continue as Doctor
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
};

export default RoleSelection;
