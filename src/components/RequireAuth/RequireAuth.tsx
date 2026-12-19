import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

/** Sends signed-out visitors to sign in, and remembers where they were going. */
export default function RequireAuth({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuth();
  const { pathname, search } = useLocation();

  if (!isAuthenticated()) {
    return <Navigate to="/login" replace state={{ from: pathname + search }} />;
  }
  return children;
}
