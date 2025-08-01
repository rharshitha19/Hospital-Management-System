/*export default function Dashboard() {
  return (
    <div>
      <h2>📊 Dashboard</h2>
      <p>Real-time statistics on patients, appointments, and financials.</p>

      <div className="row mt-4">
        <div className="col-md-3">
          <div className="card text-white bg-primary mb-3">
            <div className="card-body">
              <h5 className="card-title">Total Patients</h5>
              <p className="card-text">1,254</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-white bg-success mb-3">
            <div className="card-body">
              <h5 className="card-title">Appointments Today</h5>
              <p className="card-text">83</p>
            </div>
          </div>
        </div>
        {/* Add more cards as needed *}
      </div>
    </div>
  );
}
*/

/*import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const [stats, setStats] = useState({
    patients: 0,
    appointmentsToday: 0,
    revenue: 0,
    lowInventory: 0,
  });

  const [appointments, setAppointments] = useState([]);
  const [inventory, setInventory] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchData() {
      try {
        const [patientsRes, appointmentsRes, billingRes, inventoryRes] = await Promise.all([
          axios.get('/api/patients'),
          axios.get('/api/appointments'),
          axios.get('/api/billing'),
          axios.get('/api/inventory'),
        ]);

        const today = new Date().toISOString().split('T')[0];
        const todayAppointments = appointmentsRes.data.filter(a => a.date === today);

        setStats({
          patients: patientsRes.data.length,
          appointmentsToday: todayAppointments.length,
          revenue: billingRes.data.reduce((acc, b) => acc + Number(b.amount), 0),
          lowInventory: inventoryRes.data.filter(i => i.quantity < i.lowThreshold).length,
        });

        setAppointments(appointmentsRes.data.slice(0, 5));
        setInventory(inventoryRes.data.filter(i => i.quantity < i.lowThreshold));
      } catch (err) {
        console.error("Dashboard data load failed", err);
      }
    }

    fetchData();
  }, []);

  const goTo = (path) => navigate(path);

  return (
    <div className="container mt-4">
      <h2>📊 Dashboard</h2>
      <p className="text-muted">Real-time stats across the hospital departments.</p>

      {/* Metric Cards *}
      <div className="row g-3 mb-4">
        <StatCard icon="👨‍⚕️" title="Total Patients" value={stats.patients} color="primary" onClick={() => goTo('/patients')} />
        <StatCard icon="📅" title="Appointments Today" value={stats.appointmentsToday} color="success" onClick={() => goTo('/appointments')} />
        <StatCard icon="💰" title="Revenue" value={`₹${stats.revenue}`} color="info" onClick={() => goTo('/billing')} />
        <StatCard icon="⚠️" title="Low Inventory" value={stats.lowInventory} color="danger" onClick={() => goTo('/inventory')} />
      </div>

      {/* Quick Lists *}
      <div className="row">
        <div className="col-md-6 mb-4">
          <h5>🗓 Recent Appointments</h5>
          <table className="table table-sm table-striped">
            <thead>
              <tr>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map(a => (
                <tr key={a._id}>
                  <td>{a.patientName}</td>
                  <td>{a.doctorName}</td>
                  <td>{a.date} {a.time}</td>
                </tr>
              ))}
              {appointments.length === 0 && <tr><td colSpan="3">No data</td></tr>}
            </tbody>
          </table>
        </div>

        <div className="col-md-6 mb-4">
          <h5>📦 Low Inventory Alerts</h5>
          <ul className="list-group">
            {inventory.map(i => (
              <li key={i._id} className="list-group-item d-flex justify-content-between align-items-center">
                {i.itemName}
                <span className="badge bg-danger rounded-pill">{i.quantity}</span>
              </li>
            ))}
            {inventory.length === 0 && <li className="list-group-item">No low stock items</li>}
          </ul>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, title, value, color, onClick }) {
  return (
    <div className="col-sm-6 col-md-3">
      <div
        className={`card text-white bg-${color} h-100 shadow-sm`}
        role="button"
        onClick={onClick}
        style={{ cursor: 'pointer' }}
      >
        <div className="card-body">
          <h5 className="card-title">{icon} {title}</h5>
          <h3 className="card-text">{value}</h3>
        </div>
      </div>
    </div>
  );
}*/

