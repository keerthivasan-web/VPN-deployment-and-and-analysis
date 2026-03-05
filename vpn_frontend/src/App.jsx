import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Deployment from './pages/Deployment';
import Connections from './pages/Connections';
import Traffic from './pages/Traffic';
import Alerts from './pages/Alerts';
import Performance from './pages/Performance';
import Users from './pages/Users';
import Logs from './pages/Logs';
import Settings from './pages/Settings';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Dashboard Routes */}
        <Route path="/" element={<Layout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="deployment" element={<Deployment />} />
          <Route path="connections" element={<Connections />} />
          <Route path="traffic" element={<Traffic />} />
          <Route path="alerts" element={<Alerts />} />
          <Route path="performance" element={<Performance />} />
          <Route path="users" element={<Users />} />
          <Route path="logs" element={<Logs />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
