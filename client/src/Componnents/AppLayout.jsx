import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar‏.jsx";
import "../CSS/Layout.css"; 

export default function AppLayout() {
    return (
        <div className="app-container">
            <Sidebar />
            <main className="main-content">
                <Outlet />
            </main>
        </div>
    );
}
