import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Stethoscope } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export function Hero() {
    return (
        <section className="relative pt-20 pb-32 overflow-hidden min-h-[calc(100vh-4rem)]">
            <div className="container mx-auto px-4 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div className="space-y-8 text-center lg:text-left">
                        <div className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-sm font-medium text-emerald-400 backdrop-blur-sm animate-fade-in-up">
                            <span className="flex h-2 w-2 rounded-full bg-emerald-500 mr-2 animate-pulse"></span>
                            Healthcare made simple
                        </div>

                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.1] animate-fade-in-up delay-100">
                            Connect with top doctors <br />
                            <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-400 via-teal-400 to-cyan-500 animate-gradient-x">
                                anytime, anywhere.
                            </span>
                        </h1>

                        <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto lg:mx-0 leading-relaxed animate-fade-in-up delay-200">
                            Book appointments with specialists, get prescriptions, and consult via video call — all from the comfort of your home.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-in-up delay-300">
                            <Button asChild size="lg" className="bg-emerald-600 text-white hover:bg-emerald-700 h-12 px-8 text-base shadow-lg shadow-emerald-500/20 transition-all hover:scale-105 active:scale-95 duration-300">
                                <Link href={"/onboarding"}>
                                    Get Started
                                    <ArrowRight className="ml-2 h-5 w-5" />
                                </Link>
                            </Button>
                            <Button asChild size="lg" variant="outline" className="border-slate-700 text-slate-300 hover:bg-slate-800/80 hover:text-white h-12 px-8 text-base backdrop-blur-sm bg-white/5 transition-all hover:scale-105 active:scale-95 duration-300">
                                <Link href={"/doctors"}>
                                    Find Doctors
                                    <ArrowRight className="ml-2 h-5 w-5" />
                                </Link>
                            </Button>
                        </div>

                        {/* Trust Indicators */}
                        <div className="pt-8 flex items-center justify-center lg:justify-start gap-8 text-slate-500 text-sm font-medium animate-fade-in-up delay-400">
                            <div className="flex items-center gap-2">
                                <div className="flex -space-x-2">
                                    {[1, 2, 3, 4].map((i) => (
                                        <div key={i} className="h-8 w-8 rounded-full bg-slate-800 border-2 border-slate-950 flex items-center justify-center text-xs text-white overflow-hidden ring-2 ring-transparent hover:ring-emerald-500/50 transition-all z-0 hover:z-10 hover:scale-110">
                                            <div className="w-full h-full bg-linear-to-br from-slate-700 to-slate-600" />
                                        </div>
                                    ))}
                                </div>
                                <span className="text-slate-400">10k+ Patients</span>
                            </div>
                            <div className="h-1 w-1 rounded-full bg-slate-700" />
                            <div className="flex items-center gap-1">
                                <span className="text-yellow-500">★</span>
                                <span className="text-slate-400">4.8/5 Rating</span>
                            </div>
                        </div>
                    </div>

                    <div className="relative mx-auto lg:ml-auto w-full max-w-150 aspect-4/5 lg:aspect-auto lg:h-175 animate-fade-in-up delay-500">
                        {/* Abstract decorative blobs */}
                        <div className="absolute -top-20 -right-20 w-72 h-72 bg-emerald-500/20 rounded-full blur-3xl opacity-50 animate-blob" />
                        <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-teal-500/20 rounded-full blur-3xl opacity-50 animate-blob animation-delay-2000" />
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl opacity-30 animate-pulse" />

                        <div className="relative h-full w-full rounded-2xl overflow-hidden border border-slate-800 bg-slate-900/50 backdrop-blur-sm shadow-2xl shadow-emerald-900/20 group">
                            <Image
                                src="/banner2.png"
                                alt="Doctor consultation"
                                fill
                                priority
                                className="object-cover object-top hover:scale-105 transition-transform duration-700 group-hover:scale-110"
                            />

                            <div className="absolute inset-0 bg-linear-to-t from-slate-950/80 via-transparent to-transparent opacity-60" />

                            {/* Floating Card Overlay */}
                            <Card className="absolute bottom-8 left-8 right-8 bg-slate-900/80 border-slate-700/50 backdrop-blur-md shadow-xl text-white transform transition-all duration-300 hover:-translate-y-1.25 hover:bg-slate-900/90">
                                <CardContent className="flex items-center gap-4 p-4">
                                    <div className="h-12 w-12 rounded-full bg-emerald-500/20 flex items-center justify-center ring-1 ring-emerald-500/40">
                                        <Stethoscope className="h-6 w-6 text-emerald-400" />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-white">Top Specialists</p>
                                        <p className="text-sm text-slate-400">Available 24/7 for you</p>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
