'use client';

import React from 'react';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Check, ExternalLink, FileText, Medal, X } from 'lucide-react';
import { format } from 'date-fns';
import { BarLoader } from "react-spinners";
import { User } from '@/lib/generated/prisma';

interface DoctorVerificationDialogProps {
    selectedDoctor: User | null;
    isOpen: boolean;
    onClose: () => void;
    onStatusUpdate: (doctorId: string, status: string) => void;
    loading: boolean;
}

const DoctorVerificationDialog: React.FC<DoctorVerificationDialogProps> = ({
    selectedDoctor,
    isOpen,
    onClose,
    onStatusUpdate,
    loading,
}) => {
    if (!selectedDoctor) return null;

    return (
        <Dialog open={!!isOpen} onOpenChange={(open) => !open && onClose()}>
            <DialogContent className='bg-muted/90 border-emerald-900/20 max-w-2xl'>
                <DialogHeader>
                    <DialogTitle className='text-emerald-400'>Doctor Verification</DialogTitle>
                    <DialogDescription className='text-gray-400'>
                        Reviewing details for {selectedDoctor.name}.
                    </DialogDescription>
                </DialogHeader>
                <div className='space-y-6 py-4'>
                    {/* Doctor info */}
                    <div className='flex flex-col md:flex-row gap-6'>
                        <div className='space-y-1 flex-1'>
                            <h4 className='text-sm font-medium text-muted-foreground'>
                                Full Name
                            </h4>
                            <p>
                                {selectedDoctor.name}
                            </p>
                        </div>
                        <div className='space-y-1 flex-1'>
                            <h4 className='text-sm font-medium text-muted-foreground'>
                                Email
                            </h4>
                            <p>
                                {selectedDoctor.email}
                            </p>
                        </div>
                        <div className='space-y-1 flex-1'>
                            <h4 className='text-sm font-medium text-muted-foreground'>
                                Application Date
                            </h4>
                            <p>
                                {format(new Date(selectedDoctor.createdAt), "PPP")}
                            </p>
                        </div>
                    </div>
                    <Separator className='bg-emerald-900/20' />
                    {/* professional details */}
                    <div>
                        <div className="flex items-center gap-2 mb-4">
                            <Medal className='h-5 w-5 text-emerald-400' />
                            <h3 className='text-white font-medium'>
                                Professional Informations
                            </h3>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-6">
                            <div className="space-y-1">
                                <h4 className="text-sm font-medium text-muted-foreground">
                                    Specialty
                                </h4>
                                <p className="text-white">{selectedDoctor.speciality}</p>
                            </div>

                            <div className="space-y-1">
                                <h4 className="text-sm font-medium text-muted-foreground">
                                    Years of Experience
                                </h4>
                                <p className="text-white">
                                    {selectedDoctor.experience} years
                                </p>
                            </div>

                            <div className="space-y-1 col-span-2">
                                <h4 className="text-sm font-medium text-muted-foreground">
                                    Credentials
                                </h4>
                                <div className="flex items-center">
                                    <a
                                        href={selectedDoctor.credentialUrl || undefined}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-emerald-400 hover:text-emerald-300 flex items-center"
                                    >
                                        View Credentials
                                        <ExternalLink className="h-4 w-4 ml-1" />
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                    <Separator className="bg-emerald-900/20" />

                    {/* Description */}
                    <div className="space-y-2">
                        <div className="flex items-center gap-2">
                            <FileText className="h-5 w-5 text-emerald-400" />
                            <h3 className="text-white font-medium">
                                Service Description
                            </h3>
                        </div>
                        <p className="text-muted-foreground whitespace-pre-line">
                            {selectedDoctor.description}
                        </p>
                    </div>
                </div>

                {loading && <BarLoader width={"100%"} color="#36d7b7" />}

                <DialogFooter className="flex sm:justify-between gap-4 sm:gap-0">
                    <Button
                        variant="destructive"
                        onClick={() =>
                            onStatusUpdate(selectedDoctor.id, "REJECTED")
                        }
                        disabled={loading}
                        className="bg-red-600 hover:bg-red-700 w-full sm:w-auto"
                    >
                        <X className="mr-2 h-4 w-4" />
                        Reject
                    </Button>
                    <Button
                        onClick={() =>
                            onStatusUpdate(selectedDoctor.id, "VERIFIED")
                        }
                        disabled={loading}
                        className="bg-emerald-600 hover:bg-emerald-700 w-full sm:w-auto"
                    >
                        <Check className="mr-2 h-4 w-4" />
                        Approve
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};

export default DoctorVerificationDialog;
