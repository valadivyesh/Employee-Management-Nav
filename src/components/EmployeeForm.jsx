import { useState, useEffect } from 'react'

const empty = { name: '', email: '', phone: '', department: '', salary: '', status: 'Active' }

function EmployeeForm({ addEmployee, updateEmployee, editTarget, setEditTarget }) {
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (editTarget) {
      setForm(editTarget)
      setErrors({})
    } else {
      setForm(empty)
    }
  }, [editTarget])

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '' })
  }

  function validate() {
    const newErrors = {}
    if (!form.name.trim()) newErrors.name = 'Name is required'
    if (!form.email.trim()) newErrors.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = 'Invalid email format'
    if (!form.phone.trim()) newErrors.phone = 'Phone is required'
    else if (!/^\d{10}$/.test(form.phone)) newErrors.phone = 'Phone must be 10 digits'
    if (!form.department.trim()) newErrors.department = 'Department is required'
    if (!form.salary) newErrors.salary = 'Salary is required'
    else if (isNaN(form.salary) || Number(form.salary) <= 0) newErrors.salary = 'Enter a valid salary'
    return newErrors
  }

  function handleSubmit(e) {
    e.preventDefault()
    const found = validate()
    if (Object.keys(found).length > 0) {
      setErrors(found)
      return
    }
    if (editTarget) {
      updateEmployee(editTarget.id, form)
    } else {
      addEmployee(form)
    }
    setForm(empty)
    setErrors({})
  }

  function handleCancel() {
    setEditTarget(null)
    setForm(empty)
    setErrors({})
  }

  return (
    <div className="card shadow-sm border-0">
      <div className={`card-header fw-semibold ${editTarget ? 'bg-warning text-dark' : 'bg-primary text-white'}`}>
        <i className={`bi ${editTarget ? 'bi-pencil-fill' : 'bi-person-plus-fill'} me-2`}></i>
        {editTarget ? 'Edit Employee' : 'Add Employee'}
      </div>

      <div className="card-body">
        <form onSubmit={handleSubmit} noValidate>

          <div className="mb-3">
            <label className="form-label fw-semibold">Full Name</label>
            <input
              type="text"
              name="name"
              className={`form-control ${errors.name ? 'is-invalid' : ''}`}
              placeholder="e.g. Ravi Patel"
              value={form.name}
              onChange={handleChange}
            />
            {errors.name && <div className="invalid-feedback">{errors.name}</div>}
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Email</label>
            <input
              type="email"
              name="email"
              className={`form-control ${errors.email ? 'is-invalid' : ''}`}
              placeholder="e.g. ravi@company.com"
              value={form.email}
              onChange={handleChange}
            />
            {errors.email && <div className="invalid-feedback">{errors.email}</div>}
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Phone (10 digits)</label>
            <input
              type="text"
              name="phone"
              className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
              placeholder="e.g. 9876543210"
              value={form.phone}
              onChange={handleChange}
            />
            {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Department</label>
            <select
              name="department"
              className={`form-select ${errors.department ? 'is-invalid' : ''}`}
              value={form.department}
              onChange={handleChange}
            >
              <option value="">-- Select Department --</option>
              <option>Engineering</option>
              <option>Marketing</option>
              <option>HR</option>
              <option>Finance</option>
              <option>Design</option>
              <option>Sales</option>
            </select>
            {errors.department && <div className="invalid-feedback">{errors.department}</div>}
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Salary (₹)</label>
            <input
              type="number"
              name="salary"
              className={`form-control ${errors.salary ? 'is-invalid' : ''}`}
              placeholder="e.g. 50000"
              value={form.salary}
              onChange={handleChange}
            />
            {errors.salary && <div className="invalid-feedback">{errors.salary}</div>}
          </div>

          <div className="mb-4">
            <label className="form-label fw-semibold">Status</label>
            <select
              name="status"
              className="form-select"
              value={form.status}
              onChange={handleChange}
            >
              <option>Active</option>
              <option>Inactive</option>
            </select>
          </div>

          <div className="d-grid gap-2">
            <button type="submit" className={`btn ${editTarget ? 'btn-warning' : 'btn-primary'}`}>
              <i className={`bi ${editTarget ? 'bi-save2-fill' : 'bi-plus-circle-fill'} me-2`}></i>
              {editTarget ? 'Update Employee' : 'Add Employee'}
            </button>

            {editTarget && (
              <button type="button" className="btn btn-outline-secondary" onClick={handleCancel}>
                Cancel
              </button>
            )}
          </div>

        </form>
      </div>
    </div>
  )
}

export default EmployeeForm