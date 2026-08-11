import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
// remove this
import MobileBottomNav from "../components/MobileBottomNav";


const MainLayout = () => {
    return (
        <div className="min-h-screen flex flex-col">
            <header>
                <Navbar />
            </header>

            <main className="flex-1">
                <Outlet />
            </main>

            {/* bootom nav fix */}

            <MobileBottomNav />

            <Footer />
        </div>
    );
};

export default MainLayout;