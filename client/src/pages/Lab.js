/*export default function Lab() {
  return (
    <div>
      <h2>🔬 Laboratory & Radiology</h2>
      <p>Manage test orders, upload images, and generate reports.</p>

      <button className="btn btn-outline-primary mb-3">Order Test</button>

      <table className="table">
        <thead>
          <tr>
            <th>Test</th>
            <th>Patient</th>
            <th>Status</th>
            <th>Report</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>X-Ray</td>
            <td>Alex Kim</td>
            <td>Completed</td>
            <td><button className="btn btn-sm btn-link">Download</button></td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
*/

import { useState } from 'react';
import axios from 'axios';

export default function Lab() {
  const [test, setTest] = useState({
    patientName: '',
    testName: '',
    result: ''
  });

  const handleChange = e => setTest({ ...test, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/lab', test);
      alert('Lab test recorded!');
    } catch (err) {
      alert('Error saving lab record.');
    }
  };

  return (
    <div className="container mt-4">
      <h2>🔬 Laboratory & Radiology</h2>
      <form onSubmit={handleSubmit}>
        <input name="patientName" placeholder="Patient Name" onChange={handleChange} required />
        <input name="testName" placeholder="Test Name" onChange={handleChange} required />
        <input name="result" placeholder="Result/Report Link" onChange={handleChange} />
        <button type="submit">Submit Test</button>
      </form>
    </div>
  );
}
