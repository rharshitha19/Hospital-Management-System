/*export default function HR() {
  return (
    <div>
      <h2>👩‍💼 Human Resources</h2>
      <p>Payroll, staff profiles, and leave records.</p>

      <button className="btn btn-outline-secondary mb-3">View Payroll</button>

      <table className="table">
        <thead>
          <tr>
            <th>Employee</th>
            <th>Role</th>
            <th>Leave Balance</th>
            <th>Salary</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Nurse Priya</td>
            <td>Nurse</td>
            <td>12 days</td>
            <td>$3,200</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}*/

/*import { useState } from 'react';
import axios from 'axios';

export default function HR() {
  const [hrRec, setHrRec] = useState({
    staffName: '',
    leaveBalance: '',
    salary: ''
  });

  const handleChange = e => setHrRec({ ...hrRec, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/hr', hrRec);
      alert('HR record saved!');
    } catch (err) {
      alert('Error saving HR record.');
    }
  };

  return (
    <div className="container mt-4">
      <h2>👩‍💼 Human Resources</h2>
      <form onSubmit={handleSubmit}>
        <input name="staffName" placeholder="Staff Name" onChange={handleChange} required />
        <input name="leaveBalance" type="number" placeholder="Leave Balance (days)" onChange={handleChange} />
        <input name="salary" type="number" placeholder="Salary" onChange={handleChange} />
        <button type="submit">Save HR Record</button>
      </form>
    </div>
  );
}*/

/*import { useState, useEffect } from 'react';
import axios from 'axios';

export default function HR() {
  const [hrRec, setHrRec] = useState({
    staffName: '',
    leaveBalance: '',
    salary: ''
  });

  const [hrList, setHrList] = useState([]);

  const handleChange = (e) =>
    setHrRec({ ...hrRec, [e.target.name]: e.target.value });

  const fetchHR = async () => {
    const res = await axios.get('http://localhost:5000/api/hr');
    setHrList(res.data);
  };

  useEffect(() => {
    fetchHR();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/hr', hrRec);
      setHrRec({ staffName: '', leaveBalance: '', salary: '' });
      fetchHR();
    } catch (err) {
      alert('Error saving HR record.');
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/hr/${id}`);
      setHrList(hrList.filter((record) => record._id !== id));
    } catch {
      alert('Failed to delete HR record.');
    }
  };

  return (
    <div className="container mt-4">
      <h2>👩‍💼 Human Resources</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="staffName"
          placeholder="Staff Name"
          value={hrRec.staffName}
          onChange={handleChange}
          required
        />
        <input
          name="leaveBalance"
          type="number"
          placeholder="Leave Balance (days)"
          value={hrRec.leaveBalance}
          onChange={handleChange}
        />
        <input
          name="salary"
          type="number"
          placeholder="Salary"
          value={hrRec.salary}
          onChange={handleChange}
        />
        <button type="submit">Save HR Record</button>
      </form>

      <hr />

      <h4>📋 HR Records</h4>
      <table className="table">
        <thead>
          <tr>
            <th>Staff Name</th>
            <th>Leave Balance</th>
            <th>Salary</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {hrList.map((rec) => (
            <tr key={rec._id}>
              <td>{rec.staffName}</td>
              <td>{rec.leaveBalance}</td>
              <td>{rec.salary}</td>
              <td>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => handleDelete(rec._id)}
                >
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
import { useRefresh } from '../contexts/RefreshContext'; // ✅ Import context

export default function HR() {
  const [hrRec, setHrRec] = useState({
    staffName: '',
    leaveBalance: '',
    salary: ''
  });

  const [hrList, setHrList] = useState([]);
  const { triggerRefresh } = useRefresh(); // ✅ Get the refresh trigger

  const handleChange = (e) =>
    setHrRec({ ...hrRec, [e.target.name]: e.target.value });

  const fetchHR = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/hr');
      setHrList(res.data);
    } catch (err) {
      console.error('Error fetching HR records:', err);
    }
  };

  useEffect(() => {
    fetchHR();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/hr', hrRec);
      setHrRec({ staffName: '', leaveBalance: '', salary: '' });
      fetchHR();
      triggerRefresh(); // ✅ Update dashboard
    } catch (err) {
      alert('Error saving HR record.');
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/hr/${id}`);
      setHrList(hrList.filter((record) => record._id !== id));
      triggerRefresh(); // ✅ Update dashboard
    } catch {
      alert('Failed to delete HR record.');
    }
  };

  return (
    <div className="container mt-4">
      <h2>👩‍💼 Human Resources</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="staffName"
          placeholder="Staff Name"
          value={hrRec.staffName}
          onChange={handleChange}
          required
        />
        <input
          name="leaveBalance"
          type="number"
          placeholder="Leave Balance (days)"
          value={hrRec.leaveBalance}
          onChange={handleChange}
        />
        <input
          name="salary"
          type="number"
          placeholder="Salary"
          value={hrRec.salary}
          onChange={handleChange}
        />
        <button type="submit">Save HR Record</button>
      </form>

      <hr />

      <h4>📋 HR Records</h4>
      <table className="table">
        <thead>
          <tr>
            <th>Staff Name</th>
            <th>Leave Balance</th>
            <th>Salary</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {hrList.map((rec) => (
            <tr key={rec._id}>
              <td>{rec.staffName}</td>
              <td>{rec.leaveBalance}</td>
              <td>{rec.salary}</td>
              <td>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => handleDelete(rec._id)}
                >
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



