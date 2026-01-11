
import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { Layout } from './components/Layout';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Landing } from './pages/Landing';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { Users } from './pages/Users';
import { WorkerManagement } from './pages/WorkerManagement';
import { Subscriptions } from './pages/Subscriptions';
import { Reports } from './pages/Reports';
import { Profile } from './pages/Profile';
import { Salary } from './pages/Salary';
import { Attendance } from './pages/Attendance';
import { UserRole } from './types';

const App: React.FC = () => {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          
          {/* Admin Routes */}
          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute allowedRoles={[UserRole.ADMIN]}>
                <Layout><Dashboard /></Layout>
              </ProtectedRoute>
            } 
          />
          
          <Route 
            path="/users" 
            element={
              <ProtectedRoute allowedRoles={[UserRole.ADMIN]}>
                <Layout><Users /></Layout>
              </ProtectedRoute>
            } 
          />

          <Route 
            path="/staff" 
            element={
              <ProtectedRoute allowedRoles={[UserRole.ADMIN]}>
                <Layout><WorkerManagement /></Layout>
              </ProtectedRoute>
            } 
          />
          
          <Route 
            path="/subscriptions" 
            element={
              <ProtectedRoute allowedRoles={[UserRole.ADMIN]}>
                <Layout><Subscriptions /></Layout>
              </ProtectedRoute>
            } 
          />
          
          <Route 
            path="/reports" 
            element={
              <ProtectedRoute allowedRoles={[UserRole.ADMIN]}>
                <Layout><Reports /></Layout>
              </ProtectedRoute>
            } 
          />

          {/* Shared Authenticated Routes */}
          <Route 
            path="/attendance" 
            element={
              <ProtectedRoute>
                <Layout><Attendance /></Layout>
              </ProtectedRoute>
            } 
          />
          
          <Route 
            path="/profile" 
            element={
              <ProtectedRoute>
                <Layout><Profile /></Layout>
              </ProtectedRoute>
            } 
          />
          
          {/* Worker Specific Routes */}
          <Route 
            path="/salary" 
            element={
              <ProtectedRoute allowedRoles={[UserRole.WORKER]}>
                <Layout><Salary /></Layout>
              </ProtectedRoute>
            } 
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
};

export default App;
