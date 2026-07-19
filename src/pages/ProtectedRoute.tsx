import React from "react";
import { Navigate, Outlet } from "react-router";
import { useAuth } from "../hooks/useAuth";
import Loader from "../components/Loader";

export default function ProtectedRoute({
  children,
}: {
  children?: React.ReactNode;
}) {
  const { isAuthenticated, loading } = useAuth();

  if (loading) return <Loader />;

  if (!isAuthenticated) return <Navigate to="/login" replace />;

  return children ? <>{children}</> : <Outlet />;
}
