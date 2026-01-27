import Link from "next/link";
import { Button } from "./ui/button";
import { ArrowLeft } from "lucide-react";
import React from "react";
interface PageHeaderProps {
    icon?: any;
    title: string;
    backLink?: string;
    backLabel?: string;
}

const PageHeader = ({ icon, title, backLink = "/", backLabel = "Back to Home" }: PageHeaderProps) => {
    return (
        <div className="flex flex-col justify-between gap-5 mb-8">
            <Link href={backLink}>
                <Button
                    variant="outline"
                    size="sm"
                    className="mb-2 border-emerald-900/30"
                >
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    {backLabel}
                </Button>
            </Link>
            <div className="flex items-center justify-center gap-2">
                {icon && (
                    <div className="text-emerald-400">
                        {React.cloneElement(icon, { className: "h-12 md:h-16 w-12 md:w-16" })}
                    </div>
                )}
                <h1 className="text-4xl md:text-5xl gradient-title">{title}</h1>
            </div>

        </div>
    )
}

export { PageHeader }
