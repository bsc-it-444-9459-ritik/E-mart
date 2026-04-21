import { useUserStore } from "@/store/userStore";
import { Navigate } from "react-router-dom";

export const AdminRoute = ({ children }) => {
  const user = useUserStore((state) => state.user);

  if (!user?.owner) {
    return <Navigate to="/" replace />;
  }

  return children;
};
