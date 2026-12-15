
import { useState } from "react";
import type { FormEvent } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import axios from "axios";
import API from "../services/api";

function Transfer() {
    const navigate = useNavigate();

    const [receiverAccount, setReceiverAccount] = useState("");
    const [amount, setAmount] = useState("");
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleTransfer = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        setMessage("");
        setError("");

        if (!/^\d{12}$/.test(receiverAccount)) {
            setError("Please enter a valid 12-digit account number.");
            return;
        }

        if (Number(amount) <= 0 || !Number.isFinite(Number(amount))) {
            setError("Please enter a valid amount.");
            return;
        }

        try {
            setLoading(true);

            const response = await API.post("/accounts/transfer", {
                receiver_account_number: receiverAccount,
                amount: Number(amount),
            });

            setMessage(response.data.message || "Transfer completed successfully.");

            setReceiverAccount("");
            setAmount("");
        } catch (err: unknown) {
            if (axios.isAxiosError(err)) {
                setError(
                    err.response?.data?.detail || "Transfer failed. Please try again."
                );
            } else {
                setError("Something went wrong.");
            }
        } finally {
            setLoading(false);
        }
    };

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
                    <NavLink
                        to="/dashboard"
                        className={({ isActive }) => isActive ? "active" : ""}
                    >
                        Dashboard
                    </NavLink>

                    <NavLink
                        to="/transactions"
                        className={({ isActive }) => isActive ? "active" : ""}
                    >
                        Transactions
                    </NavLink>

                    <NavLink
                        to="/transfer"
                        className={({ isActive }) => isActive ? "active" : ""}
                    >
                        Transfer
                    </NavLink>
                </nav>

                <button onClick={handleLogout}>Logout</button>
            </aside>


            {/* MAIN CONTENT */}

            <main className="page-content">

                <div className="dashboard-header">
                    <h1>Transfer Money</h1>
                    <p>Send money securely to another account.</p>
                </div>

                <div className="page-card">
                    <h2>Make a Transfer</h2>

                    <form onSubmit={handleTransfer}>

                        <label htmlFor="receiverAccount">
                            Receiver Account Number
                        </label>

                        <input
                            id="receiverAccount"
                            type="text"
                            value={receiverAccount}
                            onChange={(e) => setReceiverAccount(e.target.value)}
                            placeholder="Enter 12-digit account number"
                            maxLength={12}
                            required
                        />

                        <label htmlFor="amount">
                            Transfer Amount (INR)
                        </label>

                        <input
                            id="amount"
                            type="number"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            placeholder="Enter amount"
                            min="0.01"
                            step="0.01"
                            required
                        />

                        {error && <p className="error-message">{error}</p>}

                        {message && <p className="success-message">{message}</p>}

                        <button type="submit" disabled={loading}>
                            {loading ? "Processing..." : "Transfer Money"}
                        </button>

                    </form>
                </div>

            </main>
        </div>
    );
}

export default Transfer;