/*import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const [stats, setStats] = useState({
    patients: 0,
    appointmentsToday: 0,
    revenue: 0,
    lowInventory: 0,
  });

  const [appointments, setAppointments] = useState([]);
  const [inventory, setInventory] = useState([]);
  const [lastUpdated, setLastUpdated] = useState(null);

  const navigate = useNavigate();

  const fetchDashboardData = async () => {
    try {
      const [patientsRes, appointmentsRes, billingRes, inventoryRes] = await Promise.all([
        axios.get('/api/patients'),
        axios.get('/api/appointments'),
        axios.get('/api/billing'),
        axios.get('/api/inventory'),
      ]);

      const today = new Date().toISOString().split('T')[0];
      const todayAppointments = appointmentsRes.data.filter(a => a.date === today);

      setStats({
        patients: patientsRes.data.length,
        appointmentsToday: todayAppointments.length,
        revenue: billingRes.data.reduce((acc, b) => acc + Number(b.amount), 0),
        lowInventory: inventoryRes.data.filter(i => i.quantity < i.lowThreshold).length,
      });

      setAppointments(appointmentsRes.data.slice(0, 5));
      setInventory(inventoryRes.data.filter(i => i.quantity < i.lowThreshold));
      setLastUpdated(new Date().toLocaleTimeString());

    } catch (err) {
      console.error("Dashboard data load failed", err);
    }
  };

  useEffect(() => {
    fetchDashboardData(); // Load once initially

    const interval = setInterval(fetchDashboardData, 10000); // Refresh every 10 seconds
    return () => clearInterval(interval); // Cleanup
  }, []);

  const goTo = (path) => navigate(path);

  return (
    <div className="container mt-4">
      <h2>📊 Dashboard</h2>
      <p className="text-muted">Real-time stats across the hospital departments.</p>
      <p className="text-muted" style={{ fontSize: '0.9em' }}>
        Last updated: {lastUpdated || 'Loading...'}
      </p>

      {/* Metric Cards *}
      <div className="row g-3 mb-4">
        <StatCard icon="👨‍⚕️" title="Total Patients" value={stats.patients} color="primary" onClick={() => goTo('/patients')} />
        <StatCard icon="📅" title="Appointments Today" value={stats.appointmentsToday} color="success" onClick={() => goTo('/appointments')} />
        <StatCard icon="💰" title="Revenue" value={`₹${stats.revenue}`} color="info" onClick={() => goTo('/billing')} />
        <StatCard icon="⚠️" title="Low Inventory" value={stats.lowInventory} color="danger" onClick={() => goTo('/inventory')} />
      </div>

      {/* Quick Lists *}
      <div className="row">
        <div className="col-md-6 mb-4">
          <h5>🗓 Recent Appointments</h5>
          <table className="table table-sm table-striped">
            <thead>
              <tr>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {appointments.length > 0 ? appointments.map(a => (
                <tr key={a._id}>
                  <td>{a.patientName}</td>
                  <td>{a.doctorName}</td>
                  <td>{a.date} {a.time}</td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="3">No recent appointments</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="col-md-6 mb-4">
          <h5>📦 Low Inventory Alerts</h5>
          <ul className="list-group">
            {inventory.length > 0 ? inventory.map(i => (
              <li key={i._id} className="list-group-item d-flex justify-content-between align-items-center">
                {i.itemName}
                <span className="badge bg-danger rounded-pill">{i.quantity}</span>
              </li>
            )) : (
              <li className="list-group-item">No low stock items</li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, title, value, color, onClick }) {
  return (
    <div className="col-sm-6 col-md-3">
      <div
        className={`card text-white bg-${color} h-100 shadow-sm`}
        role="button"
        onClick={onClick}
        style={{ cursor: 'pointer' }}
      >
        <div className="card-body">
          <h5 className="card-title">{icon} {title}</h5>
          <h3 className="card-text">{value}</h3>
        </div>
      </div>
    </div>
  );
}*/

import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import PatientBarChart from '../components/PatientBarChart';
import RevenueLineChart from '../components/RevenueLineChart';

function aggregateByMonth(data, dateField, valueField) {
  const counts = {};
  data.forEach(item => {
    const dt = new Date(item[dateField]);
    const key = dt.toLocaleDateString('default', { year:'numeric', month:'short' });
    counts[key] = (counts[key] ?? 0) + (valueField ? Number(item[valueField]) : 1);
  });
  return Object.entries(counts).map(([month, val]) => ({ month, count: valueField ? undefined : val, revenue: valueField ? val : undefined }));
}

