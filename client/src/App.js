/*import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;*/

/*import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/sidebar';
import './styles/layout.css';

import Dashboard from './pages/Dashboard';
import Patients from './pages/Patients';
import Appointments from './pages/Appointments';
import Billing from './pages/Billing';
import Pharmacy from './pages/Pharmacy';
import Inventory from './pages/Inventory';
import Lab from './pages/Lab';
import Staff from './pages/Staff';
import HR from './pages/HR';
import Reports from './pages/Reports';
import Login from './pages/Login';

function App() {
  return (
    <Router>
      <div className="d-flex">
        <Sidebar />
        <main className="flex-grow-1 p-4" style={{ background: "#f8f9fa", height: '100vh', overflowY: 'scroll' }}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/login" element={<Login />} />
            <Route path="/patients" element={<Patients />} />
            <Route path="/appointments" element={<Appointments />} />
            <Route path="/billing" element={<Billing />} />
            <Route path="/pharmacy" element={<Pharmacy />} />
            <Route path="/inventory" element={<Inventory />} />
            <Route path="/lab" element={<Lab />} />
            <Route path="/staff" element={<Staff />} />
            <Route path="/hr" element={<HR />} />
            <Route path="/reports" element={<Reports />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;*/

/*import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import axios from 'axios';

import Sidebar from './components/sidebar';
import './styles/layout.css';

import Dashboard from './pages/Dashboard';
import Patients from './pages/Patients';
import Appointments from './pages/Appointments';
import Billing from './pages/Billing';
import Pharmacy from './pages/Pharmacy';
import Inventory from './pages/Inventory';
import Lab from './pages/Lab';
import Staff from './pages/Staff';
import HR from './pages/HR';
import Reports from './pages/Reports';
import Login from './pages/Login';

function ProtectedRoute({ token, children }) {
  return token ? children : <Navigate to="/login" />;
}

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [role, setRole] = useState(localStorage.getItem('role'));

  // Persist token in localStorage
  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token);
      localStorage.setItem('role', role);
    }
  }, [token, role]);

  // Inject token into every axios request
  useEffect(() => {
    axios.interceptors.request.use((config) => {
      if (token) config.headers.Authorization = `Bearer ${token}`;
      return config;
    });
  }, [token]);

  return (
    <Router>
      <div className="d-flex">
        {token && <Sidebar />} {/* Show sidebar only when logged in }
        <main className="flex-grow-1 p-4" style={{ background: "#f8f9fa", height: '100vh', overflowY: 'scroll' }}>
          <Routes>
            <Route path="/login" element={<Login setToken={setToken} setRole={setRole} />} />
            <Route
              path="/"
              element={<ProtectedRoute token={token}><Dashboard /></ProtectedRoute>}
            />
            <Route
              path="/patients"
              element={<ProtectedRoute token={token}><Patients /></ProtectedRoute>}
            />
            <Route
              path="/appointments"
              element={<ProtectedRoute token={token}><Appointments /></ProtectedRoute>}
            />
            <Route
              path="/billing"
              element={<ProtectedRoute token={token}><Billing /></ProtectedRoute>}
            />
            <Route
              path="/pharmacy"
              element={<ProtectedRoute token={token}><Pharmacy /></ProtectedRoute>}
            />
            <Route
              path="/inventory"
              element={<ProtectedRoute token={token}><Inventory /></ProtectedRoute>}
            />
            <Route
              path="/lab"
              element={<ProtectedRoute token={token}><Lab /></ProtectedRoute>}
            />
            <Route
              path="/staff"
              element={<ProtectedRoute token={token}><Staff /></ProtectedRoute>}
            />
            <Route
              path="/hr"
              element={<ProtectedRoute token={token}><HR /></ProtectedRoute>}
            />
            <Route
              path="/reports"
              element={<ProtectedRoute token={token}><Reports /></ProtectedRoute>}
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;*/

