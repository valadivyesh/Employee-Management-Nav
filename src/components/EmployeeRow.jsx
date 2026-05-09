function EmployeeRow({ emp, index, deleteEmployee, startEdit }) {
  return (
    <tr className="text-center">
      <td className="text-muted">{index}</td>
      <td className="fw-semibold text-start">{emp.name}</td>
      <td>{emp.email}</td>
      <td>{emp.phone}</td>
      <td>
        <span className="badge bg-primary bg-opacity-10 text-primary border border-primary">
          {emp.department}
        </span>
      </td>
      <td>₹{Number(emp.salary).toLocaleString()}</td>
      <td>
        <span className={`badge ${emp.status === 'Active' ? 'bg-success' : 'bg-danger'}`}>
          {emp.status}
        </span>
      </td>
      <td>
        <button
          className="btn btn-sm btn-outline-warning me-1"
          onClick={() => startEdit(emp.id)}
          title="Edit"
        >
          <i className="bi bi-pencil-fill"></i>
        </button>
        <button
          className="btn btn-sm btn-outline-danger"
          onClick={() => deleteEmployee(emp.id)}
          title="Delete"
        >
          <i className="bi bi-trash-fill"></i>
        </button>
      </td>
    </tr>
  )
}

export default EmployeeRow