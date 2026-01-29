"use client";

import React from "react";
import { Card, CardContent } from "./ui/card";
import { PricingTable } from "@clerk/nextjs";

const Pricing = () => {
    return (
        <Card className="border-slate-800 bg-slate-900/40 backdrop-blur-md shadow-2xl transition-all duration-300 hover:border-emerald-500/20 hover:shadow-emerald-900/10">
            <CardContent className="p-0">
                <PricingTable
                    checkoutProps={{
                        appearance: {
                            elements: {
                                drawerRoot: {
                                    zIndex: 200,
                                },
                            },
                        },
                    }}
                />
            </CardContent>
        </Card>
    );
};

export default Pricing;