/*import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import axios from 'axios';

import Sidebar from './components/sidebar';
import './styles/layout.css';

import Dashboard from './pages/Dashboard';
import Patients from './pages/Patients';
import Appointments from './pages/Appointments';
import Billing from './pages/Billing';
import Pharmacy from './pages/Pharmacy';
import Inventory from './pages/Inventory';
import Lab from './pages/Lab';
import Staff from './pages/Staff';
import HR from './pages/HR';
import Reports from './pages/Reports';
import Login from './pages/Login';

// ✅ Wrapper to protect pages from unauthenticated access
function ProtectedRoute({ token, children }) {
  return token ? children : <Navigate to="/login" replace />;
}

function App() {
  // ✅ Initialize state from localStorage
  const [token, setToken] = useState(() => localStorage.getItem('token'));
  const [role, setRole] = useState(() => localStorage.getItem('role'));

  // ✅ Keep localStorage in sync with auth state
  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token);
      localStorage.setItem('role', role);
    } else {
      localStorage.removeItem('token');
      localStorage.removeItem('role');
    }
  }, [token, role]);

  // ✅ Attach token to all axios requests
  useEffect(() => {
    const interceptor = axios.interceptors.request.use((config) => {
      if (token) config.headers.Authorization = `Bearer ${token}`;
      return config;
    });
    return () => axios.interceptors.request.eject(interceptor); // cleanup on unmount
  }, [token]);

  return (
    <Router>
      <div className="d-flex">
        {/* ✅ Show Sidebar only when authenticated *}
        {token && <Sidebar role={role} setToken={setToken} />}
        
        <main className="flex-grow-1 p-4" style={{ background: "#f8f9fa", height: '100vh', overflowY: 'auto' }}>
          <Routes>
            {/* ✅ Login route (public) *}
            <Route path="/login" element={<Login setToken={setToken} setRole={setRole} />} />

            {/* ✅ Protected Routes *}
            <Route path="/" element={<ProtectedRoute token={token}><Dashboard /></ProtectedRoute>} />
            <Route path="/patients" element={<ProtectedRoute token={token}><Patients /></ProtectedRoute>} />
            <Route path="/appointments" element={<ProtectedRoute token={token}><Appointments /></ProtectedRoute>} />
            <Route path="/billing" element={<ProtectedRoute token={token}><Billing /></ProtectedRoute>} />
            <Route path="/pharmacy" element={<ProtectedRoute token={token}><Pharmacy /></ProtectedRoute>} />
            <Route path="/inventory" element={<ProtectedRoute token={token}><Inventory /></ProtectedRoute>} />
            <Route path="/lab" element={<ProtectedRoute token={token}><Lab /></ProtectedRoute>} />
            <Route path="/staff" element={<ProtectedRoute token={token}><Staff /></ProtectedRoute>} />
            <Route path="/hr" element={<ProtectedRoute token={token}><HR /></ProtectedRoute>} />
            <Route path="/reports" element={<ProtectedRoute token={token}><Reports /></ProtectedRoute>} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;*/

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import axios from 'axios';

import Sidebar from './components/sidebar';
import './styles/layout.css';

import Dashboard from './pages/Dashboard';
import Patients from './pages/Patients';
import Appointments from './pages/Appointments';
import Billing from './pages/Billing';
import Pharmacy from './pages/Pharmacy';
import Inventory from './pages/Inventory';
import Lab from './pages/Lab';
import Staff from './pages/Staff';
import HR from './pages/HR';
import Reports from './pages/Reports';
import Login from './pages/Login';

import { RefreshProvider } from './contexts/RefreshContext'; // 👈 New import

// ✅ Wrapper to protect pages from unauthenticated access
function ProtectedRoute({ token, children }) {
  return token ? children : <Navigate to="/login" replace />;
}

function App() {
  const [token, setToken] = useState(() => localStorage.getItem('token'));
  const [role, setRole] = useState(() => localStorage.getItem('role'));

  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token);
      localStorage.setItem('role', role);
    } else {
      localStorage.removeItem('token');
      localStorage.removeItem('role');
    }
  }, [token, role]);

  useEffect(() => {
    const interceptor = axios.interceptors.request.use((config) => {
      if (token) config.headers.Authorization = `Bearer ${token}`;
      return config;
    });
    return () => axios.interceptors.request.eject(interceptor);
  }, [token]);

  return (
    <RefreshProvider> {/* ✅ Wrap everything in RefreshProvider */}
      <Router>
        <div className="d-flex">
          {token && <Sidebar role={role} setToken={setToken} />}
          <main className="flex-grow-1 p-4" style={{ background: "#f8f9fa", height: '100vh', overflowY: 'auto' }}>
            <Routes>
              <Route path="/login" element={<Login setToken={setToken} setRole={setRole} />} />
              <Route path="/" element={<ProtectedRoute token={token}><Dashboard /></ProtectedRoute>} />
              <Route path="/patients" element={<ProtectedRoute token={token}><Patients /></ProtectedRoute>} />
              <Route path="/appointments" element={<ProtectedRoute token={token}><Appointments /></ProtectedRoute>} />
              <Route path="/billing" element={<ProtectedRoute token={token}><Billing /></ProtectedRoute>} />
              <Route path="/pharmacy" element={<ProtectedRoute token={token}><Pharmacy /></ProtectedRoute>} />
              <Route path="/inventory" element={<ProtectedRoute token={token}><Inventory /></ProtectedRoute>} />
              <Route path="/lab" element={<ProtectedRoute token={token}><Lab /></ProtectedRoute>} />
              <Route path="/staff" element={<ProtectedRoute token={token}><Staff /></ProtectedRoute>} />
              <Route path="/hr" element={<ProtectedRoute token={token}><HR /></ProtectedRoute>} />
              <Route path="/reports" element={<ProtectedRoute token={token}><Reports /></ProtectedRoute>} />
            </Routes>
          </main>
        </div>
      </Router>
    </RefreshProvider>
  );
}

export default App;




