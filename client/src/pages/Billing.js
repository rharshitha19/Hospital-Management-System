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

import { useState } from 'react';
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
}

