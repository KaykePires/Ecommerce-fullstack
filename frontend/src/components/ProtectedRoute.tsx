import { type ReactNode } from "react";
import { useAuth } from "../contexts/AuthContext";
import { Navigate } from "react-router-dom";



interface AdminRouteProps {
  children: ReactNode;
  requireAdmin?: boolean;
}

export function AdminRoute({children, requireAdmin}: AdminRouteProps){
    const {isAuthenticated, isAdmin} = useAuth();

    if(!isAuthenticated){
        return <Navigate to="/login" replace />
    }

        if(requireAdmin && !isAdmin){
        return <Navigate to="/" replace />
    }


    return <>{children}</>

}

