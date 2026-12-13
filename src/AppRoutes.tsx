import { Route, Routes } from "react-router-dom";
import Home from "@/pages";
import Dashboard from "@/pages/dashboard";

export default function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
    );
}

