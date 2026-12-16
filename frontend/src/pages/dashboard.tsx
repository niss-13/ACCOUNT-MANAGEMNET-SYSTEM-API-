
import { useEffect, useState } from "react";
import API from "../services/api";
import axios from "axios";
import Sidebar from "../components/Sidebar";
import {
    Eye,
    EyeOff,
    Wallet,
    ArrowDownLeft,
    ArrowUpRight,
    UserRound,
    Mail,
    ShieldCheck,
    X
} from "lucide-react";

interface User {
    full_name: string;
    email: string;
    role: string;
}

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

    // Format account balance
    const formatBalance = (balance: string | number) => {
        return Number(balance).toLocaleString("en-IN", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    };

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

    // Close both forms and clear messages
    const closeForms = () => {
        setShowDeposit(false);
        setShowWithdraw(false);
        setDepositAmount("");
        setWithdrawAmount("");
        setMessage("");
        setMessageType("");
    };

    if (loading) {
        return (
            <div className="dashboard-state">
                <div className="loading-spinner"></div>
                <p>Loading your dashboard...</p>
            </div>
        );
    }

    if (error || !user) {
        return (
            <div className="dashboard-state">
                <p>{error || "Unable to load user details."}</p>
            </div>
        );
    }

    return (
        <div className="dashboard-layout">

            <Sidebar isAdmin={user.role.toLowerCase() === "admin"} />

            <main className="dashboard-main">

                {/* HEADER */}
                <header className="dashboard-header">
                    <div>
                        <p className="dashboard-eyebrow">YOUR FINANCIAL SPACE</p>
                        <h1>Welcome back, {user.full_name.split(" ")[0]}!</h1>
                        <p className="dashboard-subtitle">
                            Here's what's happening with your account today.
                        </p>
                    </div>

                    <div className="dashboard-user-badge">
                        <div className="dashboard-user-avatar">
                            <UserRound size={20} />
                        </div>
                        <div>
                            <strong>{user.full_name}</strong>
                            <span>{user.role}</span>
                        </div>
                    </div>
                </header>

                {/* BALANCE AND ACCOUNT INFORMATION */}
                {account && (
                    <section className="dashboard-overview">

                        {/* BALANCE CARD */}
                        <div className="balance-card">
                            <div className="balance-card-top">
                                <div className="balance-card-label">
                                    <div className="balance-icon">
                                        <Wallet size={20} />
                                    </div>
                                    <span>Available Balance</span>
                                </div>

                                <span className="account-status">
                                    <span className="status-dot"></span>
                                    Active Account
                                </span>
                            </div>

                            <div className="balance-amount">
                                <span>{account.currency}</span>
                                <h2>
                                    {showDetails
                                        ? formatBalance(account.balance)
                                        : "••••••••"}
                                </h2>
                            </div>

                            <div className="balance-card-bottom">
                                <div>
                                    <span className="balance-caption">ACCOUNT NUMBER</span>
                                    <p>
                                        {showDetails
                                            ? account.account_number
                                            : "•••• •••• ••••"}
                                    </p>
                                </div>

                                <button
                                    className="balance-visibility"
                                    onClick={() => setShowDetails(!showDetails)}
                                    aria-label={showDetails ? "Hide account details" : "Show account details"}
                                >
                                    {showDetails ? <EyeOff size={17} /> : <Eye size={17} />}
                                    {showDetails ? "Hide" : "Show"}
                                </button>
                            </div>
                        </div>

                        {/* ACCOUNT INFORMATION */}
                        <div className="account-info-card">
                            <div className="section-heading">
                                <div>
                                    <p className="card-eyebrow">ACCOUNT OVERVIEW</p>
                                    <h3>Account Information</h3>
                                </div>
                                <div className="info-heading-icon">
                                    <ShieldCheck size={21} />
                                </div>
                            </div>

                            <div className="account-info-item">
                                <div className="info-icon">
                                    <UserRound size={18} />
                                </div>
                                <div>
                                    <span>Account Holder</span>
                                    <strong>{user.full_name}</strong>
                                </div>
                            </div>

                            <div className="account-info-item">
                                <div className="info-icon">
                                    <Mail size={18} />
                                </div>
                                <div>
                                    <span>Email Address</span>
                                    <strong>{user.email}</strong>
                                </div>
                            </div>

                            <div className="account-info-item">
                                <div className="info-icon">
                                    <Wallet size={18} />
                                </div>
                                <div>
                                    <span>Account Currency</span>
                                    <strong>{account.currency}</strong>
                                </div>
                            </div>
                        </div>

                    </section>
                )}

                {/* QUICK ACTIONS */}
                <section className="dashboard-actions-section">
                    <div className="dashboard-section-title">
                        <div>
                            <p className="card-eyebrow">MANAGE YOUR MONEY</p>
                            <h3>Quick Actions</h3>
                        </div>
                        <p>Choose an action to get started.</p>
                    </div>

                    <div className="dashboard-action-grid">

                        <button
                            className="dashboard-action-card deposit-action"
                            onClick={() => {
                                closeForms();
                                setShowDeposit(true);
                            }}
                        >
                            <div className="action-icon">
                                <ArrowDownLeft size={23} />
                            </div>
                            <div className="action-text">
                                <strong>Deposit Money</strong>
                                <span>Add money to your account</span>
                            </div>
                            <ArrowUpRight className="action-arrow" size={19} />
                        </button>

                        <button
                            className="dashboard-action-card withdraw-action"
                            onClick={() => {
                                closeForms();
                                setShowWithdraw(true);
                            }}
                        >
                            <div className="action-icon">
                                <ArrowUpRight size={23} />
                            </div>
                            <div className="action-text">
                                <strong>Withdraw Money</strong>
                                <span>Take money out of your account</span>
                            </div>
                            <ArrowUpRight className="action-arrow" size={19} />
                        </button>

                    </div>
                </section>

                {/* DEPOSIT FORM */}
                {showDeposit && (
                    <section className="money-form-card">
                        <div className="money-form-header">
                            <div>
                                <p className="card-eyebrow">ADD FUNDS</p>
                                <h3>Deposit Money</h3>
                            </div>
                            <button className="form-close-button" onClick={closeForms}>
                                <X size={19} />
                            </button>
                        </div>

                        <label htmlFor="deposit-amount">Enter deposit amount</label>
                        <div className="money-input-wrapper">
                            <span>{account?.currency}</span>
                            <input
                                id="deposit-amount"
                                type="number"
                                min="0.01"
                                step="0.01"
                                placeholder="0.00"
                                value={depositAmount}
                                disabled={depositLoading}
                                onChange={(e) => setDepositAmount(e.target.value)}
                            />
                        </div>

                        <div className="money-form-buttons">
                            <button
                                className="money-submit-button"
                                onClick={handleDeposit}
                                disabled={depositLoading}
                            >
                                {depositLoading ? "Processing..." : "Confirm Deposit"}
                            </button>
                            <button
                                className="money-cancel-button"
                                onClick={closeForms}
                                disabled={depositLoading}
                            >
                                Cancel
                            </button>
                        </div>

                        {message && (
                            <p className={`money-form-message ${messageType}`}>
                                {message}
                            </p>
                        )}
                    </section>
                )}

                {/* WITHDRAW FORM */}
                {showWithdraw && (
                    <section className="money-form-card">
                        <div className="money-form-header">
                            <div>
                                <p className="card-eyebrow">WITHDRAW FUNDS</p>
                                <h3>Withdraw Money</h3>
                            </div>
                            <button className="form-close-button" onClick={closeForms}>
                                <X size={19} />
                            </button>
                        </div>

                        <label htmlFor="withdraw-amount">Enter withdrawal amount</label>
                        <div className="money-input-wrapper">
                            <span>{account?.currency}</span>
                            <input
                                id="withdraw-amount"
                                type="number"
                                min="0.01"
                                step="0.01"
                                placeholder="0.00"
                                value={withdrawAmount}
                                disabled={withdrawLoading}
                                onChange={(e) => setWithdrawAmount(e.target.value)}
                            />
                        </div>

                        <div className="money-form-buttons">
                            <button
                                className="money-submit-button"
                                onClick={handleWithdraw}
                                disabled={withdrawLoading}
                            >
                                {withdrawLoading ? "Processing..." : "Confirm Withdrawal"}
                            </button>
                            <button
                                className="money-cancel-button"
                                onClick={closeForms}
                                disabled={withdrawLoading}
                            >
                                Cancel
                            </button>
                        </div>

                        {message && (
                            <p className={`money-form-message ${messageType}`}>
                                {message}
                            </p>
                        )}
                    </section>
                )}

            </main>
        </div>
    );
}

export default Dashboard;
