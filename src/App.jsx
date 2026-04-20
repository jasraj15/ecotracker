import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import { CarbonProvider } from './context/CarbonContext';
import AppLayout from './components/layout/AppLayout';
import { Loader2 } from 'lucide-react';

// Advanced React Optimization: Lazy loading heavy dashboard with charts
const Dashboard = lazy(() => import('./pages/Dashboard'));
const AddReceipt = lazy(() => import('./pages/AddReceipt'));
const Login = lazy(() => import('./pages/Login'));

// Protected Route Wrapper
const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return <CarbonProvider>{children}</CarbonProvider>; // Only fetch carbon data if logged in
};

export default function App() {
  const LoadingFallback = (
    <div className="flex-1 flex items-center justify-center min-h-[50vh]">
       <Loader2 className="w-8 h-8 animate-spin text-eco-primary" />
    </div>
  );

  return (
    <Suspense fallback={LoadingFallback}>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        <Route path="/" element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
          <Route index element={<Dashboard />} />
          <Route path="add" element={<AddReceipt />} />
        </Route>
        
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}
