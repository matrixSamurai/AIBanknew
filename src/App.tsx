import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import FindLeads from './pages/FindLeads';
import ReachOutSales from './pages/ReachOutSales';
import Signals from './pages/Signals';
import Agents from './pages/Agents';
import Exports from './pages/Exports';
import Trash from './pages/Trash';
import Settings from './pages/Settings';
import AiContext from './pages/AiContext';
import Resources from './pages/Resources';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <BrowserRouter>
      <Routes>
        <Route 
          path="/login" 
          element={
            isAuthenticated ? (
              <Navigate to="/" replace />
            ) : (
              <Login onLogin={() => setIsAuthenticated(true)} />
            )
          } 
        />
        
        <Route 
          path="/" 
          element={
            isAuthenticated ? (
              <Layout onLogout={() => setIsAuthenticated(false)} />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        >
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="find-leads" element={<Navigate to="/find-leads/companies" replace />} />
          <Route path="find-leads/companies" element={<FindLeads type="companies" />} />
          <Route path="find-leads/people" element={<FindLeads type="people" />} />
          <Route path="gtm" element={<Navigate to="/gtm/campaigns" replace />} />
          <Route path="gtm/campaigns" element={<ReachOutSales />} />
          <Route path="signals" element={<Signals />} />
          <Route path="agents" element={<Agents />} />
          <Route path="exports" element={<Exports />} />
          <Route path="trash" element={<Trash />} />
          <Route path="settings" element={<Settings />} />
          <Route path="ai-context" element={<AiContext />} />
          <Route path="resources" element={<Resources />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
