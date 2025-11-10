import React, { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import useAppStore from "./stores/appStore.js";
import AppLayout from "./components/AppLayout.jsx";

import HomePage from "./pages/HomePage.jsx";
import ExpensesPage from "./pages/ExpensesPage.jsx";
import GoalsPage from "./pages/GoalsPage.jsx";
import AiPage from "./pages/AiPage.jsx";
import ReportsPage from "./pages/ReportsPage.jsx";
import NotificationsPage from "./pages/NotificationsPage.jsx";
import SettingsPage from "./pages/SettingsPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import LandingPage from "./pages/LandingPage.jsx";
import PreferencesPage from "./pages/PreferencesPage.jsx";

function App() {
    const theme = useAppStore((state) => state.theme);

    useEffect(() => {
        if (theme === "light") {
            document.body.classList.add("light-theme");
        } else {
            document.body.classList.remove("light-theme");
        }
    }, [theme]);

    return (
        <Routes>
            {/* Rotas públicas */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />

            {/* Página de preferências após login */}
            <Route path="/app/preferences" element={<PreferencesPage />} />

            {/* Rotas principais do app */}
            <Route path="/app" element={<AppLayout />}>
                <Route index element={<HomePage />} />
                <Route path="home" element={<HomePage />} />
                <Route path="expenses" element={<ExpensesPage />} />
                <Route path="goals" element={<GoalsPage />} />
                <Route path="ai" element={<AiPage />} />
                <Route path="reports" element={<ReportsPage />} />
                <Route path="notifications" element={<NotificationsPage />} />
                <Route path="settings" element={<SettingsPage />} />
            </Route>
        </Routes>
    );
}

export default App;
