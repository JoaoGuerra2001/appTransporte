/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from '@/context/AuthContext';
import AppLayout from '@/layouts/AppLayout';
import Login from '@/pages/Login';
import Register from '@/pages/Register';
import Dashboard from '@/pages/Dashboard';
import ManifestDetail from '@/pages/ManifestDetail';
import PickupChecklist from '@/pages/PickupChecklist';
import ProofOfDelivery from '@/pages/ProofOfDelivery';
import MapPage from '@/pages/Map';
import DocsPage from '@/pages/Docs';
import SetupPage from '@/pages/Setup';

import CreateService from '@/pages/CreateService';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/map" element={<MapPage />} />
            <Route path="/docs" element={<DocsPage />} />
            <Route path="/setup" element={<SetupPage />} />
            <Route path="/create-service" element={<CreateService />} />
          </Route>

          <Route path="/manifest/:id" element={<ProtectedRoute><ManifestDetail /></ProtectedRoute>} />
          <Route path="/manifest/:id/checklist" element={<ProtectedRoute><PickupChecklist /></ProtectedRoute>} />
          <Route path="/manifest/:id/delivery" element={<ProtectedRoute><ProofOfDelivery /></ProtectedRoute>} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

