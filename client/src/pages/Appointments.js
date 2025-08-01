/*export default function Appointments() {
  return (
    <div>
      <h2>📅 Appointment Scheduling</h2>
      <p>Manage bookings and calendar integration for doctors and staff.</p>

      <button className="btn btn-primary mb-3">New Appointment</button>

      <table className="table table-striped">
        <thead>
          <tr>
            <th>Patient</th>
            <th>Date</th>
            <th>Doctor</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>John Smith</td>
            <td>2025-08-02</td>
            <td>Dr. Patel</td>
            <td>Confirmed</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}*/

/*import { useState } from 'react';
import axios from 'axios';

export default function Appointments() {
  const [appointment, setAppointment] = useState({
    patientName: '',
    doctorName: '',
    date: '',
    time: '',
    type: 'offline'
  });

  const handleChange = (e) => {
    setAppointment({ ...appointment, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/appointments', appointment);
      alert('Appointment booked successfully!');
    } catch (err) {
      alert('Failed to book appointment.');
    }
  };

  return (
    <div className="container mt-4">
      <h2>📅 Appointment Scheduling</h2>
      <form onSubmit={handleSubmit}>
        <input name="patientName" placeholder="Patient Name" onChange={handleChange} required />
        <input name="doctorName" placeholder="Doctor Name" onChange={handleChange} required />
        <input name="date" type="date" onChange={handleChange} required />
        <input name="time" type="time" onChange={handleChange} required />
        <select name="type" onChange={handleChange}>
          <option value="offline">Offline</option>
          <option value="online">Online</option>
        </select>
        <button type="submit">Book</button>
      </form>
    </div>
  );
}*/

/*import { useEffect, useState } from 'react';
import axios from 'axios';

export default function Appointments() {
  const [appointment, setAppointment] = useState({
    patientName: '',
    doctorName: '',
    date: '',
    time: '',
    type: 'offline'
  });

  const [appointments, setAppointments] = useState([]);

  // Fetch all appointments from backend
  const fetchAppointments = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/appointments');
      setAppointments(res.data);
    } catch (err) {
      console.error('Failed to load appointments:', err);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const handleChange = (e) => {
    setAppointment({ ...appointment, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/appointments', appointment);
      setAppointment({ patientName: '', doctorName: '', date: '', time: '', type: 'offline' });
      fetchAppointments(); // Refresh the list
      alert('Appointment booked successfully!');
    } catch (err) {
      alert('Failed to book appointment.');
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/appointments/${id}`);
      setAppointments(appointments.filter((appt) => appt._id !== id));
    } catch (err) {
      console.error('Failed to delete appointment:', err);
    }
  };

  return (
    <div className="container mt-4">
      <h2>📅 Appointment Scheduling</h2>
      <form onSubmit={handleSubmit} className="mb-4">
        <input name="patientName" placeholder="Patient Name" value={appointment.patientName} onChange={handleChange} required />
        <input name="doctorName" placeholder="Doctor Name" value={appointment.doctorName} onChange={handleChange} required />
        <input name="date" type="date" value={appointment.date} onChange={handleChange} required />
        <input name="time" type="time" value={appointment.time} onChange={handleChange} required />
        <select name="type" value={appointment.type} onChange={handleChange}>
          <option value="offline">Offline</option>
          <option value="online">Online</option>
        </select>
        <button type="submit">Book</button>
      </form>

      <h4>📋 Scheduled Appointments</h4>
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Patient</th>
            <th>Doctor</th>
            <th>Date</th>
            <th>Time</th>
            <th>Type</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {appointments.map((appt) => (
            <tr key={appt._id}>
              <td>{appt.patientName}</td>
              <td>{appt.doctorName}</td>
              <td>{appt.date}</td>
              <td>{appt.time}</td>
              <td>{appt.type}</td>
              <td>
                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(appt._id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
          {appointments.length === 0 && (
            <tr>
              <td colSpan="6" className="text-center">No appointments yet.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}*/
import { useEffect, useState } from 'react';
import axios from 'axios';
import { useRefresh } from '../contexts/RefreshContext'; // ✅ Import refresh context

export default function Appointments() {
  const [appointment, setAppointment] = useState({
    patientName: '',
    doctorName: '',
    date: '',
    time: '',
    type: 'offline'
  });

  const [appointments, setAppointments] = useState([]);
  const { triggerRefresh } = useRefresh(); // ✅ Access refresh trigger

  // Fetch all appointments from backend
  const fetchAppointments = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/appointments');
      setAppointments(res.data);
    } catch (err) {
      console.error('Failed to load appointments:', err);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const handleChange = (e) => {
    setAppointment({ ...appointment, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/appointments', appointment);
      setAppointment({ patientName: '', doctorName: '', date: '', time: '', type: 'offline' });
      fetchAppointments(); // Refresh list locally
      triggerRefresh();     // ✅ Notify dashboard
      alert('Appointment booked successfully!');
    } catch (err) {
      alert('Failed to book appointment.');
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/appointments/${id}`);
      setAppointments(appointments.filter((appt) => appt._id !== id));
      triggerRefresh(); // ✅ Notify dashboard on delete too
    } catch (err) {
      console.error('Failed to delete appointment:', err);
    }
  };

  return (
    <div className="container mt-4">
      <h2>📅 Appointment Scheduling</h2>
      <form onSubmit={handleSubmit} className="mb-4">
        <input name="patientName" placeholder="Patient Name" value={appointment.patientName} onChange={handleChange} required />
        <input name="doctorName" placeholder="Doctor Name" value={appointment.doctorName} onChange={handleChange} required />
        <input name="date" type="date" value={appointment.date} onChange={handleChange} required />
        <input name="time" type="time" value={appointment.time} onChange={handleChange} required />
        <select name="type" value={appointment.type} onChange={handleChange}>
          <option value="offline">Offline</option>
          <option value="online">Online</option>
        </select>
        <button type="submit">Book</button>
      </form>

      <h4>📋 Scheduled Appointments</h4>
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Patient</th>
            <th>Doctor</th>
            <th>Date</th>
            <th>Time</th>
            <th>Type</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {appointments.map((appt) => (
            <tr key={appt._id}>
              <td>{appt.patientName}</td>
              <td>{appt.doctorName}</td>
              <td>{appt.date}</td>
              <td>{appt.time}</td>
              <td>{appt.type}</td>
              <td>
                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(appt._id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
          {appointments.length === 0 && (
            <tr>
              <td colSpan="6" className="text-center">No appointments yet.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

