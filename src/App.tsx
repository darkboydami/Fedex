import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Signup from './pages/Signup';
import DashboardLayout from './layouts/DashboardLayout';
import Home from './pages/Home';
import CreateShipment from './pages/CreateShipment';


import TrackingDetails from './pages/TrackingDetails';
import AdminSupport from './pages/AdminSupport';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/tracking" element={<TrackingDetails />} />
        <Route path="/admin" element={<AdminSupport />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Home />} />
          <Route path="ship" element={<CreateShipment />} />
          {/* Future routes: /dashboard/tracking */}
        </Route>

      </Routes>
    </Router>
  );
}

export default App;
