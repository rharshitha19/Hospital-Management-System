/*export default function Patients() {
  return (
    <div>
      <h2>🧑‍⚕️ Patient Management</h2>
      <p>Store medical history, diagnoses, and demographics.</p>

      <button className="btn btn-success mb-3">Add New Patient</button>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Name</th>
            <th>DOB</th>
            <th>Gender</th>
            <th>Diagnosis</th>
            <th>Actions</th>
          </tr>
        </thead>
      </table>
    </div>
  );
}*/

/*import { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import axios from 'axios';

export default function Patients() {
  const [patients, setPatients] = useState([]);
  const [form, setForm] = useState({
    name: '',
    dob: '',
    gender: '',
    diagnosis: '',
  });

  // Fetch patients from backend
  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = () => {
    axios
      .get('http://localhost:5000/api/patients')
      .then((res) => setPatients(res.data))
      .catch((err) => console.error('Error fetching patients:', err));
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .post('http://localhost:5000/api/patients', form)
      .then(() => {
        setForm({ name: '', dob: '', gender: '', diagnosis: '' });
        fetchPatients(); // refresh the patient list
      })
      .catch((err) => console.error('Error adding patient:', err));
  };

  return (
    <Layout>
      <h2>👩‍⚕️ Patient Management</h2>
      <p>Store medical history, diagnoses, and demographics.</p>

      <form onSubmit={handleSubmit} className="mb-4">
        <div className="row g-2">
          <div className="col-md-3">
            <input
              type="text"
              className="form-control"
              name="name"
              placeholder="Patient Name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-2">
            <input
              type="date"
              className="form-control"
              name="dob"
              value={form.dob}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-2">
            <select
              className="form-select"
              name="gender"
              value={form.gender}
              onChange={handleChange}
              required
            >
              <option value="">Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div className="col-md-3">
            <input
              type="text"
              className="form-control"
              name="diagnosis"
              placeholder="Diagnosis"
              value={form.diagnosis}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-2">
            <button className="btn btn-success w-100" type="submit">
              ➕ Add Patient
            </button>
          </div>
        </div>
      </form>

      <table className="table table-bordered">
        <thead className="table-light">
          <tr>
            <th>Name</th>
            <th>DOB</th>
            <th>Gender</th>
            <th>Diagnosis</th>
          </tr>
        </thead>
        <tbody>
          {patients.length > 0 ? (
            patients.map((p, i) => (
              <tr key={i}>
                <td>{p.name}</td>
                <td>{p.dob?.substring(0, 10)}</td>
                <td>{p.gender}</td>
                <td>{p.diagnosis}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" className="text-center">
                No patients found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </Layout>
  );
}*/
/*import { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import axios from 'axios';

export default function Patients() {
  const [patients, setPatients] = useState([]);
  const [form, setForm] = useState({
    name: '',
    dob: '',
    gender: '',
    diagnosis: '',
  });

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = () => {
    axios
      .get('http://localhost:5000/api/patients')
      .then((res) => setPatients(res.data))
      .catch((err) => console.error('Error fetching patients:', err));
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .post('http://localhost:5000/api/patients', form)
      .then(() => {
        setForm({ name: '', dob: '', gender: '', diagnosis: '' });
        fetchPatients();
      })
      .catch((err) => console.error('Error adding patient:', err));
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this patient?')) {
      axios
        .delete(`http://localhost:5000/api/patients/${id}`)
        .then(() => fetchPatients())
        .catch((err) => console.error('Error deleting patient:', err));
    }
  };

  return (
    <Layout>
      <h2>👩‍⚕️ Patient Management</h2>
      <p>Store medical history, diagnoses, and demographics.</p>

      <form onSubmit={handleSubmit} className="mb-4">
        <div className="row g-2">
          <div className="col-md-3">
            <input
              type="text"
              className="form-control"
              name="name"
              placeholder="Patient Name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-2">
            <input
              type="date"
              className="form-control"
              name="dob"
              value={form.dob}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-2">
            <select
              className="form-select"
              name="gender"
              value={form.gender}
              onChange={handleChange}
              required
            >
              <option value="">Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div className="col-md-3">
            <input
              type="text"
              className="form-control"
              name="diagnosis"
              placeholder="Diagnosis"
              value={form.diagnosis}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-2">
            <button className="btn btn-success w-100" type="submit">
              ➕ Add Patient
            </button>
          </div>
        </div>
      </form>

      <table className="table table-bordered">
        <thead className="table-light">
          <tr>
            <th>Name</th>
            <th>DOB</th>
            <th>Gender</th>
            <th>Diagnosis</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {patients.length > 0 ? (
            patients.map((p) => (
              <tr key={p._id}>
                <td>{p.name}</td>
                <td>{p.dob?.substring(0, 10)}</td>
                <td>{p.gender}</td>
                <td>{p.diagnosis}</td>
                <td>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => handleDelete(p._id)}
                  >
                    🗑️ Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center">
                No patients found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </Layout>
  );
}*/

import { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import axios from 'axios';
import { useRefresh } from '../contexts/RefreshContext'; // ✅ import context

export default function Patients() {
  const [patients, setPatients] = useState([]);
  const [form, setForm] = useState({
    name: '',
    dob: '',
    gender: '',
    diagnosis: '',
  });

  const { triggerRefresh } = useRefresh(); // ✅ get the trigger function

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = () => {
    axios
      .get('http://localhost:5000/api/patients')
      .then((res) => setPatients(res.data))
      .catch((err) => console.error('Error fetching patients:', err));
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .post('http://localhost:5000/api/patients', form)
      .then(() => {
        setForm({ name: '', dob: '', gender: '', diagnosis: '' });
        fetchPatients();
        triggerRefresh(); // ✅ dashboard update
      })
      .catch((err) => console.error('Error adding patient:', err));
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this patient?')) {
      axios
        .delete(`http://localhost:5000/api/patients/${id}`)
        .then(() => {
          fetchPatients();
          triggerRefresh(); // ✅ dashboard update
        })
        .catch((err) => console.error('Error deleting patient:', err));
    }
  };

  return (
    <Layout>
      <h2>👩‍⚕️ Patient Management</h2>
      <p>Store medical history, diagnoses, and demographics.</p>

      <form onSubmit={handleSubmit} className="mb-4">
        <div className="row g-2">
          <div className="col-md-3">
            <input
              type="text"
              className="form-control"
              name="name"
              placeholder="Patient Name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-2">
            <input
              type="date"
              className="form-control"
              name="dob"
              value={form.dob}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-2">
            <select
              className="form-select"
              name="gender"
              value={form.gender}
              onChange={handleChange}
              required
            >
              <option value="">Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div className="col-md-3">
            <input
              type="text"
              className="form-control"
              name="diagnosis"
              placeholder="Diagnosis"
              value={form.diagnosis}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-2">
            <button className="btn btn-success w-100" type="submit">
              ➕ Add Patient
            </button>
          </div>
        </div>
      </form>

      <table className="table table-bordered">
        <thead className="table-light">
          <tr>
            <th>Name</th>
            <th>DOB</th>
            <th>Gender</th>
            <th>Diagnosis</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {patients.length > 0 ? (
            patients.map((p) => (
              <tr key={p._id}>
                <td>{p.name}</td>
                <td>{p.dob?.substring(0, 10)}</td>
                <td>{p.gender}</td>
                <td>{p.diagnosis}</td>
                <td>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => handleDelete(p._id)}
                  >
                    🗑️ Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center">
                No patients found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </Layout>
  );
}


