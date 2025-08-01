export default function Reports() {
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
}