export default function Dashboard() {
  const [stats, setStats] = useState({
    patients: 0,
    appointmentsToday: 0,
    revenue: 0,
    lowInventory: 0,
  });

  const [appointments, setAppointments] = useState([]);
  const [inventory, setInventory] = useState([]);
  const [lastUpdated, setLastUpdated] = useState(null);

  const [patientChartData, setPatientChartData] = useState([]);
  const [revenueChartData, setRevenueChartData] = useState([]);

  const navigate = useNavigate();

  const fetchDashboardData = async () => {
    try {
      const [patientsRes, appointmentsRes, billingRes, inventoryRes] = await Promise.all([
        axios.get('/api/patients'),
        axios.get('/api/appointments'),
        axios.get('/api/billing'),
        axios.get('/api/inventory'),
      ]);

      const today = new Date().toISOString().split('T')[0];
      const todayAppointments = appointmentsRes.data.filter(a => a.date === today);

      setStats({
        patients: patientsRes.data.length,
        appointmentsToday: todayAppointments.length,
        revenue: billingRes.data.reduce((acc, b) => acc + Number(b.amount), 0),
        lowInventory: inventoryRes.data.filter(i => i.quantity < i.lowThreshold).length,
      });

      setAppointments(appointmentsRes.data.slice(0, 5));
      setInventory(inventoryRes.data.filter(i => i.quantity < i.lowThreshold));
      setLastUpdated(new Date().toLocaleTimeString());

      setPatientChartData(aggregateByMonth(patientsRes.data, 'dob'));
      setRevenueChartData(aggregateByMonth(billingRes.data, 'date', 'amount'));

    } catch (err) {
      console.error("Dashboard data load failed", err);
    }
  };

  useEffect(() => {
    fetchDashboardData();
    const interval = setInterval(fetchDashboardData, 10000);
    return () => clearInterval(interval);
  }, []);

  const goTo = (path) => navigate(path);

  return (
    <div className="container mt-4">
      <h2>📊 Dashboard</h2>
      <p className="text-muted">Real-time stats across the hospital departments.</p>
      <p className="text-muted" style={{ fontSize: '0.9em' }}>
        Last updated: {lastUpdated || 'Loading...'}
      </p>

      {/* Metric Cards */}
      <div className="row g-3 mb-4">
        <StatCard icon="👨‍⚕️" title="Total Patients" value={stats.patients} color="primary" onClick={() => goTo('/patients')} />
        <StatCard icon="📅" title="Appointments Today" value={stats.appointmentsToday} color="success" onClick={() => goTo('/appointments')} />
        <StatCard icon="💰" title="Revenue" value={`₹${stats.revenue}`} color="info" onClick={() => goTo('/billing')} />
        <StatCard icon="⚠️" title="Low Inventory" value={stats.lowInventory} color="danger" onClick={() => goTo('/inventory')} />
      </div>

      {/* Quick Lists */}
      <div className="row">
        <div className="col-md-6 mb-4">
          <h5>🗓 Recent Appointments</h5>
          <table className="table table-sm table-striped">
            <thead>
              <tr>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {appointments.length > 0 ? appointments.map(a => (
                <tr key={a._id}>
                  <td>{a.patientName}</td>
                  <td>{a.doctorName}</td>
                  <td>{a.date} {a.time}</td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="3">No recent appointments</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="col-md-6 mb-4">
          <h5>📦 Low Inventory Alerts</h5>
          <ul className="list-group">
            {inventory.length > 0 ? inventory.map(i => (
              <li key={i._id} className="list-group-item d-flex justify-content-between align-items-center">
                {i.itemName}
                <span className="badge bg-danger rounded-pill">{i.quantity}</span>
              </li>
            )) : (
              <li className="list-group-item">No low stock items</li>
            )}
          </ul>
        </div>
      </div>

      {/* Charts Section */}
      <div className="row mt-4">
        <div className="col-md-6 mb-4">
          <h5>📅 Monthly Patient Registrations</h5>
          <PatientBarChart data={patientChartData} />
        </div>
        <div className="col-md-6 mb-4">
          <h5>💸 Revenue Trend</h5>
          <RevenueLineChart data={revenueChartData} />
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, title, value, color, onClick }) {
  return (
    <div className="col-sm-6 col-md-3">
      <div
        className={`card text-white bg-${color} h-100 shadow-sm`}
        role="button"
        onClick={onClick}
        style={{ cursor: 'pointer' }}
      >
        <div className="card-body">
          <h5 className="card-title">{icon} {title}</h5>
          <h3 className="card-text">{value}</h3>
        </div>
      </div>
    </div>
  );
}


