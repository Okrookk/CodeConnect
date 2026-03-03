// src/routes/RequireAuth.tsx
import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

type Props = {
  children: React.ReactElement;
  /** Page's DEMO_MODE flag: allow access without auth when true */
  allowWhenDemo: boolean;
};

export default function RequireAuth({ children, allowWhenDemo }: Props) {
  const location = useLocation();
  const { isAuthenticated } = useAuth();

  if (allowWhenDemo) return children; // demo mode -> open
  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }
  return children;
}
