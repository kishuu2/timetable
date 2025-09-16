import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './components/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { Toaster } from './components/ui/toaster';
import Login from './components/Login';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import TimetableView from './components/TimetableView';
import StudentView from './components/StudentView';
import './App.css';

// Import other components
import UploadData from './components/UploadData';
import GenerateTimetable from './components/GenerateTimetable';
import ManageChanges from './components/ManageChanges';
import ExportShare from './components/ExportShare';

// Main App component wrapped with auth
const AppContent = () => {
  const { isAuthenticated } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderActiveComponent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard setActiveTab={setActiveTab} />;
      case 'upload':
        return <UploadData />;
      case 'generate':
        return <GenerateTimetable setActiveTab={setActiveTab} />;
      case 'view':
        return <TimetableView />;
      case 'manage':
        return <ManageChanges />;
      case 'export':
        return <ExportShare />;
      default:
        return <Dashboard setActiveTab={setActiveTab} />;
    }
  };

  if (!isAuthenticated) {
    return <Login />;
  }

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderActiveComponent()}
    </Layout>
  );
};

function App() {
  return (
    <div className="App">
      <ThemeProvider>
        <AuthProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<AppContent />} />
              <Route path="/student" element={<StudentView />} />
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </BrowserRouter>
          <Toaster />
        </AuthProvider>
      </ThemeProvider>
    </div>
  );
}

export default App;