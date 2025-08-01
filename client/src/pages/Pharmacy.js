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

import { useState } from 'react';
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

