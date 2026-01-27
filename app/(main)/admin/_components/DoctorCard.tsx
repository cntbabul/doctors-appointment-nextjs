'use client';

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { User as UserIcon } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { User } from '@/lib/generated/prisma';

interface DoctorCardProps {
    doctor: User;
    onViewDetails: (doctor: User) => void;
}

const DoctorCard: React.FC<DoctorCardProps> = ({ doctor, onViewDetails }) => {
    return (
        <Card
            className='bg-background border-emerald-900/20 hover:border-emerald-700/30 transition-all'
        >
            <CardContent className='px-4'>
                <div className='flex items-center justify-between gap-4'>
                    <div className='flex items-center gap-4'>
                        <div className='bg-muted/20 rounded-full p-2'>
                            <UserIcon className='h-5 w-5 text-emerald-400' />
                        </div>
                        <div>
                            <h3 className='font-medium text-white'>
                                {doctor.name}
                            </h3>
                            <p className='text-sm text-muted-foreground'>
                                {doctor.speciality} | {doctor.experience} years of experience.
                            </p>
                        </div>
                    </div>

                    <div className='flex items-center gap-2'>
                        <Badge variant="outline" className='bg-amber-900/20 text-amber-400'>
                            Pending
                        </Badge>
                        <Button
                            onClick={() => onViewDetails(doctor)}
                            variant='outline'
                            size="sm"
                            className='border-emerald-900/30 hover:bg-muted/80'
                        >
                            View Details
                        </Button>
                    </div>

                </div>
            </CardContent>
        </Card>
    );
};

export default DoctorCard;
