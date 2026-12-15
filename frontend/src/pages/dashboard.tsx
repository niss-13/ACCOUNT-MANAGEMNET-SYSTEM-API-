
import { useEffect, useState } from "react";
import API from "../services/api";
import axios from "axios";
import Sidebar from "../components/Sidebar";

// User data type
interface User {
    full_name: string;
    email: string;
    role: string;
}

// Account data type
interface Account {
    account_number: string;
    balance: string | number;
    currency: string;
}

function Dashboard() {
    const [user, setUser] = useState<User | null>(null);
    const [account, setAccount] = useState<Account | null>(null);

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    const [showDetails, setShowDetails] = useState(false);
    const [showDeposit, setShowDeposit] = useState(false);
    const [showWithdraw, setShowWithdraw] = useState(false);

    const [depositAmount, setDepositAmount] = useState("");
    const [withdrawAmount, setWithdrawAmount] = useState("");

    const [message, setMessage] = useState("");
    const [messageType, setMessageType] = useState<"success" | "error" | "">("");

    const [depositLoading, setDepositLoading] = useState(false);
    const [withdrawLoading, setWithdrawLoading] = useState(false);

    // Fetch user and account details
    useEffect(() => {
        const fetchUser = async () => {
            try {
                const response = await API.get<User>("/users/me");
                setUser(response.data);

                const accountResponse = await API.get<Account>("/accounts/me");
                setAccount(accountResponse.data);

            } catch (err: unknown) {
                console.error("Dashboard fetch error:", err);
                setError("Unable to load dashboard details.");
            } finally {
                setLoading(false);
            }
        };

        fetchUser();
    }, []);

    // Handle deposit
    const handleDeposit = async () => {
        if (depositLoading) return;

        const amount = Number(depositAmount);

        if (!Number.isFinite(amount) || amount <= 0) {
            setMessage("Please enter a valid amount.");
            setMessageType("error");
            return;
        }

        setDepositLoading(true);
        setMessage("");

        try {
            const response = await API.post<Account>(
                "/accounts/deposit",
                { amount }
            );

            setAccount(response.data);
            setDepositAmount("");
            setMessage("Money deposited successfully!");
            setMessageType("success");

        } catch (err: unknown) {
            console.error("Deposit error:", err);

            if (axios.isAxiosError(err)) {
                setMessage(
                    err.response?.data?.detail ||
                    "Deposit failed. Please try again."
                );
            } else {
                setMessage("Something went wrong. Please try again.");
            }

            setMessageType("error");

        } finally {
            setDepositLoading(false);
        }
    };

    // Handle withdrawal
    const handleWithdraw = async () => {
        if (withdrawLoading) return;

        const amount = Number(withdrawAmount);

        if (!Number.isFinite(amount) || amount <= 0) {
            setMessage("Please enter a valid amount.");
            setMessageType("error");
            return;
        }

        setWithdrawLoading(true);
        setMessage("");

        try {
            const response = await API.post<Account>(
                "/accounts/withdraw",
                { amount }
            );

            setAccount(response.data);
            setWithdrawAmount("");
            setMessage("Withdrawal successful!");
            setMessageType("success");

        } catch (err: unknown) {
            console.error("Withdrawal error:", err);

            if (axios.isAxiosError(err)) {
                setMessage(
                    err.response?.data?.detail ||
                    "Withdrawal failed. Please try again."
                );
            } else {
                setMessage("Something went wrong. Please try again.");
            }

            setMessageType("error");

        } finally {
            setWithdrawLoading(false);
        }
    };

    if (loading) {
        return <p>Loading Dashboard...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    if (!user) {
        return <p>Unable to load user details.</p>;
    }

    return (
        <div className="dashboard-layout">

            {/* SIDEBAR */}
            <Sidebar
                isAdmin={user.role.toLowerCase() === "admin"}
            />

            {/* MAIN CONTENT */}
            <main className="dashboard-main">

                <header className="dashboard-header">
                    <div>
                        <h1>Welcome, {user.full_name}!</h1>
                        <p>Here's your account overview.</p>
                    </div>
                </header>

                {/* ACCOUNT SUMMARY */}
                {account && (
                    <section className="account-summary">

                        <div className="balance-card">
                            <p>Available Balance</p>

                            <button
                                className="visibility-button"
                                onClick={() => setShowDetails(!showDetails)}
                            >
                                {showDetails ? "Hide Details" : "Show Details"}
                            </button>

                            <h2>
                                {showDetails
                                    ? `${account.currency} ${Number(account.balance).toLocaleString("en-IN", {
                                        minimumFractionDigits: 2
                                    })}`
                                    : "••••••••"}
                            </h2>

                            <p>
                                Account Number: {showDetails
                                    ? account.account_number
                                    : "••••••••••••"}
                            </p>
                        </div>

                        <div className="details-card">
                            <h3>Account Information</h3>
                            <p>Name: {user.full_name}</p>
                            <p>Email: {user.email}</p>
                            <p>Currency: {account.currency}</p>
                        </div>

                    </section>
                )}

                {/* ACCOUNT ACTIONS */}
                <div className="account-actions">

                    <button
                        onClick={() => {
                            setShowDeposit(true);
                            setShowWithdraw(false);
                            setMessage("");
                            setMessageType("");
                        }}
                    >
                        Deposit
                    </button>

                    <button
                        onClick={() => {
                            setShowWithdraw(true);
                            setShowDeposit(false);
                            setMessage("");
                            setMessageType("");
                        }}
                    >
                        Withdraw
                    </button>

                </div>

                {/* DEPOSIT FORM */}
                {showDeposit && (
                    <div className="deposit-form">
                        <h3>Deposit Money</h3>

                        <input
                            type="number"
                            min="0.01"
                            step="0.01"
                            placeholder="Enter amount"
                            value={depositAmount}
                            disabled={depositLoading}
                            onChange={(e) => setDepositAmount(e.target.value)}
                        />

                        <button onClick={handleDeposit} disabled={depositLoading}>
                            {depositLoading ? "Processing..." : "Deposit"}
                        </button>

                        <button
                            disabled={depositLoading}
                            onClick={() => {
                                setShowDeposit(false);
                                setDepositAmount("");
                                setMessage("");
                                setMessageType("");
                            }}
                        >
                            Cancel
                        </button>

                        {message && (
                            <p className={messageType === "success" ? "success-message" : "error-message"}>
                                {message}
                            </p>
                        )}
                    </div>
                )}

                {/* WITHDRAW FORM */}
                {showWithdraw && (
                    <div className="deposit-form">
                        <h3>Withdraw Money</h3>

                        <input
                            type="number"
                            min="0.01"
                            step="0.01"
                            placeholder="Enter amount"
                            value={withdrawAmount}
                            disabled={withdrawLoading}
                            onChange={(e) => setWithdrawAmount(e.target.value)}
                        />

                        <button onClick={handleWithdraw} disabled={withdrawLoading}>
                            {withdrawLoading ? "Processing..." : "Withdraw"}
                        </button>

                        <button
                            disabled={withdrawLoading}
                            onClick={() => {
                                setShowWithdraw(false);
                                setWithdrawAmount("");
                                setMessage("");
                                setMessageType("");
                            }}
                        >
                            Cancel
                        </button>

                        {message && (
                            <p className={messageType === "success" ? "success-message" : "error-message"}>
                                {message}
                            </p>
                        )}
                    </div>
                )}

            </main>
        </div>
    );
}

export default Dashboard;
