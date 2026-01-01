import React, { useState } from 'react';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import './App.css';

function App() {
  const [page, setPage] = useState('login');
  const [darkMode, setDarkMode] = useState(true);
  const [currentUser, setCurrentUser] = useState(null);
  const [viewingProfile, setViewingProfile] = useState(null);

  const handleLogin = (formData) => {
    const user = {
      id: 999,
      name: 'John Doe',
      email: formData.email,
      role: 'Full-Stack',
      avatar: '👨‍💻',
      skills: ['React', 'Node.js', 'TypeScript'],
      bio: 'Passionate developer looking to collaborate',
      location: 'Your City',
      github: 'johndoe',
      linkedin: 'johndoe',
      twitter: 'johndoe',
      projects: ['Portfolio Website', 'Task Manager App'],
      connected: false,
      online: true
    };
    setCurrentUser(user);
    setPage('dashboard');
  };

  const handleSignup = (formData) => {
    const newUser = {
      id: Date.now(),
      name: formData.name,
      email: formData.email,
      role: formData.role,
      avatar: formData.role === 'Frontend' ? '👨‍💻' : formData.role === 'Backend' ? '👨‍🔧' : '👨‍💼',
      skills: formData.skills.slice(0, 5),
      bio: formData.bio || 'New developer on ConnectX!',
      location: formData.location || 'Location',
      github: formData.github,
      linkedin: formData.linkedin,
      twitter: formData.twitter,
      projects: [],
      connected: false,
      online: true
    };
    setCurrentUser(newUser);
    setPage('dashboard');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setViewingProfile(null);
    setPage('login');
  };

  const handleViewProfile = (user) => {
    setViewingProfile(user);
    setPage('profile');
  };

  const handleBackFromProfile = () => {
    setViewingProfile(null);
    setPage('dashboard');
  };

  return (
    <>
      {page === 'login' && (
        <Login
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          onLogin={handleLogin}
          onSwitchToSignup={() => setPage('signup')}
        />
      )}

      {page === 'signup' && (
        <Signup
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          onSignup={handleSignup}
          onSwitchToLogin={() => setPage('login')}
        />
      )}

      {page === 'dashboard' && (
        <Dashboard
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          currentUser={currentUser}
          setCurrentUser={setCurrentUser}
          onLogout={handleLogout}
          onViewProfile={handleViewProfile}
        />
      )}

      {page === 'profile' && (
        <Profile
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          user={viewingProfile}
          currentUser={currentUser}
          onLogout={handleLogout}
          onBack={handleBackFromProfile}
        />
      )}
    </>
  );
}

export default App;
