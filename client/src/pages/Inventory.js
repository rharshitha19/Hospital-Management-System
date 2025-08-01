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

/*import { useState } from 'react';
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
}*/

/*import { useState, useEffect } from 'react';
import axios from 'axios';

export default function Inventory() {
  const [item, setItem] = useState({
    itemName: '',
    quantity: '',
    lowThreshold: ''
  });

  const [items, setItems] = useState([]);

  const handleChange = (e) =>
    setItem({ ...item, [e.target.name]: e.target.value });

  const fetchItems = async () => {
    const res = await axios.get('http://localhost:5000/api/inventory');
    setItems(res.data);
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/inventory', item);
      setItem({ itemName: '', quantity: '', lowThreshold: '' });
      fetchItems();
    } catch (err) {
      alert('Error saving inventory.');
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/inventory/${id}`);
      setItems(items.filter(i => i._id !== id));
    } catch (err) {
      alert('Failed to delete item.');
    }
  };

  return (
    <div className="container mt-4">
      <h2>📦 Inventory Management</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="itemName"
          placeholder="Item Name"
          value={item.itemName}
          onChange={handleChange}
          required
        />
        <input
          name="quantity"
          type="number"
          placeholder="Quantity"
          value={item.quantity}
          onChange={handleChange}
          required
        />
        <input
          name="lowThreshold"
          type="number"
          placeholder="Low-Stock Threshold"
          value={item.lowThreshold}
          onChange={handleChange}
        />
        <button type="submit">Save Item</button>
      </form>

      <hr />

      <h4>📋 Inventory Items</h4>
      <table className="table">
        <thead>
          <tr>
            <th>Item</th>
            <th>Quantity</th>
            <th>Low Threshold</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {items.map((i) => (
            <tr key={i._id}>
              <td>{i.itemName}</td>
              <td>{i.quantity}</td>
              <td>{i.lowThreshold}</td>
              <td>
                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(i._id)}>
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

export default function Inventory() {
  const [item, setItem] = useState({
    itemName: '',
    quantity: '',
    lowThreshold: ''
  });

  const [items, setItems] = useState([]);
  const { triggerRefresh } = useRefresh(); // ✅ Get trigger function from context

  const handleChange = (e) =>
    setItem({ ...item, [e.target.name]: e.target.value });

  const fetchItems = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/inventory');
      setItems(res.data);
    } catch (err) {
      console.error('Failed to fetch inventory:', err);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/inventory', item);
      setItem({ itemName: '', quantity: '', lowThreshold: '' });
      fetchItems();
      triggerRefresh(); // ✅ Notify dashboard
    } catch (err) {
      alert('Error saving inventory.');
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/inventory/${id}`);
      setItems(items.filter(i => i._id !== id));
      triggerRefresh(); // ✅ Notify dashboard
    } catch (err) {
      alert('Failed to delete item.');
    }
  };

  return (
    <div className="container mt-4">
      <h2>📦 Inventory Management</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="itemName"
          placeholder="Item Name"
          value={item.itemName}
          onChange={handleChange}
          required
        />
        <input
          name="quantity"
          type="number"
          placeholder="Quantity"
          value={item.quantity}
          onChange={handleChange}
          required
        />
        <input
          name="lowThreshold"
          type="number"
          placeholder="Low-Stock Threshold"
          value={item.lowThreshold}
          onChange={handleChange}
        />
        <button type="submit">Save Item</button>
      </form>

      <hr />

      <h4>📋 Inventory Items</h4>
      <table className="table">
        <thead>
          <tr>
            <th>Item</th>
            <th>Quantity</th>
            <th>Low Threshold</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {items.map((i) => (
            <tr key={i._id}>
              <td>{i.itemName}</td>
              <td>{i.quantity}</td>
              <td>{i.lowThreshold}</td>
              <td>
                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(i._id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
          {items.length === 0 && (
            <tr>
              <td colSpan="4" className="text-center">No inventory items.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}



