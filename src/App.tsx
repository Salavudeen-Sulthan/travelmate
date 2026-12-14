import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { Layout } from './components/layout/Layout';

// Pages
import { Landing } from './pages/Landing';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
import { Dashboard } from './pages/Dashboard';
import { Explore } from './pages/Explore';
import { DestinationDetails } from './pages/DestinationDetails';
import { CreateTrip } from './pages/CreateTrip';
import { TripDetails } from './pages/TripDetails';
import { AIPlanner } from './pages/AIPlanner';
import { Expenses } from './pages/Expenses';
import { SavedPlaces } from './pages/SavedPlaces';
import { Profile } from './pages/Profile';
import { Settings } from './pages/Settings';

export function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Landing />} />
            <Route path="login" element={<Login />} />
            <Route path="signup" element={<Signup />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="explore" element={<Explore />} />
            <Route path="destination/:id" element={<DestinationDetails />} />
            <Route path="create-trip" element={<CreateTrip />} />
            <Route path="trips/:id" element={<TripDetails />} />
            <Route path="ai-planner" element={<AIPlanner />} />
            <Route path="expenses" element={<Expenses />} />
            <Route path="saved-places" element={<SavedPlaces />} />
            <Route path="profile" element={<Profile />} />
            <Route path="settings" element={<Settings />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
