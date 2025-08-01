/*export default function Pharmacy() {
  return (
    <div>
      <h2>💊 Pharmacy Management</h2>
      <p>Track prescriptions, drug inventory, and dispensing.</p>

      <button className="btn btn-secondary mb-3">Add Prescription</button>

      <table className="table table-hover">
        <thead>
          <tr>
            <th>Drug</th>
            <th>Stock</th>
            <th>Prescribed To</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Amoxicillin</td>
            <td>145 units</td>
            <td>Jane Doe</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}*/

/*import { useState } from 'react';
import axios from 'axios';

export default function Pharmacy() {
  const [presc, setPresc] = useState({
    patientName: '',
    drugName: '',
    quantity: ''
  });

  const handleChange = e => setPresc({ ...presc, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/pharmacy', presc);
      alert('Prescription recorded!');
    } catch (err) {
      alert('Error saving prescription.');
    }
  };

  return (
    <div className="container mt-4">
      <h2>💊 Pharmacy Management</h2>
      <form onSubmit={handleSubmit}>
        <input name="patientName" placeholder="Patient Name" onChange={handleChange} required />
        <input name="drugName" placeholder="Drug Name" onChange={handleChange} required />
        <input name="quantity" type="number" placeholder="Quantity" onChange={handleChange} required />
        <button type="submit">Dispense</button>
      </form>
    </div>
  );
}
  */

/*import { useState, useEffect } from 'react';
import axios from 'axios';

export default function Pharmacy() {
  const [presc, setPresc] = useState({
    patientName: '',
    drugName: '',
    quantity: ''
  });

  const [records, setRecords] = useState([]);

  const handleChange = (e) =>
    setPresc({ ...presc, [e.target.name]: e.target.value });

  const fetchRecords = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/pharmacy');
      setRecords(res.data);
      console.log('Fetched records:', res.data);
    } catch (err) {
      console.error('Error fetching records:', err);
    }
  };

  useEffect(() => {
    fetchRecords();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/pharmacy', presc);
      setPresc({ patientName: '', drugName: '', quantity: '' });
      fetchRecords();
    } catch (err) {
      alert('Error saving prescription.');
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/pharmacy/${id}`);
      setRecords(records.filter((r) => r._id !== id));
    } catch {
      alert('Failed to delete.');
    }
  };

  return (
    <div className="container mt-4">
      <h2>💊 Pharmacy Management</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="patientName"
          placeholder="Patient Name"
          value={presc.patientName}
          onChange={handleChange}
          required
        />
        <input
          name="drugName"
          placeholder="Drug Name"
          value={presc.drugName}
          onChange={handleChange}
          required
        />
        <input
          name="quantity"
          type="number"
          placeholder="Quantity"
          value={presc.quantity}
          onChange={handleChange}
          required
        />
        <button type="submit">Dispense</button>
      </form>

      <hr />

      <h4>📝 Dispensed Prescriptions</h4>

      {records.length === 0 ? (
        <p>No prescriptions recorded yet.</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Patient</th>
              <th>Drug</th>
              <th>Qty</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {records.map((r) => (
              <tr key={r._id}>
                <td>{r.patientName}</td>
                <td>{r.drugName}</td>
                <td>{r.quantity}</td>
                <td>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => handleDelete(r._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}*/

import { useState, useEffect } from 'react';
import axios from 'axios';
import { useRefresh } from '../contexts/RefreshContext'; // ✅ import refresh context

export default function Pharmacy() {
  const [presc, setPresc] = useState({
    patientName: '',
    drugName: '',
    quantity: ''
  });

  const [records, setRecords] = useState([]);
  const { triggerRefresh } = useRefresh(); // ✅ use refresh trigger

  const handleChange = (e) =>
    setPresc({ ...presc, [e.target.name]: e.target.value });

  const fetchRecords = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/pharmacy');
      setRecords(res.data);
    } catch (err) {
      console.error('Error fetching records:', err);
    }
  };

  useEffect(() => {
    fetchRecords();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/pharmacy', presc);
      setPresc({ patientName: '', drugName: '', quantity: '' });
      fetchRecords();
      triggerRefresh(); // ✅ notify dashboard
    } catch (err) {
      alert('Error saving prescription.');
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/pharmacy/${id}`);
      setRecords(records.filter((r) => r._id !== id));
      triggerRefresh(); // ✅ notify dashboard
    } catch {
      alert('Failed to delete.');
    }
  };

  return (
    <div className="container mt-4">
      <h2>💊 Pharmacy Management</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="patientName"
          placeholder="Patient Name"
          value={presc.patientName}
          onChange={handleChange}
          required
        />
        <input
          name="drugName"
          placeholder="Drug Name"
          value={presc.drugName}
          onChange={handleChange}
          required
        />
        <input
          name="quantity"
          type="number"
          placeholder="Quantity"
          value={presc.quantity}
          onChange={handleChange}
          required
        />
        <button type="submit">Dispense</button>
      </form>

      <hr />

      <h4>📝 Dispensed Prescriptions</h4>

      {records.length === 0 ? (
        <p>No prescriptions recorded yet.</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Patient</th>
              <th>Drug</th>
              <th>Qty</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {records.map((r) => (
              <tr key={r._id}>
                <td>{r.patientName}</td>
                <td>{r.drugName}</td>
                <td>{r.quantity}</td>
                <td>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => handleDelete(r._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}




