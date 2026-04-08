import { createFileRoute } from '@tanstack/react-router'
import { useState, useEffect } from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js'
import { Bar, Line, Doughnut } from 'react-chartjs-2'
import { DollarSign, Users, FileText, TrendingUp } from 'lucide-react'

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
)

export const Route = createFileRoute('/')({
  component: Dashboard,
})

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

const payrollExpenseData = {
  labels: months,
  datasets: [
    {
      label: 'Payroll ($)',
      data: [410000, 415000, 418000, 420000, 425000, 430000, 428000, 435000, 440000, 445000, 448000, 455000],
      backgroundColor: 'rgba(99, 102, 241, 0.75)',
      borderRadius: 6,
    },
  ],
}

const headcountData = {
  labels: months,
  datasets: [
    {
      label: 'Employees',
      data: [82, 84, 85, 87, 89, 91, 90, 92, 94, 95, 96, 98],
      borderColor: 'rgb(16, 185, 129)',
      backgroundColor: 'rgba(16, 185, 129, 0.1)',
      fill: true,
      tension: 0.4,
      pointBackgroundColor: 'rgb(16, 185, 129)',
    },
  ],
}

const departmentPayrollData = {
  labels: ['Engineering', 'Sales', 'Marketing', 'Operations', 'HR'],
  datasets: [
    {
      data: [38, 24, 16, 14, 8],
      backgroundColor: [
        'rgba(99, 102, 241, 0.85)',
        'rgba(16, 185, 129, 0.85)',
        'rgba(245, 158, 11, 0.85)',
        'rgba(239, 68, 68, 0.85)',
        'rgba(139, 92, 246, 0.85)',
      ],
      borderWidth: 0,
    },
  ],
}

const stats = [
  { title: 'Total Payroll (Monthly)', value: '$455,000', change: '+1.6%', icon: DollarSign, color: 'bg-indigo-500' },
  { title: 'Total Employees', value: '98', change: '+2', icon: Users, color: 'bg-emerald-500' },
  { title: 'Pay Slips Issued', value: '98', change: 'This month', icon: FileText, color: 'bg-amber-500' },
  { title: 'Avg. Salary', value: '$4,643', change: '+1.2%', icon: TrendingUp, color: 'bg-violet-500' },
]

const recentPayroll = [
  { id: 'PR-2024-12', period: 'December 2024', amount: '$455,000', employees: 98, status: 'Paid', date: 'Dec 31, 2024' },
  { id: 'PR-2024-11', period: 'November 2024', amount: '$448,000', employees: 96, status: 'Paid', date: 'Nov 30, 2024' },
  { id: 'PR-2024-10', period: 'October 2024', amount: '$445,000', employees: 95, status: 'Paid', date: 'Oct 31, 2024' },
  { id: 'PR-2024-09', period: 'September 2024', amount: '$440,000', employees: 94, status: 'Paid', date: 'Sep 30, 2024' },
  { id: 'PR-2024-08', period: 'August 2024', amount: '$435,000', employees: 92, status: 'Paid', date: 'Aug 31, 2024' },
]

function StatusBadge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    Paid: 'bg-emerald-100 text-emerald-700',
    Pending: 'bg-amber-100 text-amber-700',
    Processing: 'bg-blue-100 text-blue-700',
  }
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${colors[status] ?? 'bg-gray-100 text-gray-600'}`}>
      {status}
    </span>
  )
}

function Dashboard() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  return (
    <div className="space-y-6">
      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {stats.map((stat) => (
          <div key={stat.title} className="bg-white rounded-xl shadow-sm p-5 flex items-center gap-4">
            <div className={`${stat.color} p-3 rounded-lg shrink-0`}>
              <stat.icon className="w-5 h-5 text-white" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-gray-500 truncate">{stat.title}</p>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-xs text-emerald-600 font-medium">{stat.change}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      {mounted && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="bg-white rounded-xl shadow-sm p-5">
            <h2 className="text-sm font-semibold text-gray-700 mb-4">Monthly Payroll Expense</h2>
            <Bar
              data={payrollExpenseData}
              options={{
                responsive: true,
                plugins: { legend: { display: false } },
                scales: { y: { beginAtZero: false, ticks: { callback: (v) => `$${(+v / 1000).toFixed(0)}k` } } },
              }}
            />
          </div>

          <div className="bg-white rounded-xl shadow-sm p-5">
            <h2 className="text-sm font-semibold text-gray-700 mb-4">Headcount Growth</h2>
            <Line
              data={headcountData}
              options={{
                responsive: true,
                plugins: { legend: { display: false } },
                scales: { y: { beginAtZero: false } },
              }}
            />
          </div>

          <div className="bg-white rounded-xl shadow-sm p-5">
            <h2 className="text-sm font-semibold text-gray-700 mb-4">Payroll by Department</h2>
            <div className="max-w-xs mx-auto">
              <Doughnut
                data={departmentPayrollData}
                options={{ responsive: true, plugins: { legend: { position: 'bottom' } } }}
              />
            </div>
          </div>

          {/* Recent Payroll Runs */}
          <div className="bg-white rounded-xl shadow-sm p-5">
            <h2 className="text-sm font-semibold text-gray-700 mb-4">Recent Payroll Runs</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-xs text-gray-500 border-b border-gray-100">
                    <th className="text-left pb-2 font-medium">Period</th>
                    <th className="text-right pb-2 font-medium">Amount</th>
                    <th className="text-right pb-2 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {recentPayroll.map((run) => (
                    <tr key={run.id}>
                      <td className="py-2.5 text-gray-800">{run.period}</td>
                      <td className="py-2.5 text-right font-medium text-gray-900">{run.amount}</td>
                      <td className="py-2.5 text-right"><StatusBadge status={run.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
