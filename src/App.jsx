import { BrowserRouter as Router } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import AppRoutes from './Routes';  // ✅ Fixed capital R
import Navbar from './components/Navbar';

function App() {
  return (
    <AuthProvider>          {/* AuthContext wraps EVERYTHING */}
      <Router>              {/* Router context for useNavigate/useAuth */}
        <Navbar />
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}

export default App;
