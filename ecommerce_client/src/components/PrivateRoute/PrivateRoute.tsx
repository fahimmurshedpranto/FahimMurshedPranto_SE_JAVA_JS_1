import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router";
import LoaddingSpinner from "../shared/LoaddingSpinner";
import { useFetchUserQuery } from "@/redux/features/auth/auth.api";

const PrivateRoute = ({ children }: { children: ReactNode }) => {
  const location = useLocation();
  const { data, isLoading } = useFetchUserQuery(undefined);

  if (isLoading) {
    return <LoaddingSpinner />;
  }

  if (data?.data?.email) return children;
  return <Navigate to="/login" state={location?.pathname} replace={true} />;
};

export default PrivateRoute;
