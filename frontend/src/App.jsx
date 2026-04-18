import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import EmployeeDashboard from './pages/EmployeeDashboard';
import ManagerDashboard from './pages/ManagerDashboard';

const ProtectedRoute = ({ children, allowedRoles }) => {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <div className="spinner-container">
                <div className="spinner"></div>
            </div>
        );
    }

    if (!user) {
        return <Navigate to="/login" />;
    }

    if (allowedRoles && !allowedRoles.includes(user.role)) {
        // Fallback routing based on role
        const fallbackRoutes = {
            student: '/student-dashboard',
            mentor: '/mentor-dashboard',
            hod: '/hod-dashboard',
            dean: '/dean-dashboard',
            admin: '/admin-dashboard'
        };
        return <Navigate to={fallbackRoutes[user.role] || '/login'} />;
    }

    return children;
};

const App = () => {
    return (
        <Router>
            <AuthProvider>
                <Routes>
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    
                    {/* Role-based Routing Scaffolding */}
                    <Route path="/student-dashboard" element={<ProtectedRoute allowedRoles={['student']}><EmployeeDashboard /></ProtectedRoute>} />
                    <Route path="/mentor-dashboard" element={<ProtectedRoute allowedRoles={['mentor']}><ManagerDashboard /></ProtectedRoute>} />
                    <Route path="/hod-dashboard" element={<ProtectedRoute allowedRoles={['hod']}><ManagerDashboard /></ProtectedRoute>} />
                    <Route path="/dean-dashboard" element={<ProtectedRoute allowedRoles={['dean', 'vice_dean']}><ManagerDashboard /></ProtectedRoute>} />
                    <Route path="/admin-dashboard" element={<ProtectedRoute allowedRoles={['admin']}><ManagerDashboard /></ProtectedRoute>} />

                    <Route path="/" element={<Navigate to="/login" />} />
                </Routes>
            </AuthProvider>
        </Router>
    );
};

export default App;
