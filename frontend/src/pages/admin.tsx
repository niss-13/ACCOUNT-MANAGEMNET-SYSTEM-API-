
import { useEffect, useState } from "react";
import API from "../services/api";
import axios from "axios";
import { NavLink, useNavigate } from "react-router-dom";

interface AdminUser {
    id: number;
    full_name: string;
    email: string;
    role: string;
    is_active: boolean;
    created_at: string;
    account_number: string | null;
    balance: string | number | null;
    currency: string | null;
}

function Admin() {
    const navigate = useNavigate();

    const [users, setUsers] = useState<AdminUser[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    // Fetch all users
    const fetchUsers = async () => {
        try {
            const response = await API.get<AdminUser[]>("/admin/users");
            setUsers(response.data);
            setError("");
        } catch (err: unknown) {
            console.error("Admin fetch error:", err);

            if (axios.isAxiosError(err)) {
                if (err.response?.status === 403) {
                    setError("Access denied. Only administrators can access this page.");
                } else if (err.response?.status === 401) {
                    setError("Please log in to continue.");
                } else {
                    setError("Unable to load users.");
                }
            } else {
                setError("Something went wrong.");
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    // Activate or deactivate a user
    const handleUserStatus = async (userId: number, isActive: boolean) => {
        try {
            setMessage("");
            setError("");

            const endpoint = isActive
                ? `/admin/users/${userId}/deactivate`
                : `/admin/users/${userId}/reactivate`;

            const response = await API.put(endpoint);

            setMessage(response.data.message);

            // Refresh the user list
            await fetchUsers();

        } catch (err: unknown) {
            console.error("User status update error:", err);

            if (axios.isAxiosError(err)) {
                setError(
                    err.response?.data?.detail ||
                    "Unable to update user status."
                );
            } else {
                setError("Something went wrong.");
            }
        }
    };

    // Logout
    const handleLogout = () => {
        localStorage.removeItem("access_token");
        navigate("/");
    };

    return (
        <div className="dashboard-layout">

            {/* SIDEBAR */}
            <aside className="sidebar">
                <h2>MyBank</h2>

                <nav>
                    <NavLink to="/admin" className={({ isActive }) => isActive ? "active" : ""}>
                        Admin Dashboard
                    </NavLink>

                    <NavLink to="/dashboard">
                        User Dashboard
                    </NavLink>
                </nav>

                <button onClick={handleLogout}>
                    Logout
                </button>
            </aside>

            {/* MAIN CONTENT */}
            <main className="page-content">

                <header className="dashboard-header">
                    <h1>Admin Dashboard</h1>
                    <p>Manage registered users and their accounts.</p>
                </header>

                {/* SUMMARY */}
                {!loading && !error && (
                    <div className="page-card">
                        <h3>Total Registered Users</h3>
                        <h2>{users.length}</h2>
                    </div>
                )}

                {/* FEEDBACK */}
                {message && (
                    <p className="success-message">{message}</p>
                )}

                {error && (
                    <p className="error-message">{error}</p>
                )}

                {/* USER TABLE */}
                <div className="page-card">
                    <h3>Registered Users</h3>

                    {loading ? (
                        <p>Loading users...</p>
                    ) : !error && users.length === 0 ? (
                        <p>No registered users found.</p>
                    ) : !error && (
                        <div className="transaction-table-wrapper">
                            <table className="transaction-table">
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Name</th>
                                        <th>Email</th>
                                        <th>Role</th>
                                        <th>Account Number</th>
                                        <th>Balance</th>
                                        <th>Status</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {users.map((user) => (
                                        <tr key={user.id}>
                                            <td>{user.id}</td>
                                            <td>{user.full_name}</td>
                                            <td>{user.email}</td>
                                            <td>{user.role}</td>
                                            <td>{user.account_number || "No account"}</td>
                                            <td>
                                                {user.balance !== null
                                                    ? `${user.currency} ${Number(user.balance).toLocaleString("en-IN", {
                                                        minimumFractionDigits: 2
                                                    })}`
                                                    : "N/A"}
                                            </td>
                                            <td>
                                                {user.is_active ? "Active" : "Inactive"}
                                            </td>
                                            <td>
                                                {user.role.toLowerCase() === "admin" ? (
                                                    "Admin"
                                                ) : (
                                                    <button
                                                        onClick={() => handleUserStatus(user.id, user.is_active)}
                                                    >
                                                        {user.is_active ? "Deactivate" : "Reactivate"}
                                                    </button>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>

            </main>
        </div>
    );
}

export default Admin;
