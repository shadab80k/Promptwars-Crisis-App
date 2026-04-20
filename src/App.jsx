import { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import GoogleSignIn from './components/Auth/GoogleSignIn.jsx';
import AlertsDashboard from './components/Dashboard/AlertsDashboard.jsx';
import EmergencyForm from './components/Emergency/EmergencyForm.jsx';
import GoogleMapPlaceholder from './components/Map/GoogleMapPlaceholder.jsx';
import Navbar from './components/Layout/Navbar.jsx';
import BottomNav from './components/Layout/BottomNav.jsx';

function App() {
  // Auth state: null = not logged in, object = user info
  const [user, setUser] = useState(null);

  const handleSignIn = (userData) => {
    setUser(userData);
  };

  const handleSignOut = () => {
    setUser(null);
  };

  // If not authenticated, show sign-in page
  if (!user) {
    return <GoogleSignIn onSignIn={handleSignIn} />;
  }

  return (
    <div className="min-h-screen bg-crisis-bg flex flex-col max-w-lg mx-auto relative">
      <Navbar user={user} onSignOut={handleSignOut} />

      <main className="flex-1 overflow-y-auto">
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<AlertsDashboard user={user} />} />
          <Route path="/report" element={<EmergencyForm user={user} />} />
          <Route path="/map" element={<GoogleMapPlaceholder />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </main>

      <BottomNav />
    </div>
  );
}

export default App;
