
import { useEffect, useState } from "react";
import axios from "axios";
import API from "../services/api";
import Sidebar from "../components/Sidebar";

interface User {
    full_name: string;
    email: string;
}

function Profile() {
    const [user, setUser] = useState<User | null>(null);

    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");

    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");

    const [profileMessage, setProfileMessage] = useState("");
    const [passwordMessage, setPasswordMessage] = useState("");

    const [profileMessageType, setProfileMessageType] =
        useState<"success" | "error" | "">("");

    const [passwordMessageType, setPasswordMessageType] =
        useState<"success" | "error" | "">("");

    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const response = await API.get<User>("/users/me");

            setUser(response.data);
            setFullName(response.data.full_name);
            setEmail(response.data.email);
        } catch (error) {
            console.error("Profile loading error:", error);
        }
    };

    const handleProfileUpdate = async () => {
        setProfileMessage("");

        if (!fullName.trim() || !email.trim()) {
            setProfileMessage("Name and email cannot be empty.");
            setProfileMessageType("error");
            return;
        }

        setLoading(true);

        try {
            const response = await API.put<User>("/users/me", {
                full_name: fullName.trim(),
                email: email.trim()
            });

            setUser(response.data);
            setProfileMessage("Profile updated successfully!");
            setProfileMessageType("success");

        } catch (error: unknown) {
            if (axios.isAxiosError(error)) {
                setProfileMessage(
                    error.response?.data?.detail || "Unable to update profile."
                );
            } else {
                setProfileMessage("Something went wrong.");
            }

            setProfileMessageType("error");
        } finally {
            setLoading(false);
        }
    };

    const handlePasswordChange = async () => {
        setPasswordMessage("");

        if (!currentPassword || !newPassword) {
            setPasswordMessage("Please enter both passwords.");
            setPasswordMessageType("error");
            return;
        }

        if (newPassword.length < 8) {
            setPasswordMessage("New password must contain at least 8 characters.");
            setPasswordMessageType("error");
            return;
        }

        setLoading(true);

        try {
            await API.put("/users/change-password", {
                current_password: currentPassword,
                new_password: newPassword
            });

            setCurrentPassword("");
            setNewPassword("");

            setPasswordMessage("Password changed successfully!");
            setPasswordMessageType("success");

        } catch (error: unknown) {
            if (axios.isAxiosError(error)) {
                setPasswordMessage(
                    error.response?.data?.detail || "Unable to change password."
                );
            } else {
                setPasswordMessage("Something went wrong.");
            }

            setPasswordMessageType("error");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="dashboard-layout">

            <Sidebar />

            <main className="page-content">

                <div className="dashboard-header">
                    <h1>Profile Settings</h1>
                    <p>Manage your personal information and password.</p>
                </div>

                {/* PERSONAL INFORMATION */}

                <div className="page-card">
                    <h2>Personal Information</h2>

                    {user && (
                        <>
                            <label>Full Name</label>
                            <input
                                type="text"
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                                disabled={loading}
                            />

                            <label>Email Address</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                disabled={loading}
                            />

                            {profileMessage && (
                                <p className={
                                    profileMessageType === "success"
                                        ? "success-message"
                                        : "error-message"
                                }>
                                    {profileMessage}
                                </p>
                            )}

                            <button onClick={handleProfileUpdate} disabled={loading}>
                                {loading ? "Updating..." : "Update Profile"}
                            </button>
                        </>
                    )}
                </div>

                {/* CHANGE PASSWORD */}

                <div className="page-card">
                    <h2>Change Password</h2>

                    <label>Current Password</label>
                    <input
                        type="password"
                        placeholder="Enter current password"
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        disabled={loading}
                    />

                    <label>New Password</label>
                    <input
                        type="password"
                        placeholder="Enter new password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        disabled={loading}
                    />

                    {passwordMessage && (
                        <p className={
                            passwordMessageType === "success"
                                ? "success-message"
                                : "error-message"
                        }>
                            {passwordMessage}
                        </p>
                    )}

                    <button onClick={handlePasswordChange} disabled={loading}>
                        {loading ? "Please wait..." : "Change Password"}
                    </button>
                </div>

            </main>
        </div>
    );
}

export default Profile;
