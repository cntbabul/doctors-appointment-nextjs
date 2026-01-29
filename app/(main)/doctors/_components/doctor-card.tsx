import { User, Star, Calendar } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function DoctorCard({ doctor }: { doctor: any }) {
    return (
        <Card className="border-slate-800 bg-slate-900/40 backdrop-blur-md transition-all duration-300 hover:border-emerald-500/30 hover:bg-slate-900/60 hover:shadow-xl hover:shadow-emerald-900/10 group h-full">
            <CardContent className="p-6">
                <div className="flex items-start gap-4 sm:gap-6">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-slate-800/80 flex items-center justify-center shrink-0 border-2 border-slate-700 shadow-lg group-hover:border-emerald-500/50 transition-colors overflow-hidden">
                        {doctor.imageUrl ? (
                            <img
                                src={doctor.imageUrl}
                                alt={doctor.name}
                                className="w-full h-full object-cover"
                            />
                        ) : (
                            <User className="h-8 w-8 text-slate-400 group-hover:text-emerald-400 transition-colors" />
                        )}
                    </div>

                    <div className="flex-1 min-w-0">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                            <h3 className="font-bold text-white text-xl truncate pr-2 group-hover:text-emerald-400 transition-colors">Dr. {doctor.name}</h3>
                            {/* <Badge
                                variant="outline"
                                className="bg-emerald-500/10 border-emerald-500/20 text-emerald-400 self-start shrink-0"
                            >
                                <Star className="h-3 w-3 mr-1 fill-emerald-500/20" />
                                Verified
                            </Badge> */}
                        </div>

                        <div className="flex items-center text-sm text-slate-400 mb-3 flex-wrap gap-2">
                            <span className="font-medium text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded text-xs">{doctor.speciality}</span>
                            <span className="text-slate-600">•</span>
                            <span>{doctor.experience} years exp.</span>
                        </div>

                        <div className="text-sm text-slate-400 mb-5 line-clamp-2 leading-relaxed">
                            {doctor.description || "No bio available."}
                        </div>

                        <Button
                            asChild
                            className="w-full bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-500/20 group-hover:-translate-y-0.5 transition-all"
                        >
                            <Link href={`/doctors/${doctor.speciality}/${doctor.id}`}>
                                <Calendar className="h-4 w-4 mr-2" />
                                View Profile & Book
                            </Link>
                        </Button>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}