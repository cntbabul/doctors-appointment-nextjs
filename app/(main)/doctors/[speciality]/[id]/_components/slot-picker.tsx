"use client";

import { useState } from "react";
import { format } from "date-fns";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Clock, ChevronRight } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import type { Slot } from "@/lib/types";

interface DaySlot {
    date: string;
    displayDate: string;
    slots: Slot[];
}

interface SlotPickerProps {
    days: DaySlot[];
    onSelectSlot: (slot: Slot) => void;
}

export function SlotPicker({ days, onSelectSlot }: SlotPickerProps) {
    const [selectedSlot, setSelectedSlot] = useState<Slot | null>(null);

    // Find first day with slots as default tab
    const firstDayWithSlots =
        days.find((day) => day.slots.length > 0)?.date || days[0]?.date;
    const [activeTab, setActiveTab] = useState(firstDayWithSlots);

    const handleSlotSelect = (slot: Slot) => {
        setSelectedSlot(slot);
    };

    const confirmSelection = () => {
        if (selectedSlot) {
            onSelectSlot(selectedSlot);
        }
    };

    return (
        <div className="space-y-6">
            <Tabs
                defaultValue={activeTab}
                onValueChange={setActiveTab}
                className="w-full"
            >
                <TabsList className="w-full justify-start overflow-x-auto bg-slate-950/50 p-1 border border-slate-800 rounded-xl mb-4 h-auto hide-scrollbar">
                    {days.map((day) => (
                        <TabsTrigger
                            key={day.date}
                            value={day.date}
                            disabled={day.slots.length === 0}
                            className={`flex flex-col items-center py-3 px-4 rounded-lg transition-all data-[state=active]:bg-emerald-600 data-[state=active]:text-white data-[state=active]:shadow-lg shadow-emerald-900/20 mr-2 ${day.slots.length === 0 ? "opacity-40 cursor-not-allowed hover:bg-transparent" : "hover:bg-slate-800/50 data-[state=active]:hover:bg-emerald-600"
                                }`}
                        >
                            <span className="text-xs font-medium uppercase tracking-wider mb-1 opacity-70">
                                {format(new Date(day.date), "EEE")}
                            </span>
                            <span className="text-lg font-bold leading-none">
                                {format(new Date(day.date), "d")}
                            </span>
                            {day.slots.length > 0 && (
                                <span className="mt-1 text-[10px] bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 rounded-full">
                                    {day.slots.length} slots
                                </span>
                            )}
                        </TabsTrigger>
                    ))}
                </TabsList>

                {days.map((day) => (
                    <TabsContent key={day.date} value={day.date} className="mt-2 animate-fade-in">
                        {day.slots.length === 0 ? (
                            <div className="text-center py-12 border border-dashed border-slate-800 rounded-xl bg-slate-950/30">
                                <Clock className="h-10 w-10 text-slate-700 mx-auto mb-3" />
                                <p className="text-slate-500">No available slots for this day.</p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <h3 className="text-sm font-medium text-slate-400 uppercase tracking-wider">
                                        Available Times
                                    </h3>
                                    <span className="text-xs text-slate-500">
                                        {format(new Date(day.date), "MMMM d, yyyy")}
                                    </span>
                                </div>
                                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                                    {day.slots.map((slot) => (
                                        <button
                                            key={slot.startTime}
                                            onClick={() => handleSlotSelect(slot)}
                                            className={`
                                                relative p-3 rounded-xl border text-left transition-all duration-200 group
                                                ${selectedSlot?.startTime === slot.startTime
                                                    ? "bg-emerald-600 border-emerald-500 shadow-lg shadow-emerald-500/20 scale-[1.02]"
                                                    : "bg-slate-950/40 border-slate-800 hover:border-emerald-500/30 hover:bg-slate-900/60"
                                                }
                                            `}
                                        >
                                            <div className="flex items-center justify-between mb-1">
                                                <Clock className={`h-4 w-4 ${selectedSlot?.startTime === slot.startTime ? "text-emerald-200" : "text-emerald-500/70"}`} />
                                                {selectedSlot?.startTime === slot.startTime && (
                                                    <div className="h-2 w-2 rounded-full bg-white shadow-sm" />
                                                )}
                                            </div>
                                            <p className={`font-semibold text-sm ${selectedSlot?.startTime === slot.startTime ? "text-white" : "text-slate-200"}`}>
                                                {format(new Date(slot.startTime), "h:mm a")}
                                            </p>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </TabsContent>
                ))}
            </Tabs>

            <div className="flex justify-end pt-4">
                <Button
                    onClick={confirmSelection}
                    disabled={!selectedSlot}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white min-w-36 shadow-lg disabled:opacity-50 disabled:shadow-none"
                    size="lg"
                >
                    Continue
                    <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
            </div>
        </div>
    );
}