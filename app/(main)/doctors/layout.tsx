export const metadata = {
    title: "Find Doctors - MediMeet",
    description: "Browse and book appointments with top healthcare providers",
}
const DoctorsLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className="container mx-auto  px-4 py-12">
            {children}
        </div>
    )
}

export default DoctorsLayout