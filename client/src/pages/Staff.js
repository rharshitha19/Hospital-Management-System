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

/*import { useState } from 'react';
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
}*/

/*import { useState, useEffect } from 'react';
import axios from 'axios';

export default function Staff() {
  const [staff, setStaff] = useState({
    name: '',
    role: '',
    specialization: ''
  });

  const [staffList, setStaffList] = useState([]);

  const handleChange = (e) =>
    setStaff({ ...staff, [e.target.name]: e.target.value });

  const fetchStaff = async () => {
    const res = await axios.get('http://localhost:5000/api/staff');
    setStaffList(res.data);
  };

  useEffect(() => {
    fetchStaff();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/staff', staff);
      setStaff({ name: '', role: '', specialization: '' });
      fetchStaff();
    } catch (err) {
      alert('Error adding staff.');
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/staff/${id}`);
      setStaffList(staffList.filter((s) => s._id !== id));
    } catch {
      alert('Failed to delete staff.');
    }
  };

  return (
    <div className="container mt-4">
      <h2>👨‍⚕️ Staff Administration</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Name"
          value={staff.name}
          onChange={handleChange}
          required
        />
        <input
          name="role"
          placeholder="Role (Doctor/Nurse...)"
          value={staff.role}
          onChange={handleChange}
          required
        />
        <input
          name="specialization"
          placeholder="Specialization"
          value={staff.specialization}
          onChange={handleChange}
        />
        <button type="submit">Add Staff</button>
      </form>

      <hr />

      <h4>📋 Current Staff</h4>
      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Role</th>
            <th>Specialization</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {staffList.map((s) => (
            <tr key={s._id}>
              <td>{s.name}</td>
              <td>{s.role}</td>
              <td>{s.specialization}</td>
              <td>
                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(s._id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}*/

import { useState, useEffect } from 'react';
import axios from 'axios';
import { useRefresh } from '../contexts/RefreshContext'; // ✅ Import RefreshContext

export default function Staff() {
  const [staff, setStaff] = useState({
    name: '',
    role: '',
    specialization: ''
  });

  const [staffList, setStaffList] = useState([]);
  const { triggerRefresh } = useRefresh(); // ✅ Destructure the trigger

  const handleChange = (e) =>
    setStaff({ ...staff, [e.target.name]: e.target.value });

  const fetchStaff = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/staff');
      setStaffList(res.data);
    } catch (err) {
      console.error('Error fetching staff:', err);
    }
  };

  useEffect(() => {
    fetchStaff();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/staff', staff);
      setStaff({ name: '', role: '', specialization: '' });
      fetchStaff();
      triggerRefresh(); // ✅ Notify dashboard of update
    } catch (err) {
      alert('Error adding staff.');
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/staff/${id}`);
      setStaffList(staffList.filter((s) => s._id !== id));
      triggerRefresh(); // ✅ Notify dashboard of update
    } catch {
      alert('Failed to delete staff.');
    }
  };

  return (
    <div className="container mt-4">
      <h2>👨‍⚕️ Staff Administration</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Name"
          value={staff.name}
          onChange={handleChange}
          required
        />
        <input
          name="role"
          placeholder="Role (Doctor/Nurse...)"
          value={staff.role}
          onChange={handleChange}
          required
        />
        <input
          name="specialization"
          placeholder="Specialization"
          value={staff.specialization}
          onChange={handleChange}
        />
        <button type="submit">Add Staff</button>
      </form>

      <hr />

      <h4>📋 Current Staff</h4>
      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Role</th>
            <th>Specialization</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {staffList.map((s) => (
            <tr key={s._id}>
              <td>{s.name}</td>
              <td>{s.role}</td>
              <td>{s.specialization}</td>
              <td>
                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(s._id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}



