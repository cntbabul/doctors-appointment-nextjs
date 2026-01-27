import { getCurrentUser } from '@/actions/onboarding'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { AlertCircle, ClipboardCheck, XCircle } from 'lucide-react'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import React from 'react'

const VerificationPage = async () => {
    const user = await getCurrentUser()

    //if already verified
    if (user?.verificationStatus === "VERIFIED") {
        redirect("/doctor/dashboard")
    }

    const isRejected = user?.verificationStatus === "REJECTED";

    return (
        <div className='container mx-auto  px-4 py-12'>
            <div className='max-w-2xl mx-auto'>
                <Card className="border-emerald-900/20" >
                    <CardHeader className='text-center'>
                        <div className={`mx-auto p-4 ${isRejected ? "bg-red-900/20" : "bg-amber-900/20"} rounded-full mb-4 w-fit`}>
                            {isRejected ? (
                                <XCircle className='h-8 w-8 text-red-400' />
                            ) : (
                                <ClipboardCheck className='h-8 w-8 text-amber-400' />
                            )}
                        </div>
                        <CardTitle className='text-2xl font-bold text-white'>
                            {isRejected ? "Verification Declined" : "Verification in Progress"}
                        </CardTitle>
                        <CardDescription className='text-lg'>
                            {isRejected ? "Unfortunately, your application need revision." : "Thank You, for submitting your information."}
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {isRejected ? (
                            <div className='bg-red-900/20 border border-red-900/20 rounded-lg p-4 mb-6 flex item-start '>
                                <AlertCircle className='h-5 w-5 text-red-500 mr-3 mt-0.5 shrink-0' />
                                <div className='text-muted-foreground text-left'>
                                    <p className='mb-2'>
                                        Our administrative team has reviewew your application and found that it does not meet our current requirements.Common reason for rejection include:
                                    </p>
                                    <ul className='list-disc pl-5 space-y-1 mb-3'>
                                        <li>Insufficient or unclear credential documentation.</li>
                                        <li>Professional experience requirements not met</li>
                                        <li>Incomplete or inaccurate information provided</li>
                                    </ul>
                                    <p>You can update your application with more information and resubmit review.</p>
                                </div>
                            </div>
                        ) : (
                            <div className="flex items-start gap-2">
                                <AlertCircle className="h-6 w-6 text-amber-500" />
                                <p className="text-center text-sm text-muted-foreground indent-4">
                                    Your profile is currently under review by our administrative team. This process typically takes 1-2 business days. You will receive a notification once your application has been reviewed.
                                </p>
                            </div>)}
                        <p className='text-muted-foreground m-6'>
                            {isRejected ? "Please update your application with more information and resubmit review." : "While you wait, you can explore our platform and learn more about our services or reach out to our support team if you have any question."}
                        </p>
                        <div className='flex flex-col sm:flex-row gap-4 justify-center'>
                            <Button
                                asChild
                                variant="outline"
                                className='border-emerald-900/30'
                            >
                                <Link href="/">
                                    Back to Home
                                </Link>
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}

export default VerificationPage