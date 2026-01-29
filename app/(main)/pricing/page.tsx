import React from 'react'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import Pricing from '@/components/Pricing';





const PricingPage = () => {
    return (
        <div className="min-h-screen bg-slate-950 relative overflow-hidden -mt-20 pt-20">
            {/* Global Background Effects */}
            <div className="inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-size-[14px_24px] pointer-events-none fixed z-0" />
            <div className="absolute top-0 right-0 w-125 h-125 bg-emerald-500/10 rounded-full blur-[100px] -z-10" />
            <div className="absolute top-1/2 left-0 w-125 h-125 bg-blue-500/10 rounded-full blur-[100px] -z-10" />

            <div className='container mx-auto px-4 md:px-8 py-12 relative z-10 max-w-360'>
                <div className='flex justify-start mb-8 animate-fade-in'>
                    <Link href="/" className='flex items-center gap-2 text-slate-400 hover:text-white transition-colors group'>
                        <ArrowLeft className='h-4 w-4 group-hover:-translate-x-1 transition-transform' />
                        Back to Home
                    </Link>
                </div>

                <div className='max-w-3xl mx-auto mb-16 text-center animate-fade-in-up'>
                    <Badge variant="outline" className='bg-emerald-500/10 border-emerald-500/20 px-4 py-1.5 text-emerald-400 text-sm font-medium mb-6 rounded-full'>
                        Affordable Healthcare
                    </Badge>
                    <h1 className='text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight'>
                        Simple, <span className="text-emerald-400">Transparent</span> Pricing.
                    </h1>
                    <p className='text-lg md:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed'>
                        Choose the perfect consultation package that fits your healthcare needs with no hidden fees or long-term commitments.
                    </p>
                </div>

                <div className="animate-fade-in-up delay-100 max-w-5xl mx-auto">
                    <Pricing />
                </div>

                <div className='max-w-2xl mx-auto mt-20 text-center animate-fade-in delay-200 p-8 rounded-2xl bg-slate-900/30 border border-slate-800/50 backdrop-blur-sm'>
                    <h2 className='text-2xl font-bold text-white mb-3'>Questions? We're here to help</h2>
                    <p className='text-slate-400 mb-6'>
                        Need clarification on our plans? Reach out to our support team directly.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-slate-300">
                        <a href="mailto:cntbabul@gmail.com" className='flex items-center gap-2 hover:text-emerald-400 transition-colors'>
                            <span className="p-2 bg-slate-800 rounded-lg"><ArrowLeft className="h-4 w-4 rotate-45" /></span>
                            cntbabul@gmail.com
                        </a>
                        <span className="hidden sm:inline text-slate-600">|</span>
                        <span className='flex items-center gap-2'>
                            <span className="p-2 bg-slate-800 rounded-lg">📞</span>
                            +91-9876543210
                        </span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default PricingPage