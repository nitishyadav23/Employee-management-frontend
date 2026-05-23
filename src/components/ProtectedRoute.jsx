
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children, role }) => {
  const token = localStorage.getItem(`${role}Token`);

  if (!token) {
    return <Navigate to={`/login/${role}`} replace />;
  }

  return children;
};

export default ProtectedRoute;
