import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

const LogoutPage: React.FC = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const ranOnceRef = useRef(false);

  useEffect(() => {
    if (ranOnceRef.current) return;
    ranOnceRef.current = true;

    const controller = new AbortController();

    (async () => {
      const token = localStorage.getItem("token");

      try {
        if (token) {
          const res = await fetch("/api/logout", {
            method: "POST",
            headers: {
              Accept: "application/json",
              Authorization: `Bearer ${token}`,
            },
            signal: controller.signal,
          });

          // Optional: handle non-OK responses
          if (!res.ok) {
          }
        }
      } catch {
        // Network/abort — ignore and continue clearing client state
      } finally {
        try {
          // Clear storage per backend guidance
          localStorage.removeItem("token");
          localStorage.removeItem("user");

          // Clear app auth state
          await logout();
        } finally {
          // Redirect to login page
          navigate("/login", { replace: true });
        }
      }
    })();

    return () => {
      controller.abort();
    };
  }, [logout, navigate]);

  return (
    <div style={{ padding: "2rem", textAlign: "center" }}>Logging out…</div>
  );
};

export default LogoutPage;
