'use client'
import React, { useEffect } from 'react';
import { toast } from "sonner";
import useFetch from '@/hooks/use-fetch';
import { updateDoctorsStatus } from '@/actions/admin';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { User } from '@/lib/generated/prisma';
import DoctorCard from './DoctorCard';
import DoctorVerificationDialog from './DoctorVerificationDialog';

const PendingDoctors = ({ doctors }: { doctors: User[] }) => {
    const [selectedDoctor, setSelectedDoctor] = React.useState<User | null>(null)

    const { data, loading, fn: submitStatusUpdate } = useFetch(updateDoctorsStatus)

    const handleViewDetails = (doctor: User) => {
        setSelectedDoctor(doctor);
    }
    const handleCloseDialog = () => {
        setSelectedDoctor(null);
    };
    const handleUpdateStatus = async (doctorId: string, status: string) => {
        if (loading) return;
        const formData = new FormData();
        formData.append('doctorId', doctorId);
        formData.append('status', status);

        const result = await submitStatusUpdate(formData);
        if (result?.success) {
            toast.success(`Doctor ${status === 'VERIFIED' ? 'Approved' : 'Rejected'} successfully`);
            setSelectedDoctor(null);
        }
    }
    useEffect(() => {
        if (data && data?.success) {
            handleCloseDialog();
        }
    }, [data]);

    return (
        <div>
            <Card className='bg-muted/20 border-emerald-900/20'>
                <CardHeader>
                    <CardTitle className='text-xl font-bold text-white'>
                        Pending Doctors Verifications
                    </CardTitle>
                    <CardDescription>
                        Review and approve doctor applications
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {doctors.length === 0 ? (
                        <div className='text-center py-8 text-muted-foreground'>No pending Verification request at this time.</div>
                    ) : (
                        <div className='space-y-4'>
                            {doctors.map((doctor) => (
                                <DoctorCard
                                    key={doctor.id}
                                    doctor={doctor}
                                    onViewDetails={handleViewDetails}
                                />
                            ))}
                        </div>
                    )}

                </CardContent>
            </Card>
            <DoctorVerificationDialog
                selectedDoctor={selectedDoctor}
                isOpen={!!selectedDoctor}
                onClose={handleCloseDialog}
                onStatusUpdate={handleUpdateStatus}
                loading={loading}
            />
        </div >
    )
}

export default PendingDoctors