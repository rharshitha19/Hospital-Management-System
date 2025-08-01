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
import { useState } from 'react';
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
}

