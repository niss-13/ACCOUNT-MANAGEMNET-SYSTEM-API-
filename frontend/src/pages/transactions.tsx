
import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import axios from "axios";
import API from "../services/api";

interface Transaction {
    id: number;
    sender_account_id: number | null;
    receiver_account_id: number | null;
    amount: string | number;
    transaction_type: string;
    status: string;
    created_at: string;
}

function Transactions() {
    const navigate = useNavigate();

    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [typeFilter, setTypeFilter] = useState("All");
    const [dateFilter, setDateFilter] = useState("");

    useEffect(() => {
        const fetchTransactions = async () => {
            try {
                const response = await API.get("/accounts/transactions");
                setTransactions(response.data);
            } catch (err: unknown) {
                if (axios.isAxiosError(err)) {
                    setError(
                        err.response?.data?.detail ||
                        "Unable to load transactions."
                    );
                } else {
                    setError("Something went wrong.");
                }
            } finally {
                setLoading(false);
            }
        };

        fetchTransactions();
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("access_token");
        navigate("/");
    };

    const filteredTransactions = transactions.filter((transaction) => {
        const matchesType =
            typeFilter === "All" ||
            transaction.transaction_type.toLowerCase() ===
                typeFilter.toLowerCase();

        const transactionDate = transaction.created_at.slice(0, 10);

        const matchesDate =
            !dateFilter || transactionDate === dateFilter;

        return matchesType && matchesDate;
    });

    return (
        <div className="dashboard-layout">

            {/* SIDEBAR */}

            <aside className="sidebar">
                <h2>MyBank</h2>

                <nav>
                    <NavLink
                        to="/dashboard"
                        className={({ isActive }) =>
                            isActive ? "active" : ""
                        }
                    >
                        Dashboard
                    </NavLink>

                    <NavLink
                        to="/transactions"
                        className={({ isActive }) =>
                            isActive ? "active" : ""
                        }
                    >
                        Transactions
                    </NavLink>

                    <NavLink
                        to="/transfer"
                        className={({ isActive }) =>
                            isActive ? "active" : ""
                        }
                    >
                        Transfer
                    </NavLink>
                </nav>

                <button onClick={handleLogout}>Logout</button>
            </aside>


            {/* MAIN CONTENT */}

            <main className="page-content">

                <div className="dashboard-header">
                    <h1>Transaction History</h1>
                    <p>View and track all your account transactions.</p>
                </div>


                {/* FILTERS */}

                <div className="page-card">
                    <h3>Filter Transactions</h3>

                    <div className="transaction-filters">

                        <div>
                            <label htmlFor="typeFilter">
                                Transaction Type
                            </label>

                            <select
                                id="typeFilter"
                                value={typeFilter}
                                onChange={(e) =>
                                    setTypeFilter(e.target.value)
                                }
                            >
                                <option value="All">All Transactions</option>
                                <option value="Deposit">Deposit</option>
                                <option value="Withdrawal">Withdrawal</option>
                                <option value="Transfer">Transfer</option>
                            </select>
                        </div>

                        <div>
                            <label htmlFor="dateFilter">
                                Transaction Date
                            </label>

                            <input
                                id="dateFilter"
                                type="date"
                                value={dateFilter}
                                onChange={(e) =>
                                    setDateFilter(e.target.value)
                                }
                            />
                        </div>

                        <button
                            type="button"
                            onClick={() => {
                                setTypeFilter("All");
                                setDateFilter("");
                            }}
                        >
                            Clear Filters
                        </button>

                    </div>
                </div>


                {/* TRANSACTION TABLE */}

                <div className="page-card">
                    <h3>All Transactions</h3>

                    {loading && <p>Loading transactions...</p>}

                    {error && (
                        <p className="error-message">{error}</p>
                    )}

                    {!loading && !error && filteredTransactions.length === 0 && (
                        <p>No transactions found.</p>
                    )}

                    {!loading && !error && filteredTransactions.length > 0 && (
                        <div className="transaction-table-wrapper">
                            <table className="transaction-table">
                                <thead>
                                    <tr>
                                        <th>Transaction ID</th>
                                        <th>Type</th>
                                        <th>Amount</th>
                                        <th>Date & Time</th>
                                        <th>Status</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {filteredTransactions.map((transaction) => (
                                        <tr key={transaction.id}>
                                            <td>#{transaction.id}</td>

                                            <td>
                                                {transaction.transaction_type}
                                            </td>

                                            <td>
                                                ₹{Number(transaction.amount).toFixed(2)}
                                            </td>

                                            <td>
                                                {new Date(
                                                    transaction.created_at
                                                ).toLocaleString("en-IN")}
                                            </td>

                                            <td>
                                                <span className="transaction-status">
                                                    {transaction.status}
                                                </span>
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

export default Transactions;
