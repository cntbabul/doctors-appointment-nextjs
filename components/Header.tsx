import { SignedIn, SignedOut, SignInButton, SignUpButton, UserButton } from '@clerk/nextjs'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import { Button } from './ui/button'
import { Calendar, CreditCard, ShieldCheck, Stethoscope, User } from 'lucide-react'
import { checkAndAllocateCredits } from '@/actions/credit'
import { checkUser } from '@/lib/checkUser'
import { Badge } from "@/components/ui/badge"

const Header = async () => {
    const user = await checkUser();
    if (user?.role === "PATIENT") {
        await checkAndAllocateCredits(user);
    }
    return (
        <header className='fixed top-0 w-full  bg-background/80 backdrop-blur-md z-50 supports-backdrop-filter:bg-background/60 border-b'>
            <nav className='container mx-auto flex items-center justify-between px-4 h-16'>
                <Link href="/">
                    <Image
                        src="/logo-single.png"
                        alt='logo'
                        width={200}
                        height={60}
                        className='h-10 w-auto object-contain'
                    />
                </Link>
                <div className='flex items-center gap-4'>
                    <SignedIn>
                        {user?.role === "ADMIN" && (
                            <Link href="/admin-dashboard">
                                <Button variant="outline"
                                    className='hidden md:inline-flex item-center gap-2'
                                >
                                    <ShieldCheck className="h-4 w-4" />
                                    Admin Dashboard
                                </Button>
                                <Button>
                                    <Stethoscope className="h-4 w-4" />
                                </Button>

                            </Link>
                        )}
                        {user?.role === "DOCTOR" && (
                            <Link href="/doctor">
                                <Button variant="outline"
                                    className='hidden md:inline-flex item-center gap-2'
                                >
                                    <Stethoscope className="h-4 w-4" />
                                    Doctor Dashboard
                                </Button>
                                <Button>
                                    <Stethoscope className="h-4 w-4" />
                                </Button>

                            </Link>
                        )}
                        {user?.role === "PATIENT" && (
                            <Link href="/appointments">
                                <Button variant="outline"
                                    className='hidden md:inline-flex item-center gap-2'
                                >
                                    <Calendar className="h-4 w-4" />
                                    Appointments
                                </Button>
                                <Button>
                                    <Calendar className="h-4 w-4" />
                                </Button>

                            </Link>
                        )}
                        {user?.role === "UNASSIGNED" && (
                            <Link href="/onboarding">
                                <Button variant="outline"
                                    className='hidden md:inline-flex item-center gap-2'
                                >
                                    <User className="h-4 w-4" />
                                    Complete Profile
                                </Button>
                                <Button>
                                    <User className="h-4 w-4" />
                                </Button>

                            </Link>
                        )}
                    </SignedIn>
                    {
                        (!user || user?.role === "PATIENT") && (
                            <Link href="/pricing">
                                <Badge
                                    variant="outline"
                                    className="h-9 bg-emerald-900/20 border-emerald-700/30 px-3 py-1 flex item-center gap-2"
                                >
                                    <CreditCard className='h-3.5 w-3.5 text-emerald-400'
                                    />
                                    <span className='text-emeral-400'>
                                        {user && user?.role === "PATIENT" ? (
                                            <>
                                                {user.credits}
                                                <span className="hidden md:inline">credits</span>
                                            </>
                                        ) : (
                                            <>Pricing</>
                                        )}
                                    </span>



                                </Badge>
                            </Link>
                        )
                    }



                    <SignedOut>
                        <SignInButton mode="redirect">
                            <Button variant="secondary">
                                Sign In
                            </Button>
                        </SignInButton>
                    </SignedOut>
                    <SignedIn>
                        <UserButton
                            afterSignOutUrl="/"
                            appearance={{
                                elements: {
                                    avatarBox: "h-10 w-10",
                                    userButtonPopoverCard: "shadow-xl",
                                    userPreviewMainIdentifier: "font-semibold",

                                }
                            }}
                        />
                    </SignedIn>

                </div>
            </nav>
        </header>
    )
}

export default Header