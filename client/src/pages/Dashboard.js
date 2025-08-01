export default function Dashboard() {
  return (
    <div>
      <h2>📊 Dashboard</h2>
      <p>Real-time statistics on patients, appointments, and financials.</p>

      <div className="row mt-4">
        <div className="col-md-3">
          <div className="card text-white bg-primary mb-3">
            <div className="card-body">
              <h5 className="card-title">Total Patients</h5>
              <p className="card-text">1,254</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-white bg-success mb-3">
            <div className="card-body">
              <h5 className="card-title">Appointments Today</h5>
              <p className="card-text">83</p>
            </div>
          </div>
        </div>
        {/* Add more cards as needed */}
      </div>
    </div>
  );
}
