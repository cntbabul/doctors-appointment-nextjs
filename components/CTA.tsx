import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export function CTA() {
    return (
        <section className="py-24 relative overflow-hidden">
            <div className="container mx-auto px-4">
                <Card className="bg-linear-to-r from-emerald-900 to-teal-900 border-none relative overflow-hidden shadow-2xl shadow-emerald-900/20">

                    {/* Decorative background elements */}
                    <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl transform translate-x-1/3 -translate-y-1/3" />
                    <div className="absolute bottom-0 left-0 w-96 h-96 bg-black/20 rounded-full blur-3xl transform -translate-x-1/3 translate-y-1/3" />

                    <CardContent className="p-10 md:p-16 lg:p-20 relative z-10 flex flex-col items-center text-center">

                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight max-w-3xl">
                            Ready to take control of your <br />
                            <span className="text-emerald-200">healthcare journey?</span>
                        </h2>

                        <p className="text-lg md:text-xl text-emerald-100/80 mb-10 max-w-2xl leading-relaxed">
                            Join thousands of users who have simplified their healthcare
                            journey with our platform. Get started today and experience
                            healthcare the way it should be.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto">
                            <Button
                                asChild
                                size="lg"
                                className="bg-white text-emerald-900 hover:bg-emerald-50 h-14 px-10 text-lg font-semibold shadow-lg transition-transform hover:scale-105"
                            >
                                <Link href="/sign-up">Sign Up Now</Link>
                            </Button>
                            <Button
                                asChild
                                variant="outline"
                                size="lg"
                                className="bg-transparent border-emerald-200/30 text-emerald-50 hover:bg-emerald-800/50 hover:text-white h-14 px-10 text-lg backdrop-blur-sm transition-transform hover:scale-105"
                            >
                                <Link href="#pricing">View Pricing</Link>
                            </Button>
                        </div>

                    </CardContent>
                </Card>
            </div>
        </section>
    );
}
