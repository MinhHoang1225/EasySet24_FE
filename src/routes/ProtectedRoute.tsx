import { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';

interface ProtectedRouteProps {
  isAuthenticated: boolean;
  children: ReactNode;
  redirectTo?: string;
}

const ProtectedRoute = ({
  isAuthenticated,
  children,
  redirectTo = '/user-unauth/guest-homepage',
}: ProtectedRouteProps) => {
  return isAuthenticated ? children : <Navigate to={redirectTo} />;
};

export default ProtectedRoute;
