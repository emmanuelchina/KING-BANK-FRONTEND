import { Routes, Route, Navigate } from "react-router-dom";
import Landing from "./pages/Landing";
import Login from './pages/Login';
import Register from './pages/Register';
// import Dashboard from './pages/Dashboard';
// import Admin from './pages/Admin';
import Terms from "../footers/Terms";
import Security from "./pages/Security";
import Privacy from "../footers/Privacy";
import { useAuth } from "./context/AuthContext";

const AppRoutes = () => {
  const { token, role } = useAuth();

  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/terms" element={<Terms />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route path="/security" element={<Security />} />
         <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
};

export default AppRoutes;

      {/* <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route 
        path="/dashboard" 
        element={token ? <Dashboard /> : <Navigate to="/login" />} 
      />
      <Route 
        path="/admin" 
        element={token && role === 'admin' ? <Admin /> : <Navigate to="/login" />} 
      /> */}