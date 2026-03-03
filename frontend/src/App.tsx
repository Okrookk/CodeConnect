import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { AuthProvider } from "./auth/AuthContext";
import SiteLayout from "./layouts/SiteLayout";

import MainPage from "./pages/MainPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import AboutPage from "./pages/AboutPage";
import DashboardPage from "./pages/DashboardPage";
import ExplorePage from "./pages/ExplorePage";
import LogoutPage from "./pages/LogoutPage";
import ChatPage from "./pages/ChatPage";
import ErrorPage from "./pages/ErrorPage";

import RequireAuth from "./routes/RequireAuth";
import { DEMO_MODE as DASHBOARD_DEMO } from "./pages/DashboardPage/constants";
import { DEMO_MODE as EXPLORE_DEMO } from "./pages/ExplorePage/constants";
import { DEMO_MODE as CHAT_DEMO } from "./pages/ChatPage/constants";

const App: React.FC = () => {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route element={<SiteLayout />}>
            <Route path="/" element={<MainPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/logout" element={<LogoutPage />} />

            {/* PROTECTED: open in demo, auth-only in live */}
            <Route
              path="/dashboard"
              element={
                <RequireAuth allowWhenDemo={DASHBOARD_DEMO}>
                  <DashboardPage />
                </RequireAuth>
              }
            />
            <Route
              path="/explore"
              element={
                <RequireAuth allowWhenDemo={EXPLORE_DEMO}>
                  <ExplorePage />
                </RequireAuth>
              }
            />
            <Route
              path="/chat"
              element={
                <RequireAuth allowWhenDemo={CHAT_DEMO}>
                  <ChatPage />
                </RequireAuth>
              }
            />

            {/* Errors & extras */}
            <Route path="/error" element={<ErrorPage />} />
            <Route path="/error/:code" element={<ErrorPage />} />
            <Route path="/home" element={<Navigate to="/" replace />} />
            <Route path="*" element={<ErrorPage />} />
          </Route>
        </Routes>
      </AuthProvider>
    </Router>
  );
};

export default App;
