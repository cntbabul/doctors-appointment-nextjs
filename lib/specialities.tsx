import {
    HeartPulse,
    Stethoscope,
    Baby,
    Brain,
    Milestone,
    Microscope,
    Activity,
    CircleDot,
} from "lucide-react";

export const SPECIALITIES = [

    {
        name: "General Medicine",
        icon: <Stethoscope className="h-5 w-5" />,
    },
    {
        name: "Cardiology",
        icon: <HeartPulse className="h-5 w-5" />,
    },
    {
        name: "Pediatrics",
        icon: <Baby className="h-5 w-5" />,
    },
    {
        name: "Psychiatry",
        icon: <Brain className="h-5 w-5" />,
    },
    {
        name: "Pulmonology",
        icon: <Activity className="h-5 w-5" />,
    },
    {
        name: "Radiology",
        icon: <CircleDot className="h-5 w-5" />,
    },
    {
        name: "Urology",
        icon: <Milestone className="h-5 w-5" />,
    },
    {
        name: "Other",
        icon: <Microscope className="h-5 w-5" />,
    },
];