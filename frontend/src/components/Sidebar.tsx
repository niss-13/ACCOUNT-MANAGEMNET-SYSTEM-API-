
import { NavLink, useNavigate } from "react-router-dom";
import {
    LayoutDashboard,
    ReceiptText,
    ArrowLeftRight,
    UserRound,
    ShieldCheck,
    LogOut,
    Wallet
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

            {/* Brand */}
            <div className="sidebar-brand">
                <div className="brand-icon">
                    <Wallet size={23} />
                </div>

                <div className="brand-text">
                    <h2>Bank<span>Manage</span></h2>
                    <p>PERSONAL BANKING</p>
                </div>
            </div>

            {/* Navigation */}
            <div className="sidebar-section">
                <p className="sidebar-label">MENU</p>

                <nav className="sidebar-nav">

                    <NavLink to="/dashboard" className={({ isActive }) =>
                        isActive ? "sidebar-link active" : "sidebar-link"
                    }>
                        <LayoutDashboard size={19} />
                        <span>Dashboard</span>
                    </NavLink>

                    <NavLink to="/transactions" className={({ isActive }) =>
                        isActive ? "sidebar-link active" : "sidebar-link"
                    }>
                        <ReceiptText size={19} />
                        <span>Transactions</span>
                    </NavLink>

                    <NavLink to="/transfer" className={({ isActive }) =>
                        isActive ? "sidebar-link active" : "sidebar-link"
                    }>
                        <ArrowLeftRight size={19} />
                        <span>Transfer Money</span>
                    </NavLink>

                    <NavLink to="/profile" className={({ isActive }) =>
                        isActive ? "sidebar-link active" : "sidebar-link"
                    }>
                        <UserRound size={19} />
                        <span>Profile Settings</span>
                    </NavLink>

                    {isAdmin && (
                        <NavLink to="/admin" className={({ isActive }) =>
                            isActive ? "sidebar-link active" : "sidebar-link"
                        }>
                            <ShieldCheck size={19} />
                            <span>Admin Dashboard</span>
                        </NavLink>
                    )}

                </nav>
            </div>

            {/* Bottom section */}
            <div className="sidebar-bottom">
                <div className="sidebar-divider"></div>

                <button className="sidebar-logout" onClick={handleLogout}>
                    <LogOut size={19} />
                    <span>Logout</span>
                </button>

                <p className="sidebar-version">BankManage · Secure Banking</p>
            </div>

        </aside>
    );
}

export default Sidebar;
