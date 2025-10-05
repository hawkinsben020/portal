import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { DataProvider } from './contexts/DataContext';
import { ThemeProvider } from './contexts/ThemeContext';
import ProtectedRoute from './components/ProtectedRoute';
import LoginPage from './pages/LoginPage';
import RegistrationPage from './pages/RegisterPage';
import DashboardLayout from './components/DashboardLayout';
import ClientDashboard from './pages/ClientDashboard';
import AdminDashboard from './pages/AdminDashboard';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import CommunicationPage from './pages/CommunicationPage';
import AppsPage from './pages/AppsPage';
import FilesPage from './pages/FilesPage';
// import ClientManagementPage from './pages/admin/ClientManagementPage';
// import ProjectRequestsPage from './pages/admin/ProjectRequestsPage';
// import SystemSettingsPage from './pages/admin/SystemSettingsPage';
// import SubscriptionPlanManagementPage from './pages/admin/SubscriptionPlanManagementPage';

function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <ThemeProvider>
          <Router>
            <Routes>
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegistrationPage />} />
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              
              <Route element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
                <Route path="/dashboard" element={<DashboardRedirect />} />
                <Route path="/projects" element={<ProjectsPage />} />
                <Route path="/projects/:id" element={<ProjectDetailPage />} />
                <Route path="/communication" element={<CommunicationPage />} />
                <Route path="/apps" element={<AppsPage />} />
                <Route path="/files" element={<FilesPage />} />
                
                {/* Admin-only routes */}
                {/* <Route path="/admin/clients" element={<ProtectedRoute requireAdmin><ClientManagementPage /></ProtectedRoute>} /> */}
                {/* <Route path="/admin/requests" element={<ProtectedRoute requireAdmin><ProjectRequestsPage /></ProtectedRoute>} /> */}
                {/* <Route path="/admin/subscriptions" element={<ProtectedRoute requireAdmin><SubscriptionPlanManagementPage /></ProtectedRoute>} /> */}
                {/* <Route path="/admin/settings" element={<ProtectedRoute requireAdmin><SystemSettingsPage /></ProtectedRoute>} /> */}
              </Route>
            </Routes>
          </Router>
        </ThemeProvider>
      </DataProvider>
    </AuthProvider>
  );
}

function DashboardRedirect() {
  const { user } = useAuth();
  
  if (user?.role === 'admin') {
    return <AdminDashboard />;
  }
  return <ClientDashboard />;
}

export default App;
