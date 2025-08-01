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

/*import { useState } from 'react';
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
*/

/*import { useState, useEffect } from 'react';
import axios from 'axios';

export default function Lab() {
  const [test, setTest] = useState({
    patientName: '',
    testName: '',
    result: ''
  });

  const [tests, setTests] = useState([]);

  const handleChange = (e) => {
    setTest({ ...test, [e.target.name]: e.target.value });
  };

  const fetchTests = async () => {
    const res = await axios.get('http://localhost:5000/api/lab');
    setTests(res.data);
  };

  useEffect(() => {
    fetchTests();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/lab', test);
      setTest({ patientName: '', testName: '', result: '' });
      fetchTests();
    } catch (err) {
      alert('Error saving lab record.');
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/lab/${id}`);
      setTests(tests.filter((t) => t._id !== id));
    } catch {
      alert('Failed to delete record.');
    }
  };

  return (
    <div className="container mt-4">
      <h2>🔬 Laboratory & Radiology</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="patientName"
          placeholder="Patient Name"
          value={test.patientName}
          onChange={handleChange}
          required
        />
        <input
          name="testName"
          placeholder="Test Name"
          value={test.testName}
          onChange={handleChange}
          required
        />
        <input
          name="result"
          placeholder="Result/Report Link"
          value={test.result}
          onChange={handleChange}
        />
        <button type="submit">Submit Test</button>
      </form>

      <hr />

      <h4>🧾 Test Records</h4>
      <table className="table">
        <thead>
          <tr>
            <th>Patient</th>
            <th>Test</th>
            <th>Result</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {tests.map((t) => (
            <tr key={t._id}>
              <td>{t.patientName}</td>
              <td>{t.testName}</td>
              <td>{t.result}</td>
              <td>
                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(t._id)}>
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
import { useRefresh } from '../contexts/RefreshContext'; // ✅ import refresh context

export default function Lab() {
  const [test, setTest] = useState({
    patientName: '',
    testName: '',
    result: ''
  });

  const [tests, setTests] = useState([]);
  const { triggerRefresh } = useRefresh(); // ✅ trigger refresh

  const handleChange = (e) => {
    setTest({ ...test, [e.target.name]: e.target.value });
  };

  const fetchTests = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/lab');
      setTests(res.data);
    } catch (err) {
      console.error('Error fetching lab data:', err);
    }
  };

  useEffect(() => {
    fetchTests();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/lab', test);
      setTest({ patientName: '', testName: '', result: '' });
      fetchTests();
      triggerRefresh(); // ✅ notify dashboard
    } catch (err) {
      alert('Error saving lab record.');
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/lab/${id}`);
      setTests(tests.filter((t) => t._id !== id));
      triggerRefresh(); // ✅ notify dashboard
    } catch {
      alert('Failed to delete record.');
    }
  };

  return (
    <div className="container mt-4">
      <h2>🔬 Laboratory & Radiology</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="patientName"
          placeholder="Patient Name"
          value={test.patientName}
          onChange={handleChange}
          required
        />
        <input
          name="testName"
          placeholder="Test Name"
          value={test.testName}
          onChange={handleChange}
          required
        />
        <input
          name="result"
          placeholder="Result/Report Link"
          value={test.result}
          onChange={handleChange}
        />
        <button type="submit">Submit Test</button>
      </form>

      <hr />

      <h4>🧾 Test Records</h4>
      <table className="table">
        <thead>
          <tr>
            <th>Patient</th>
            <th>Test</th>
            <th>Result</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {tests.map((t) => (
            <tr key={t._id}>
              <td>{t.patientName}</td>
              <td>{t.testName}</td>
              <td>{t.result}</td>
              <td>
                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(t._id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
          {tests.length === 0 && (
            <tr>
              <td colSpan="4" className="text-center">No lab records yet.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

