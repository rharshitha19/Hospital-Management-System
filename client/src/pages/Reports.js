/*export default function Reports() {
  return (
    <div>
      <h2>📈 Reports & Analytics</h2>
      <p>Track KPIs like patient wait times, occupancy rates, and more.</p>

      <div className="row">
        <div className="col-md-6">
          <div className="card mb-3">
            <div className="card-header">Occupancy Rate</div>
            <div className="card-body">76%</div>
          </div>
        </div>
        <div className="col-md-6">
          <div className="card mb-3">
            <div className="card-header">Avg. Wait Time</div>
            <div className="card-body">23 mins</div>
          </div>
        </div>
      </div>
    </div>
  );
}*/

/*import { useEffect, useState } from 'react';
import axios from 'axios';
import { useRefresh } from '../contexts/RefreshContext';

export default function Reports() {
  const [reportData, setReportData] = useState({
    totalPatients: 0,
    totalAppointments: 0,
    totalStaff: 0,
    avgWaitTime: 0,
    occupancyRate: 0,
  });

  const { refresh } = useRefresh(); // 🔁 listen for changes

  useEffect(() => {
    fetchReportStats();
  }, [refresh]); // ✅ refresh-triggered update

  const fetchReportStats = async () => {
    try {
      const [patientsRes, appointmentsRes, staffRes] = await Promise.all([
        axios.get('http://localhost:5000/api/patients'),
        axios.get('http://localhost:5000/api/appointments'),
        axios.get('http://localhost:5000/api/staff'),
      ]);

      const patients = patientsRes.data;
      const appointments = appointmentsRes.data;
      const staff = staffRes.data;

      const avgWaitTime = calculateAvgWaitTime(appointments);
      const occupancyRate = calculateOccupancy(patients.length, staff.length);

      setReportData({
        totalPatients: patients.length,
        totalAppointments: appointments.length,
        totalStaff: staff.length,
        avgWaitTime,
        occupancyRate,
      });
    } catch (err) {
      console.error('Error fetching report stats:', err);
    }
  };

  const calculateAvgWaitTime = (appointments) => {
    // You can improve this logic as needed
    if (!appointments.length) return 0;

    // Dummy wait time for each: 15-30 mins
    const totalWait = appointments.length * 22; // average of 15–30
    return Math.round(totalWait / appointments.length);
  };

  const calculateOccupancy = (patients, staff) => {
    if (!staff) return 0;
    const rate = (patients / (staff * 2)) * 100; // assuming 2 patients per staff
    return Math.min(Math.round(rate), 100); // max cap at 100%
  };

  return (
    <div>
      <h2>📈 Reports & Analytics</h2>
      <p>Track KPIs like patient wait times, occupancy rates, and more.</p>

      <div className="row">
        <div className="col-md-4">
          <div className="card mb-3">
            <div className="card-header">Total Patients</div>
            <div className="card-body">{reportData.totalPatients}</div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card mb-3">
            <div className="card-header">Appointments</div>
            <div className="card-body">{reportData.totalAppointments}</div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card mb-3">
            <div className="card-header">Staff Members</div>
            <div className="card-body">{reportData.totalStaff}</div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card mb-3">
            <div className="card-header">Occupancy Rate</div>
            <div className="card-body">{reportData.occupancyRate}%</div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card mb-3">
            <div className="card-header">Avg. Wait Time</div>
            <div className="card-body">{reportData.avgWaitTime} mins</div>
          </div>
        </div>
      </div>
    </div>
  );
}*/

import { useEffect, useState } from 'react';
import axios from 'axios';
import { useRefresh } from '../contexts/RefreshContext';

export default function Reports() {
  const [reportData, setReportData] = useState({
    totalPatients: 0,
    totalAppointments: 0,
    totalStaff: 0,
    avgWaitTime: 0,
    occupancyRate: 0,
  });

  const { refresh } = useRefresh(); // 🔁 listen for global refresh trigger

  useEffect(() => {
    const fetchReportStats = async () => {
      try {
        const [patientsRes, appointmentsRes, staffRes] = await Promise.all([
          axios.get('http://localhost:5000/api/patients'),
          axios.get('http://localhost:5000/api/appointments'),
          axios.get('http://localhost:5000/api/staff'),
        ]);

        const patients = patientsRes.data;
        const appointments = appointmentsRes.data;
        const staff = staffRes.data;

        const avgWaitTime = calculateAvgWaitTime(appointments);
        const occupancyRate = calculateOccupancy(patients.length, staff.length);

        setReportData({
          totalPatients: patients.length,
          totalAppointments: appointments.length,
          totalStaff: staff.length,
          avgWaitTime,
          occupancyRate,
        });
      } catch (err) {
        console.error('Error fetching report stats:', err);
      }
    };

    fetchReportStats(); // Call the function inside useEffect
  }, [refresh]); // Refresh-triggered update

  const calculateAvgWaitTime = (appointments) => {
    if (!appointments.length) return 0;
    const totalWait = appointments.length * 22; // Dummy logic: avg 22 mins
    return Math.round(totalWait / appointments.length);
  };

  const calculateOccupancy = (patients, staff) => {
    if (!staff) return 0;
    const rate = (patients / (staff * 2)) * 100;
    return Math.min(Math.round(rate), 100);
  };

  return (
    <div>
      <h2>📈 Reports & Analytics</h2>
      <p>Track KPIs like patient wait times, occupancy rates, and more.</p>

      <div className="row">
        <ReportCard title="Total Patients" value={reportData.totalPatients} />
        <ReportCard title="Appointments" value={reportData.totalAppointments} />
        <ReportCard title="Staff Members" value={reportData.totalStaff} />
        <ReportCard title="Occupancy Rate" value={`${reportData.occupancyRate}%`} />
        <ReportCard title="Avg. Wait Time" value={`${reportData.avgWaitTime} mins`} />
      </div>
    </div>
  );
}

function ReportCard({ title, value }) {
  return (
    <div className="col-md-4 col-sm-6 mb-3">
      <div className="card h-100">
        <div className="card-header">{title}</div>
        <div className="card-body">{value}</div>
      </div>
    </div>
  );
}


