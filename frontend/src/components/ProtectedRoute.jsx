import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#14181C]">
        <div className="flex items-center gap-3 text-sm font-medium text-[#99AABB]">
          <span className="h-3 w-3 animate-ping rounded-full bg-[#00E054]" />
          Loading CineVault...
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

