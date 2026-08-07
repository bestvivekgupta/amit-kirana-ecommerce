import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

const MainLayout = () => {
    return (
        <div className="min-h-screen flex flex-col">
            <header>
                <Navbar />
            </header>

            <main className="flex-1">
                <Outlet />
            </main>

            <footer>
                {/* Footer */}
            </footer>
        </div>
    );
};

export default MainLayout;