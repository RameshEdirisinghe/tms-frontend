import { Navigate } from "react-router-dom"
import type {JSX} from "react";

interface ProtectedRouteProps {
    children: JSX.Element
    roles: string[]
}

const ProtectedRoute = ({ children, roles }: ProtectedRouteProps) => {
    const userRole = localStorage.getItem("role")
    const token = localStorage.getItem("userId")

    if (!token) {
        return <Navigate to="/auth/login" replace />
    }

    if (!roles.includes(userRole || "")) {
        return <Navigate to="/auth/login" replace />
    }

    return children
}

export default ProtectedRoute
