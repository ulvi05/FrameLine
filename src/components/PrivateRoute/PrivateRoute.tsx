import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../../services/context/authContext";

export default function PrivateRoute({ children }: { children: ReactNode }) {
  const { auth } = useAuth();
  if (!auth) return <Navigate to="/login" replace />;
  return children;
}
