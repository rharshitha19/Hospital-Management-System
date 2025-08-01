/*export default function Inventory() {
  return (
    <div>
      <h2>📦 Inventory Management</h2>
      <p>Track medical supplies and set low-stock alerts.</p>

      <button className="btn btn-info mb-3">New Item</button>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Item</th>
            <th>Quantity</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Surgical Gloves</td>
            <td>20</td>
            <td><span className="badge bg-danger">Low</span></td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}*/
import { useState } from 'react';
import axios from 'axios';

export default function Inventory() {
  const [item, setItem] = useState({
    itemName: '',
    quantity: '',
    lowThreshold: ''
  });

  const handleChange = (e) => setItem({ ...item, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/inventory', item);
      alert('Inventory item added/updated!');
    } catch (err) {
      alert('Error saving inventory.');
    }
  };

  return (
    <div className="container mt-4">
      <h2>📦 Inventory Management</h2>
      <form onSubmit={handleSubmit}>
        <input name="itemName" placeholder="Item Name" onChange={handleChange} required />
        <input name="quantity" type="number" placeholder="Quantity" onChange={handleChange} required />
        <input name="lowThreshold" type="number" placeholder="Low-Stock Threshold" onChange={handleChange} />
        <button type="submit">Save Item</button>
      </form>
    </div>
  );
}

