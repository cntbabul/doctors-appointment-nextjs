import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { testimonials } from "@/lib/data";
import { Quote } from "lucide-react";

export function Testimonials() {
    return (
        <section className="py-24 bg-slate-950 relative">
            {/* Subtle patterned background */}
            <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] bg-size-[24px_24px] opacity-20"></div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-16">
                    <Badge
                        variant="outline"
                        className="bg-emerald-950/50 border-emerald-800/50 px-4 py-1.5 text-emerald-400 text-sm font-medium mb-6 backdrop-blur-md"
                    >
                        Success Stories
                    </Badge>
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                        What Our Users Say
                    </h2>
                    <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                        Hear from patients and doctors who use our platform to revolutionize their healthcare experience.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <Card
                            key={index}
                            className="bg-slate-900/60 border-slate-800/60 hover:border-emerald-500/30 transition-all duration-300 hover:shadow-2xl hover:shadow-emerald-900/10 hover:-translate-y-2"
                        >
                            <CardContent className="pt-8 pb-8 px-6 relative">
                                <Quote className="absolute top-6 right-6 h-8 w-8 text-slate-800/50 rotate-12" />

                                <div className="flex items-center mb-6">
                                    <div className="w-14 h-14 rounded-full bg-linear-to-br from-emerald-600 to-teal-700 flex items-center justify-center mr-4 shadow-lg ring-4 ring-slate-900/50">
                                        <span className="text-white font-bold text-lg">
                                            {testimonial.initials}
                                        </span>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-white text-lg">
                                            {testimonial.name}
                                        </h4>
                                        <p className="text-sm text-emerald-400 font-medium">
                                            {testimonial.role}
                                        </p>
                                    </div>
                                </div>
                                <p className="text-slate-300 italic leading-relaxed">
                                    &quot;{testimonial.quote}&quot;
                                </p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
