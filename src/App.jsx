import { useState, useEffect } from 'react'
import Dashboard from './components/Dashboard'
import EmployeeForm from './components/EmployeeForm'
import EmployeeList from './components/EmployeeList'

function App() {
  const [employees, setEmployees] = useState(() => {
    const stored = localStorage.getItem('employees')
    return stored ? JSON.parse(stored) : []
  })

  const [editTarget, setEditTarget] = useState(null)

  useEffect(() => {
    localStorage.setItem('employees', JSON.stringify(employees))
  }, [employees])

  function addEmployee(emp) {
    const newEmp = { ...emp, id: Date.now(), status: 'Active' }
    setEmployees([...employees, newEmp])
  }

  function deleteEmployee(id) {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      setEmployees(employees.filter(e => e.id !== id))
      if (editTarget && editTarget.id === id) setEditTarget(null)
    }
  }

  function startEdit(id) {
    const emp = employees.find(e => e.id === id)
    setEditTarget(emp)
  }

  function updateEmployee(id, updated) {
    setEmployees(employees.map(e => (e.id === id ? { ...e, ...updated } : e)))
    setEditTarget(null)
  }

  function clearAllEmployees() {
    if (window.confirm('Clear all employee records?')) {
      setEmployees([])
      setEditTarget(null)
    }
  }

  return (
    <div className="bg-light min-vh-100">
      <nav className="navbar navbar-dark bg-primary px-4">
        <span className="navbar-brand fw-bold fs-4">
          <i className="bi bi-people-fill me-2"></i>
          Employee Management System
        </span>
      </nav>

      <div className="container py-4">
        <Dashboard employees={employees} />

        <div className="row g-4 mt-1">
          <div className="col-lg-4">
            <EmployeeForm
              addEmployee={addEmployee}
              updateEmployee={updateEmployee}
              editTarget={editTarget}
              setEditTarget={setEditTarget}
            />
          </div>

          <div className="col-lg-8">
            <EmployeeList
              employees={employees}
              deleteEmployee={deleteEmployee}
              startEdit={startEdit}
              clearAllEmployees={clearAllEmployees}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default App