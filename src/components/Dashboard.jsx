function Dashboard({ employees }) {
  const total = employees.length
  const active = employees.filter(e => e.status === 'Active').length
  const recent = employees[employees.length - 1]

  return (
    <div className="row g-3 mb-2">
      <div className="col-sm-4">
        <div className="card border-0 shadow-sm text-center py-3">
          <div className="display-6 fw-bold text-primary">{total}</div>
          <div className="text-muted small">Total Employees</div>
        </div>
      </div>

      <div className="col-sm-4">
        <div className="card border-0 shadow-sm text-center py-3">
          <div className="display-6 fw-bold text-success">{active}</div>
          <div className="text-muted small">Active Employees</div>
        </div>
      </div>

      <div className="col-sm-4">
        <div className="card border-0 shadow-sm text-center py-3">
          {recent ? (
            <>
              <div className="fw-bold text-dark">{recent.name}</div>
              <div className="text-muted small">Recently Added</div>
            </>
          ) : (
            <div className="text-muted small pt-2">No employees yet</div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Dashboard