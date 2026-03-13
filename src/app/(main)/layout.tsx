import Footer from "@/components/layout/fixed/footer";
import Header from "@/components/layout/fixed/header-server";

export default function MainLayout({children}: { children: React.ReactNode }) {
    return (
        <>
            <Header/>
            <div className="min-h-screen pt-10 md:pt-12 px-4">
                {children}
            </div>
            <Footer/>
        </>
    );
}