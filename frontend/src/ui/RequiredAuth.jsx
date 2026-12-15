// src/ui/RequireAuth.jsx
import { Navigate, useLocation } from "react-router";
import { useUser } from "../features/auth/useUser";

function RequireAuth({ roles, children }) {
  const { user, isPending } = useUser();
  const location = useLocation();

  if (isPending) return <p>Loading...</p>; // avoids a flash redirect on refresh
  if (!user) return <Navigate to="/login" state={{ from: location }} replace />;
  if (roles && !roles.includes(user.role))
    return <Navigate to="/home" replace />;
  return children;
}
export default RequireAuth;
