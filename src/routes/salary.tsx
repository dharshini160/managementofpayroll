import { createFileRoute } from '@tanstack/react-router'
import { useState, useEffect } from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'
import { Bar, Line } from 'react-chartjs-2'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, Title, Tooltip, Legend)

export const Route = createFileRoute('/salary')({
  component: SalaryTracking,
})

const departments = ['All', 'Engineering', 'Sales', 'Marketing', 'Operations', 'HR']

type SalaryRecord = {
  id: string
  name: string
  department: string
  role: string
  currentSalary: number
  previousSalary: number
  lastReview: string
  nextReview: string
}

const salaryData: SalaryRecord[] = [
  { id: 'EMP001', name: 'Alice Johnson', department: 'Engineering', role: 'Senior Engineer', currentSalary: 9500, previousSalary: 8800, lastReview: '2024-06-01', nextReview: '2025-06-01' },
  { id: 'EMP002', name: 'Bob Martinez', department: 'Sales', role: 'Sales Manager', currentSalary: 7800, previousSalary: 7800, lastReview: '2024-03-01', nextReview: '2025-03-01' },
  { id: 'EMP003', name: 'Carol Smith', department: 'Marketing', role: 'Marketing Lead', currentSalary: 7200, previousSalary: 6800, lastReview: '2024-07-15', nextReview: '2025-07-15' },
  { id: 'EMP004', name: 'David Lee', department: 'Engineering', role: 'Backend Engineer', currentSalary: 8500, previousSalary: 8000, lastReview: '2024-05-01', nextReview: '2025-05-01' },
  { id: 'EMP005', name: 'Eva Brown', department: 'HR', role: 'HR Specialist', currentSalary: 5800, previousSalary: 5500, lastReview: '2024-08-01', nextReview: '2025-08-01' },
  { id: 'EMP006', name: 'Frank Wilson', department: 'Engineering', role: 'DevOps Engineer', currentSalary: 9000, previousSalary: 9200, lastReview: '2024-04-01', nextReview: '2025-04-01' },
  { id: 'EMP007', name: 'Grace Taylor', department: 'Sales', role: 'Sales Rep', currentSalary: 5500, previousSalary: 5200, lastReview: '2024-09-01', nextReview: '2025-09-01' },
  { id: 'EMP008', name: 'Henry Davis', department: 'Operations', role: 'Operations Manager', currentSalary: 8200, previousSalary: 7900, lastReview: '2024-01-15', nextReview: '2025-01-15' },
  { id: 'EMP009', name: 'Iris White', department: 'Engineering', role: 'Frontend Engineer', currentSalary: 8000, previousSalary: 7500, lastReview: '2024-06-20', nextReview: '2025-06-20' },
  { id: 'EMP010', name: 'Jack Harris', department: 'Marketing', role: 'Content Strategist', currentSalary: 6000, previousSalary: 6000, lastReview: '2023-10-01', nextReview: '2024-10-01' },
]

const avgByDeptData = {
  labels: ['Engineering', 'Sales', 'Marketing', 'Operations', 'HR'],
  datasets: [
    {
      label: 'Avg Salary ($)',
      data: [
        Math.round(salaryData.filter(e => e.department === 'Engineering').reduce((s, e) => s + e.currentSalary, 0) / salaryData.filter(e => e.department === 'Engineering').length),
        Math.round(salaryData.filter(e => e.department === 'Sales').reduce((s, e) => s + e.currentSalary, 0) / salaryData.filter(e => e.department === 'Sales').length),
        Math.round(salaryData.filter(e => e.department === 'Marketing').reduce((s, e) => s + e.currentSalary, 0) / salaryData.filter(e => e.department === 'Marketing').length),
        Math.round(salaryData.filter(e => e.department === 'Operations').reduce((s, e) => s + e.currentSalary, 0) / salaryData.filter(e => e.department === 'Operations').length),
        Math.round(salaryData.filter(e => e.department === 'HR').reduce((s, e) => s + e.currentSalary, 0) / salaryData.filter(e => e.department === 'HR').length),
      ],
      backgroundColor: [
        'rgba(99, 102, 241, 0.8)',
        'rgba(16, 185, 129, 0.8)',
        'rgba(245, 158, 11, 0.8)',
        'rgba(239, 68, 68, 0.8)',
        'rgba(139, 92, 246, 0.8)',
      ],
      borderRadius: 6,
    },
  ],
}

