import { Navigate } from "react-router";

function decodeJwtPayload(token) {
    try {
        const base64Url = token.split(".")[1];
        if (!base64Url) return null;
        const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
        return JSON.parse(atob(base64));
    } catch {
        return null;
    }
}

export default function ProtectedRoute({ children, requiredRole }) {
    const token = localStorage.getItem("token");
    const storedUserRaw = localStorage.getItem("user");

    let storedUser = null;
    try {
        storedUser = storedUserRaw ? JSON.parse(storedUserRaw) : null;
    } catch {
        storedUser = null;
    }

    if (!token || !storedUser) {
        return <Navigate to="/login" replace />;
    }

    const tokenPayload = decodeJwtPayload(token);
    if (!tokenPayload || (tokenPayload.exp && tokenPayload.exp * 1000 < Date.now())) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        return <Navigate to="/login" replace />;
    }

    const userRole = tokenPayload.role || storedUser.role;
    if (requiredRole && userRole !== requiredRole) {
        return <Navigate to="/" replace />;
    }

    return children;
}
