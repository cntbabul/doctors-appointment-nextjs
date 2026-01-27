"use client"

import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import useFetch from '@/hooks/use-fetch';
import { setUserRole } from '@/actions/onboarding';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import RoleSelection from './_components/role-selection';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { SPECIALITIES } from '@/lib/specialities';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Loader2 } from 'lucide-react';

const doctoFormSchema = z.object({
    speciality: z.string().min(1, "Speciality is required"),
    //todo: speciality make optional
    experience: z.number()
        .min(1, "Experience is required")
        .max(100, "Experience is required"),
    credentialUrl: z
        .url("Invalid URL")
        .min(1, "Credentials is required"),
    description: z
        .string()
        .min(10, "Description is minimum 10 character required")
        .max(1000, "Description is maximum 1000 character"),

});




const OnboardingPage = () => {
    const [step, setStep] = useState("choose-role");
    const { data, fn: submitUserRole, loading } = useFetch(setUserRole)
    const router = useRouter()

    const { register, handleSubmit, formState: { errors }, setValue, watch } = useForm<z.infer<typeof doctoFormSchema>>({
        resolver: zodResolver(doctoFormSchema),
        defaultValues: {
            speciality: "",
            experience: undefined,
            credentialUrl: "",
            description: ""
        }
    })
    const specialityValue = watch("speciality");
    const handlePatientSelection = async () => {
        if (loading) return;
        const formData = new FormData();
        formData.append("role", "PATIENT");
        await submitUserRole(formData);
    }
    useEffect(() => {
        if (data && data?.success) {
            toast.success("User role set successfully")
            router.push(data?.redirect)
        }

    }, [data])
    // Added missing onDoctorSubmit function
    const onDoctorSubmit = async (data: z.infer<typeof doctoFormSchema>) => {
        if (loading) return;

        const formData = new FormData();
        formData.append("role", "DOCTOR");
        formData.append("speciality", data.speciality);
        formData.append("experience", data.experience.toString());
        formData.append("credentialUrl", data.credentialUrl);
        formData.append("description", data.description);

        await submitUserRole(formData);
    };

    // Role selection screen
    if (step === "choose-role") {
        return (
            <RoleSelection
                handlePatientSelection={handlePatientSelection}
                setStep={setStep}
                loading={loading}
            />
        )
    }

    //if selected doctor || doctor registration form
    if (step === "doctor-form") {
        return (
            <Card className='border-emerald-900/20'>
                <CardContent className='pt-6'>
                    <div className='mb-6'>
                        <CardTitle className='text-xl font-semibold text-white mb-2'>Complete your Doctor Profile</CardTitle>
                        <CardDescription className='mt-4'>
                            Please Provide you professional Details.
                        </CardDescription>
                    </div>
                    <form onSubmit={handleSubmit(onDoctorSubmit)} className='space-y-6'>
                        <div className='space-y-2'>
                            <Label htmlFor="speciality">Medical Speciality</Label>
                            <Select onValueChange={(value) => setValue("speciality", value)}>
                                <SelectTrigger id="speciality">
                                    <SelectValue placeholder="Select a speciality" />
                                </SelectTrigger>
                                <SelectContent>
                                    {SPECIALITIES.map((spec) => {
                                        return (
                                            <SelectItem key={spec.name} value={spec.name}>
                                                <div className="flex items-center gap-2">
                                                    {spec.icon}
                                                    <span>{spec.name}</span>
                                                </div>
                                            </SelectItem>
                                        )
                                    })}
                                </SelectContent>
                            </Select>
                            {errors.speciality && (
                                <p className="text-red-500 text-sm mt-2">
                                    {errors.speciality.message}
                                </p>
                            )}

                        </div>

                        <div className='space-y-2'>
                            <Label htmlFor="experience">Experience</Label>
                            <Input
                                id="experience"
                                type="number"
                                placeholder='e.g. 3'
                                {...register("experience", { valueAsNumber: true })}
                            />
                            {errors.experience && (
                                <p className="text-red-500 text-sm mt-2">
                                    {errors.experience.message}
                                </p>
                            )}
                        </div>

                        <div className='space-y-2'>
                            <Label htmlFor="credentialUrl">Link to your Credential Document</Label>
                            <Input
                                id="credentialUrl"
                                type="url"
                                placeholder='e.g. https://example.com/document.pdf'
                                {...register("credentialUrl")}
                            />
                            {errors.credentialUrl && (
                                <p className="text-red-500 text-sm mt-2">
                                    {errors.credentialUrl.message}
                                </p>
                            )}
                            <p className="text-muted-foreground text-sm mt-2">
                                Provide a link to your medical degree document.
                            </p>
                        </div>

                        <div className='space-y-2'>
                            <Label htmlFor="description">Description</Label>
                            <Textarea
                                id="description"
                                {...register("description")}
                                placeholder='e.g. I am a doctor with 3 years of experience in cardiology....'
                            />
                            {errors.description && (
                                <p className="text-red-500 text-sm mt-2">
                                    {errors.description.message}
                                </p>
                            )}
                            <p className="text-muted-foreground text-sm mt-2">
                                Provide a brief description of your experience and qualifications.
                            </p>
                        </div>
                        <div className='pt-2 flex justify-between items-center'>
                            <Button
                                className='bg-emerald-900/30'
                                type='button'
                                variant="outline"
                                onClick={() => setStep("choose-role")}
                            >Back</Button>
                            <Button
                                className="bg-emerald-600 hover:bg-emerald-700"
                                type='submit'
                                disabled={loading}
                            >
                                {loading ? (<>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Submitting ...
                                </>
                                ) : (
                                    " Submit for Verification"
                                )}
                            </Button>
                        </div>

                    </form>

                </CardContent>
            </Card>
        )
    }

    return (
        <div>OnboardingPage</div>
    )
}

export default OnboardingPage