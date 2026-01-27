import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Pricing from "@/components/Pricing";
import { creditBenefits } from "@/lib/data";
import { Stethoscope, Check } from "lucide-react";

export function PricingSection() {
    return (
        <section id="pricing" className="py-24 relative overflow-hidden">
            {/* Background gradients */}
            <div className="absolute top-1/2 left-0 w-full h-125 bg-emerald-900/5 blur-[120px] rounded-full pointer-events-none -translate-y-1/2" />

            <div className="container mx-auto px-4 relative z-10 block">
                <div className="text-center mb-16">
                    <Badge
                        variant="outline"
                        className="bg-emerald-950/50 border-emerald-800/50 px-4 py-1.5 text-emerald-400 text-sm font-medium mb-6 backdrop-blur-md shadow-sm shadow-emerald-900/20"
                    >
                        Affordable Healthcare
                    </Badge>
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
                        Consultation Packages
                    </h2>
                    <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
                        Choose the perfect consultation package that fits your healthcare needs.
                        Flexible plans for you and your family.
                    </p>
                </div>

                <div className="mx-auto max-w-5xl">
                    {/* Clerk Pricing Table */}
                    <div className="relative">
                        <div className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-emerald-500/10 to-transparent blur-3xl -z-10" />
                        <Pricing />
                    </div>

                    {/* Description */}
                    <Card className="mt-16 bg-slate-900/50 border-slate-800 backdrop-blur-md shadow-2xl overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-10">
                            <Stethoscope className="w-64 h-64 text-emerald-500 transform rotate-12 translate-x-12 -translate-y-12" />
                        </div>

                        <CardHeader className="border-b border-slate-800/60 pb-6 relative z-10 glass-header">
                            <CardTitle className="text-2xl font-semibold text-white flex items-center">
                                <div className="mr-4 p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                                    <Stethoscope className="h-6 w-6 text-emerald-400" />
                                </div>
                                How Our Credit System Works
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="pt-8 relative z-10">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
                                {creditBenefits.map((benefit, index) => (
                                    <div key={index} className="flex items-start group">
                                        <div className="mr-4 mt-1 shrink-0 bg-emerald-500/10 p-1.5 rounded-full border border-emerald-500/20 group-hover:bg-emerald-500/20 transition-colors">
                                            <Check className="h-3.5 w-3.5 text-emerald-400" />
                                        </div>
                                        <p
                                            className="text-slate-300 group-hover:text-slate-200 transition-colors text-base"
                                            dangerouslySetInnerHTML={{ __html: benefit }}
                                        />
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </section>
    );
}
