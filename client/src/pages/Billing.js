/*export default function Billing() {
  return (
    <div>
      <h2>💳 Billing & Invoicing</h2>
      <p>Automated bill generation and insurance claim processing.</p>

      <button className="btn btn-warning mb-3">Generate Bill</button>

      <table className="table">
        <thead>
          <tr>
            <th>Patient</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Insurance</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Michael Lee</td>
            <td>$320</td>
            <td>Paid</td>
            <td>Yes</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}*/

/*import { useState } from 'react';
import axios from 'axios';

export default function Billing() {
  const [bill, setBill] = useState({
    patientName: '',
    service: '',
    amount: '',
    insurance: '',
  });

  const handleChange = (e) => {
    setBill({ ...bill, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/billing', bill);
      alert('Billing recorded!');
    } catch (err) {
      alert('Failed to record billing.');
    }
  };

  return (
    <div className="container mt-4">
      <h2>💳 Billing & Invoicing</h2>
      <form onSubmit={handleSubmit}>
        <input name="patientName" placeholder="Patient Name" onChange={handleChange} required />
        <input name="service" placeholder="Service Provided" onChange={handleChange} required />
        <input name="amount" type="number" placeholder="Amount" onChange={handleChange} required />
        <input name="insurance" placeholder="Insurance Details" onChange={handleChange} />
        <button type="submit">Generate Bill</button>
      </form>
    </div>
  );
}*/

/*import { useEffect, useState } from 'react';
import axios from 'axios';

export default function Billing() {
  const [bill, setBill] = useState({
    patientName: '',
    service: '',
    amount: '',
    insurance: '',
  });

  const [bills, setBills] = useState([]);

  const handleChange = (e) => {
    setBill({ ...bill, [e.target.name]: e.target.value });
  };

  const fetchBills = async () => {
    const res = await axios.get('http://localhost:5000/api/billing');
    setBills(res.data);
  };

  useEffect(() => {
    fetchBills();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/billing', bill);
      setBill({ patientName: '', service: '', amount: '', insurance: '' });
      fetchBills(); // refresh list
    } catch (err) {
      alert('Failed to record billing.');
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/billing/${id}`);
      setBills(bills.filter((b) => b._id !== id));
    } catch (err) {
      alert('Delete failed.');
    }
  };

  return (
    <div className="container mt-4">
      <h2>💳 Billing & Invoicing</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="patientName"
          placeholder="Patient Name"
          value={bill.patientName}
          onChange={handleChange}
          required
        />
        <input
          name="service"
          placeholder="Service Provided"
          value={bill.service}
          onChange={handleChange}
          required
        />
        <input
          name="amount"
          type="number"
          placeholder="Amount"
          value={bill.amount}
          onChange={handleChange}
          required
        />
        <input
          name="insurance"
          placeholder="Insurance Details"
          value={bill.insurance}
          onChange={handleChange}
        />
        <button type="submit">Generate Bill</button>
      </form>

      <hr />

      <h4>📄 Existing Bills</h4>
      <table className="table">
        <thead>
          <tr>
            <th>Patient</th>
            <th>Service</th>
            <th>Amount</th>
            <th>Insurance</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {bills.map((b) => (
            <tr key={b._id}>
              <td>{b.patientName}</td>
              <td>{b.service}</td>
              <td>₹{b.amount}</td>
              <td>{b.insurance || '-'}</td>
              <td>
                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(b._id)}>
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

import { useEffect, useState } from 'react';
import axios from 'axios';
import { useRefresh } from '../contexts/RefreshContext'; // ✅ import refresh hook

export default function Billing() {
  const [bill, setBill] = useState({
    patientName: '',
    service: '',
    amount: '',
    insurance: '',
  });

  const [bills, setBills] = useState([]);
  const { triggerRefresh } = useRefresh(); // ✅ get refresh trigger

  const handleChange = (e) => {
    setBill({ ...bill, [e.target.name]: e.target.value });
  };

  const fetchBills = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/billing');
      setBills(res.data);
    } catch (err) {
      console.error('Failed to fetch bills:', err);
    }
  };

  useEffect(() => {
    fetchBills();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/billing', bill);
      setBill({ patientName: '', service: '', amount: '', insurance: '' });
      fetchBills();         // locally update list
      triggerRefresh();     // ✅ notify dashboard
    } catch (err) {
      alert('Failed to record billing.');
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/billing/${id}`);
      setBills(bills.filter((b) => b._id !== id));
      triggerRefresh();     // ✅ notify dashboard
    } catch (err) {
      alert('Delete failed.');
    }
  };

  return (
    <div className="container mt-4">
      <h2>💳 Billing & Invoicing</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="patientName"
          placeholder="Patient Name"
          value={bill.patientName}
          onChange={handleChange}
          required
        />
        <input
          name="service"
          placeholder="Service Provided"
          value={bill.service}
          onChange={handleChange}
          required
        />
        <input
          name="amount"
          type="number"
          placeholder="Amount"
          value={bill.amount}
          onChange={handleChange}
          required
        />
        <input
          name="insurance"
          placeholder="Insurance Details"
          value={bill.insurance}
          onChange={handleChange}
        />
        <button type="submit">Generate Bill</button>
      </form>

      <hr />

      <h4>📄 Existing Bills</h4>
      <table className="table">
        <thead>
          <tr>
            <th>Patient</th>
            <th>Service</th>
            <th>Amount</th>
            <th>Insurance</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {bills.map((b) => (
            <tr key={b._id}>
              <td>{b.patientName}</td>
              <td>{b.service}</td>
              <td>₹{b.amount}</td>
              <td>{b.insurance || '-'}</td>
              <td>
                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(b._id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
          {bills.length === 0 && (
            <tr>
              <td colSpan="5" className="text-center">No billing records found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}



