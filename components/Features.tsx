import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { features } from "@/lib/data";

export function Features() {
    return (
        <section className="py-24 relative bg-slate-50 dark:bg-transparent transition-colors duration-300">
            {/* Decorative background element for Light Mode */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] dark:hidden pointer-events-none" />

            {/* Divider */}
            <div className="absolute top-0 inset-x-0 h-px bg-linear-to-r from-transparent via-emerald-500/20 to-transparent" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4 tracking-tight">How it Works?</h2>
                    <p className="text-slate-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
                        Experience the future of healthcare with our advanced platform.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => {
                        return (
                            <Card
                                key={index}
                                className="bg-white dark:bg-slate-900/40 border-slate-200 dark:border-slate-800 hover:border-emerald-500/30 dark:hover:border-emerald-500/30 transition-all duration-500 group hover:shadow-xl hover:shadow-emerald-900/5 dark:hover:shadow-emerald-900/10 hover:-translate-y-1 backdrop-blur-sm"
                            >
                                <CardHeader className="pb-4">
                                    <div className="bg-emerald-50 dark:bg-emerald-950/50 p-3.5 rounded-xl w-fit mb-4 group-hover:bg-emerald-100 dark:group-hover:bg-emerald-900/50 transition-colors duration-300 ring-1 ring-emerald-100 dark:ring-emerald-900/50 group-hover:ring-emerald-200 dark:group-hover:ring-emerald-500/30">
                                        {/* Clone the icon to style it if needed, or rely on parent text color */}
                                        <div className="text-emerald-600 dark:text-emerald-400">
                                            {feature.icon}
                                        </div>
                                    </div>
                                    <CardTitle className="text-xl font-bold text-slate-900 dark:text-slate-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                                        {feature.title}
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-slate-600 dark:text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-300 transition-colors leading-relaxed">
                                        {feature.description}
                                    </p>
                                </CardContent>
                            </Card>
                        )
                    })}
                </div>
            </div>
        </section>
    );
}
