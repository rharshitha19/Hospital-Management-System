/*export default function Staff() {
  return (
    <div>
      <h2>👨‍⚕️ Staff Management</h2>
      <p>Track doctors, nurses, their specialties, and scheduling.</p>

      <button className="btn btn-dark mb-3">Add Staff Member</button>

      <table className="table table-striped">
        <thead>
          <tr>
            <th>Name</th>
            <th>Role</th>
            <th>Specialization</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Dr. Anita Rao</td>
            <td>Doctor</td>
            <td>Cardiology</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}*/

import { useState } from 'react';
import axios from 'axios';

export default function Staff() {
  const [staff, setStaff] = useState({
    name: '',
    role: '',
    specialization: ''
  });

  const handleChange = e => setStaff({ ...staff, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/staff', staff);
      alert('Staff member added!');
    } catch (err) {
      alert('Error adding staff.');
    }
  };

  return (
    <div className="container mt-4">
      <h2>👨‍⚕️ Staff Administration</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" onChange={handleChange} required />
        <input name="role" placeholder="Role (Doctor/Nurse...)" onChange={handleChange} required />
        <input name="specialization" placeholder="Specialization" onChange={handleChange} />
        <button type="submit">Add Staff</button>
      </form>
    </div>
  );
}

