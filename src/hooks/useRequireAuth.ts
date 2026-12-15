import { useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useAuth } from "../services/context/authContext";

export function useRequireAuth() {
  const { auth } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  return useCallback(
    (action: () => void, message = "Please sign in to continue") => {
      if (auth) {
        action();
        return;
      }
      toast.info(message);
      navigate("/login", { state: { from: location.pathname } });
    },
    [auth, navigate, location.pathname]
  );
}
