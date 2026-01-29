import { PageHeader } from '@/components/page-header'
import { Stethoscope } from 'lucide-react'
import React from 'react'

export const metadata = {
    title: "Doctor Dashboard",
    description: "Doctor Dashboard",
}

const DoctorDashboardLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <>
            {children}
        </>
    )
}

export default DoctorDashboardLayout
