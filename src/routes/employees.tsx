import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { Search, Plus, MoreHorizontal } from 'lucide-react'

export const Route = createFileRoute('/employees')({
  component: Employees,
})

type Employee = {
  id: string
  name: string
  role: string
  department: string
  email: string
  salary: number
  startDate: string
  status: 'Active' | 'On Leave' | 'Inactive'
}

const employees: Employee[] = [
  { id: 'EMP001', name: 'Alice Johnson', role: 'Senior Engineer', department: 'Engineering', email: 'alice@company.com', salary: 9500, startDate: '2021-03-15', status: 'Active' },
  { id: 'EMP002', name: 'Bob Martinez', role: 'Sales Manager', department: 'Sales', email: 'bob@company.com', salary: 7800, startDate: '2019-07-01', status: 'Active' },
  { id: 'EMP003', name: 'Carol Smith', role: 'Marketing Lead', department: 'Marketing', email: 'carol@company.com', salary: 7200, startDate: '2020-11-20', status: 'Active' },
  { id: 'EMP004', name: 'David Lee', role: 'Backend Engineer', department: 'Engineering', email: 'david@company.com', salary: 8500, startDate: '2022-01-10', status: 'Active' },
  { id: 'EMP005', name: 'Eva Brown', role: 'HR Specialist', department: 'HR', email: 'eva@company.com', salary: 5800, startDate: '2020-05-05', status: 'Active' },
  { id: 'EMP006', name: 'Frank Wilson', role: 'DevOps Engineer', department: 'Engineering', email: 'frank@company.com', salary: 9000, startDate: '2021-08-30', status: 'On Leave' },
  { id: 'EMP007', name: 'Grace Taylor', role: 'Sales Rep', department: 'Sales', email: 'grace@company.com', salary: 5500, startDate: '2023-02-14', status: 'Active' },
  { id: 'EMP008', name: 'Henry Davis', role: 'Operations Manager', department: 'Operations', email: 'henry@company.com', salary: 8200, startDate: '2018-09-01', status: 'Active' },
  { id: 'EMP009', name: 'Iris White', role: 'Frontend Engineer', department: 'Engineering', email: 'iris@company.com', salary: 8000, startDate: '2022-06-20', status: 'Active' },
  { id: 'EMP010', name: 'Jack Harris', role: 'Content Strategist', department: 'Marketing', email: 'jack@company.com', salary: 6000, startDate: '2021-04-12', status: 'Inactive' },
]

const departments = ['All', 'Engineering', 'Sales', 'Marketing', 'Operations', 'HR']

const statusColors: Record<string, string> = {
  Active: 'bg-emerald-100 text-emerald-700',
  'On Leave': 'bg-amber-100 text-amber-700',
  Inactive: 'bg-gray-100 text-gray-500',
}

function StatusBadge({ status }: { status: string }) {
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${statusColors[status] ?? ''}`}>
      {status}
    </span>
  )
}

function Employees() {
  const [search, setSearch] = useState('')
  const [dept, setDept] = useState('All')

  const filtered = employees.filter((e) => {
    const matchesDept = dept === 'All' || e.department === dept
    const q = search.toLowerCase()
    const matchesSearch =
      !q ||
      e.name.toLowerCase().includes(q) ||
      e.role.toLowerCase().includes(q) ||
      e.email.toLowerCase().includes(q) ||
      e.id.toLowerCase().includes(q)
    return matchesDept && matchesSearch
  })

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search employees…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {departments.map((d) => (
            <button
              key={d}
              onClick={() => setDept(d)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors
                ${dept === d ? 'bg-indigo-600 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'}`}
            >
              {d}
            </button>
          ))}
          <button className="ml-2 flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 text-white rounded-lg text-xs font-medium hover:bg-indigo-700">
            <Plus className="w-3.5 h-3.5" /> Add Employee
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 text-xs text-gray-500 border-b border-gray-100">
                <th className="text-left px-5 py-3 font-medium">Employee</th>
                <th className="text-left px-5 py-3 font-medium hidden sm:table-cell">Department</th>
                <th className="text-right px-5 py-3 font-medium hidden md:table-cell">Salary / mo</th>
                <th className="text-left px-5 py-3 font-medium hidden lg:table-cell">Start Date</th>
                <th className="text-center px-5 py-3 font-medium">Status</th>
                <th className="px-3 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((emp) => (
                <tr key={emp.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-semibold text-xs shrink-0">
                        {emp.name.split(' ').map((n) => n[0]).join('')}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{emp.name}</p>
                        <p className="text-xs text-gray-400">{emp.role} · {emp.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-gray-600 hidden sm:table-cell">{emp.department}</td>
                  <td className="px-5 py-3.5 text-right font-medium text-gray-800 hidden md:table-cell">
                    ${emp.salary.toLocaleString()}
                  </td>
                  <td className="px-5 py-3.5 text-gray-500 hidden lg:table-cell">{emp.startDate}</td>
                  <td className="px-5 py-3.5 text-center">
                    <StatusBadge status={emp.status} />
                  </td>
                  <td className="px-3 py-3.5 text-gray-400 hover:text-gray-600 cursor-pointer">
                    <MoreHorizontal className="w-4 h-4" />
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-5 py-8 text-center text-gray-400 text-sm">
                    No employees found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="px-5 py-3 border-t border-gray-100 text-xs text-gray-400">
          Showing {filtered.length} of {employees.length} employees
        </div>
      </div>
    </div>
  )
}