const salaryTrendData = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  datasets: [
    {
      label: 'Engineering',
      data: [8200, 8200, 8400, 8400, 8600, 8750, 8750, 8900, 8900, 9000, 9100, 9250],
      borderColor: 'rgba(99, 102, 241, 1)',
      backgroundColor: 'transparent',
      tension: 0.3,
    },
    {
      label: 'Sales',
      data: [6400, 6400, 6500, 6500, 6600, 6600, 6650, 6700, 6700, 6700, 6750, 6650],
      borderColor: 'rgba(16, 185, 129, 1)',
      backgroundColor: 'transparent',
      tension: 0.3,
    },
  ],
}

function ChangeBadge({ current, previous }: { current: number; previous: number }) {
  const diff = current - previous
  const pct = previous > 0 ? ((diff / previous) * 100).toFixed(1) : '0'
  if (diff > 0) return <span className="flex items-center gap-0.5 text-emerald-600 text-xs font-medium"><TrendingUp className="w-3 h-3" />+{pct}%</span>
  if (diff < 0) return <span className="flex items-center gap-0.5 text-red-500 text-xs font-medium"><TrendingDown className="w-3 h-3" />{pct}%</span>
  return <span className="flex items-center gap-0.5 text-gray-400 text-xs font-medium"><Minus className="w-3 h-3" />0%</span>
}

function SalaryTracking() {
  const [mounted, setMounted] = useState(false)
  const [dept, setDept] = useState('All')
  useEffect(() => setMounted(true), [])

  const filtered = dept === 'All' ? salaryData : salaryData.filter((e) => e.department === dept)
  const totalPayroll = filtered.reduce((s, e) => s + e.currentSalary, 0)
  const avgSalary = Math.round(totalPayroll / filtered.length)

  return (
    <div className="space-y-5">
      {/* Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl shadow-sm p-4">
          <p className="text-xs text-gray-500">Total Monthly Payroll</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">${totalPayroll.toLocaleString()}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4">
          <p className="text-xs text-gray-500">Average Salary</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">${avgSalary.toLocaleString()}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4 col-span-2 sm:col-span-1">
          <p className="text-xs text-gray-500">Employees in View</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{filtered.length}</p>
        </div>
      </div>

      {/* Charts */}
      {mounted && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="bg-white rounded-xl shadow-sm p-5">
            <h2 className="text-sm font-semibold text-gray-700 mb-4">Avg Salary by Department</h2>
            <Bar
              data={avgByDeptData}
              options={{
                responsive: true,
                plugins: { legend: { display: false } },
                scales: { y: { beginAtZero: false, ticks: { callback: (v) => `$${(+v / 1000).toFixed(1)}k` } } },
              }}
            />
          </div>
          <div className="bg-white rounded-xl shadow-sm p-5">
            <h2 className="text-sm font-semibold text-gray-700 mb-4">Salary Trend (Eng vs Sales)</h2>
            <Line
              data={salaryTrendData}
              options={{
                responsive: true,
                plugins: { legend: { position: 'bottom' } },
                scales: { y: { ticks: { callback: (v) => `$${(+v / 1000).toFixed(1)}k` } } },
              }}
            />
          </div>
        </div>
      )}

      {/* Department Filter */}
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
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 text-xs text-gray-500 border-b border-gray-100">
                <th className="text-left px-5 py-3 font-medium">Employee</th>
                <th className="text-left px-5 py-3 font-medium hidden sm:table-cell">Role</th>
                <th className="text-right px-5 py-3 font-medium">Current Salary</th>
                <th className="text-right px-5 py-3 font-medium hidden md:table-cell">Change</th>
                <th className="text-left px-5 py-3 font-medium hidden lg:table-cell">Last Review</th>
                <th className="text-left px-5 py-3 font-medium hidden lg:table-cell">Next Review</th>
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
                        <p className="text-xs text-gray-400">{emp.department}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-gray-600 hidden sm:table-cell">{emp.role}</td>
                  <td className="px-5 py-3.5 text-right font-semibold text-gray-900">${emp.currentSalary.toLocaleString()}</td>
                  <td className="px-5 py-3.5 text-right hidden md:table-cell">
                    <ChangeBadge current={emp.currentSalary} previous={emp.previousSalary} />
                  </td>
                  <td className="px-5 py-3.5 text-gray-500 hidden lg:table-cell">{emp.lastReview}</td>
                  <td className="px-5 py-3.5 text-gray-500 hidden lg:table-cell">{emp.nextReview}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-5 py-3 border-t border-gray-100 text-xs text-gray-400">
          Showing {filtered.length} of {salaryData.length} employees
        </div>
      </div>
    </div>
  )
}
