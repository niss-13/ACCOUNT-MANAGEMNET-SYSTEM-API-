
import { NavLink, useNavigate } from "react-router-dom";
import {
    LayoutDashboard,
    ReceiptText,
    ArrowLeftRight,
    UserRound,
    ShieldCheck,
    LogOut
} from "lucide-react";

interface SidebarProps {
    isAdmin?: boolean;
}

function Sidebar({ isAdmin = false }: SidebarProps) {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("access_token");
        navigate("/");
    };

    return (
        <aside className="sidebar">
            <h2>Bank-Manage</h2>

            <nav>
                <NavLink to="/dashboard">
                    <LayoutDashboard size={19} />
                    Dashboard
                </NavLink>

                <NavLink to="/transactions">
                    <ReceiptText size={19} />
                    Transactions
                </NavLink>

                <NavLink to="/transfer">
                    <ArrowLeftRight size={19} />
                    Transfer
                </NavLink>

                <NavLink to="/profile">
                    <UserRound size={19} />
                    Profile Settings
                </NavLink>

                {isAdmin && (
                    <NavLink to="/admin">
                        <ShieldCheck size={19} />
                        Admin Dashboard
                    </NavLink>
                )}
            </nav>

            <button onClick={handleLogout}>
                <LogOut size={19} />
                Logout
            </button>
        </aside>
    );
}

export default Sidebar;
