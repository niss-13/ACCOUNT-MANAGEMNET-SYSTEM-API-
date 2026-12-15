
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/login";
import Dashboard from "./pages/dashboard";
import Transactions from "./pages/transactions";
import Transfer from "./pages/transfer";
import Admin from "./pages/admin";
import Profile from "./pages/profile";
import Register from "./pages/register";

function App() {
    return (
        <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/transactions" element={<Transactions />} />
            <Route path="/transfer" element={<Transfer />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="*" element={<Navigate to="/" replace />} />
            <Route path="/register" element={<Register />} />       
        </Routes>
    );
}

export default App;
