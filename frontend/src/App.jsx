import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ClassicHome from './pages/ClassicHome';
import Login from './pages/Login';
import Register from './pages/Register';
import PostJob from './pages/PostJob';
import JobDetail from './pages/JobDetail';
import RegisterCompany from './pages/RegisterCompany';
import './classic-theme.css';
import './index.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<ClassicHome />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/register-company" element={<RegisterCompany />} />
          <Route path="/post-job" element={<PostJob />} />
          <Route path="/job/:id" element={<JobDetail />} />
          <Route path="/jobseeker" element={<Login />} />
          <Route path="/admin" element={<Login />} />
          <Route path="/feedback" element={<div className="classic-container"><div className="classic-panel"><div className="classic-panel-header">Feedback</div><p style={{ padding: '20px' }}>Feedback form coming soon...</p></div></div>} />
          <Route path="/contact" element={<div className="classic-container"><div className="classic-panel"><div className="classic-panel-header">Contact Us</div><p style={{ padding: '20px' }}>Contact information coming soon...</p></div></div>} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
