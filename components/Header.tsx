import { SignedIn, SignedOut, SignInButton, UserButton } from '@clerk/nextjs'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import { Button } from './ui/button'
import { Calendar, CreditCard, LayoutDashboard, User, ChevronRight } from 'lucide-react'
import { checkAndAllocateCredits } from '@/actions/credit'
import { checkUser } from '@/lib/checkUser'
import { Badge } from "@/components/ui/badge"

const Header = async () => {
    const user = await checkUser();
    if (user?.role === "PATIENT") {
        await checkAndAllocateCredits(user);
    }

    return (
        <header className='fixed top-0 w-full bg-slate-950/50 backdrop-blur-xl z-50 border-b border-slate-800/50 supports-backdrop-filter:bg-slate-950/50'>
            <nav className='mx-auto flex items-center justify-between px-4 md:px-8 h-20 max-w-360'>
                <Link href="/" className='flex items-center gap-2 transition-opacity hover:opacity-90'>
                    <Image
                        src="/logo-single.png"
                        alt='logo'
                        width={150}
                        height={45}
                        className='h-9 w-auto object-contain'
                    />
                </Link>

                <div className='flex items-center gap-2 md:gap-4'>
                    <SignedIn>
                        {user?.role === "ADMIN" && (
                            <Link href="/admin-dashboard">
                                <Button variant="ghost" className='hidden md:inline-flex items-center gap-2 text-slate-300 hover:text-white hover:bg-slate-800'>
                                    <LayoutDashboard className="h-4 w-4" />
                                    <span>Admin</span>
                                </Button>
                                <Button variant="ghost" size="icon" className="md:hidden text-slate-300">
                                    <LayoutDashboard className="h-5 w-5" />
                                </Button>
                            </Link>
                        )}

                        {user?.role === "DOCTOR" && (
                            <Link href="/doctor">
                                <Button variant="ghost" className='hidden md:inline-flex items-center gap-2 text-slate-300 hover:text-white hover:bg-slate-800'>
                                    <LayoutDashboard className="h-4 w-4" />
                                    <span>Dashboard</span>
                                </Button>
                                <Button variant="ghost" size="icon" className="md:hidden text-slate-300">
                                    <LayoutDashboard className="h-5 w-5" />
                                </Button>
                            </Link>
                        )}

                        {user?.role === "PATIENT" && (
                            <Link href="/appointments">
                                <Button variant="ghost" className='hidden md:inline-flex items-center gap-2 text-slate-300 hover:text-white hover:bg-slate-800'>
                                    <Calendar className="h-4 w-4" />
                                    <span>Appointments</span>
                                </Button>
                                <Button variant="ghost" size="icon" className="md:hidden text-slate-300">
                                    <Calendar className="h-5 w-5" />
                                </Button>
                            </Link>
                        )}

                        {user?.role === "UNASSIGNED" && (
                            <Link href="/onboarding">
                                <Button variant="outline" className='border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/10 hover:text-emerald-300'>
                                    Complete Profile
                                    <ChevronRight className="ml-1 h-4 w-4" />
                                </Button>
                            </Link>
                        )}
                    </SignedIn>

                    {(!user || user?.role === "PATIENT") && (
                        <Link href="/pricing" className="transition-transform hover:scale-105">
                            <Badge
                                variant="outline"
                                className="h-9 bg-linear-to-r from-emerald-500/10 to-teal-500/10 border-emerald-500/20 px-4 py-1 flex items-center gap-2 hover:border-emerald-500/40 transition-colors cursor-pointer"
                            >
                                <CreditCard className='h-3.5 w-3.5 text-emerald-400' />
                                <span className='text-emerald-400 font-medium'>
                                    {user && user?.role === "PATIENT" ? (
                                        <>
                                            {user.credits} <span className="hidden sm:inline ml-1 opacity-80">credits</span>
                                        </>
                                    ) : (
                                        "Pricing"
                                    )}
                                </span>
                            </Badge>
                        </Link>
                    )}

                    <div className="pl-2 border-l border-slate-800 ml-2">
                        <SignedOut>
                            <SignInButton mode="redirect">
                                <Button className="bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-900/20">
                                    Sign In
                                </Button>
                            </SignInButton>
                        </SignedOut>

                        <SignedIn>
                            <UserButton
                                afterSignOutUrl="/"
                                appearance={{
                                    elements: {
                                        avatarBox: "h-9 w-9 ring-2 ring-slate-800 hover:ring-emerald-500/50 transition-all",
                                        userButtonPopoverCard: "shadow-xl border border-slate-800 bg-slate-950",
                                        userPreviewMainIdentifier: "font-semibold text-white",
                                        userPreviewSecondaryIdentifier: "text-slate-400"
                                    }
                                }}
                            />
                        </SignedIn>
                    </div>
                </div>
            </nav>
        </header>
    )
}

export default Header