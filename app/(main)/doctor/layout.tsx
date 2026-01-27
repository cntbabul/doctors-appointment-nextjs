import { PageHeader } from '@/components/page-header'
import { Stethoscope } from 'lucide-react'
import React from 'react'

export const metadata = {
    title: "Doctor Dashboard",
    description: "Doctor Dashboard",
}

const DoctorDashboardLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className='container mx-auto px-4 py-8' >
            <PageHeader
                title="Doctor Dashboard"
                icon={< Stethoscope />}
                backLink="/"
                backLabel="Back to Home"
            />
            {children}
        </div>
    )
}

export default DoctorDashboardLayout
