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

import { useState } from 'react';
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
}

