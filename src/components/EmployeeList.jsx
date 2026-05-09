import EmployeeRow from './EmployeeRow'

function EmployeeList({ employees, deleteEmployee, startEdit, clearAllEmployees }) {
  return (
    <div className="card shadow-sm border-0">
      <div className="card-header bg-dark text-white d-flex justify-content-between align-items-center">
        <span>
          <i className="bi bi-table me-2"></i>
          Employee List
          <span className="badge bg-secondary ms-2">{employees.length}</span>
        </span>
        {employees.length > 0 && (
          <button className="btn btn-sm btn-danger" onClick={clearAllEmployees}>
            <i className="bi bi-trash3-fill me-1"></i>
            Clear All
          </button>
        )}
      </div>

      <div className="card-body p-0">
        {employees.length === 0 ? (
          <div className="text-center py-5 text-muted">
            <i className="bi bi-inbox display-4 d-block mb-2"></i>
            No Employees Found. Add one using the form.
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover table-bordered mb-0 align-middle">
              <thead className="table-light text-center">
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Department</th>
                  <th>Salary</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((emp, index) => (
                  <EmployeeRow
                    key={emp.id}
                    emp={emp}
                    index={index + 1}
                    deleteEmployee={deleteEmployee}
                    startEdit={startEdit}
                  />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export default EmployeeList