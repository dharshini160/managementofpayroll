import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { Download, Search, Eye } from 'lucide-react'

export const Route = createFileRoute('/payslips')({
  component: PaySlips,
})

type PaySlip = {
  id: string
  employeeId: string
  employeeName: string
  department: string
  period: string
  grossPay: number
  deductions: number
  netPay: number
  issuedDate: string
  status: 'Issued' | 'Pending' | 'Disputed'
}

const payslips: PaySlip[] = [
  { id: 'PS-2024-12-001', employeeId: 'EMP001', employeeName: 'Alice Johnson', department: 'Engineering', period: 'December 2024', grossPay: 9500, deductions: 1900, netPay: 7600, issuedDate: 'Dec 31, 2024', status: 'Issued' },
  { id: 'PS-2024-12-002', employeeId: 'EMP002', employeeName: 'Bob Martinez', department: 'Sales', period: 'December 2024', grossPay: 7800, deductions: 1560, netPay: 6240, issuedDate: 'Dec 31, 2024', status: 'Issued' },
  { id: 'PS-2024-12-003', employeeId: 'EMP003', employeeName: 'Carol Smith', department: 'Marketing', period: 'December 2024', grossPay: 7200, deductions: 1440, netPay: 5760, issuedDate: 'Dec 31, 2024', status: 'Issued' },
  { id: 'PS-2024-12-004', employeeId: 'EMP004', employeeName: 'David Lee', department: 'Engineering', period: 'December 2024', grossPay: 8500, deductions: 1700, netPay: 6800, issuedDate: 'Dec 31, 2024', status: 'Issued' },
  { id: 'PS-2024-12-005', employeeId: 'EMP005', employeeName: 'Eva Brown', department: 'HR', period: 'December 2024', grossPay: 5800, deductions: 1160, netPay: 4640, issuedDate: 'Dec 31, 2024', status: 'Issued' },
  { id: 'PS-2024-11-001', employeeId: 'EMP001', employeeName: 'Alice Johnson', department: 'Engineering', period: 'November 2024', grossPay: 9500, deductions: 1900, netPay: 7600, issuedDate: 'Nov 30, 2024', status: 'Issued' },
  { id: 'PS-2024-11-002', employeeId: 'EMP002', employeeName: 'Bob Martinez', department: 'Sales', period: 'November 2024', grossPay: 7800, deductions: 1560, netPay: 6240, issuedDate: 'Nov 30, 2024', status: 'Issued' },
  { id: 'PS-2024-11-003', employeeId: 'EMP006', employeeName: 'Frank Wilson', department: 'Engineering', period: 'November 2024', grossPay: 9000, deductions: 1800, netPay: 7200, issuedDate: 'Nov 30, 2024', status: 'Disputed' },
  { id: 'PS-2025-01-001', employeeId: 'EMP001', employeeName: 'Alice Johnson', department: 'Engineering', period: 'January 2025', grossPay: 9500, deductions: 1900, netPay: 7600, issuedDate: '', status: 'Pending' },
  { id: 'PS-2025-01-002', employeeId: 'EMP007', employeeName: 'Grace Taylor', department: 'Sales', period: 'January 2025', grossPay: 5500, deductions: 1100, netPay: 4400, issuedDate: '', status: 'Pending' },
]

const statusColors: Record<string, string> = {
  Issued: 'bg-emerald-100 text-emerald-700',
  Pending: 'bg-amber-100 text-amber-700',
  Disputed: 'bg-red-100 text-red-700',
}

const periods = ['All Periods', 'January 2025', 'December 2024', 'November 2024']

function PaySlipDetail({ slip, onClose }: { slip: PaySlip; onClose: () => void }) {
  const taxRate = 0.15
  const tax = slip.grossPay * taxRate
  const socialSecurity = slip.grossPay * 0.05
  const otherDeductions = slip.deductions - tax - socialSecurity

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div
        className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-bold text-gray-900">Pay Slip</h2>
            <p className="text-xs text-gray-400">{slip.id}</p>
          </div>
          <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${statusColors[slip.status]}`}>
            {slip.status}
          </span>
        </div>

        <div className="bg-indigo-50 rounded-xl p-4 mb-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-indigo-200 text-indigo-700 flex items-center justify-center font-bold text-sm">
              {slip.employeeName.split(' ').map((n) => n[0]).join('')}
            </div>
            <div>
              <p className="font-semibold text-gray-900">{slip.employeeName}</p>
              <p className="text-xs text-gray-500">{slip.department} · {slip.employeeId}</p>
            </div>
          </div>
          <p className="mt-2 text-xs text-gray-500">Period: <span className="font-medium text-gray-700">{slip.period}</span></p>
          {slip.issuedDate && <p className="text-xs text-gray-500">Issued: <span className="font-medium text-gray-700">{slip.issuedDate}</span></p>}
        </div>

        <div className="space-y-2 text-sm mb-5">
          <div className="flex justify-between text-gray-700">
            <span>Gross Pay</span>
            <span className="font-medium">${slip.grossPay.toLocaleString()}</span>
          </div>
          <div className="border-t border-gray-100 pt-2 space-y-1 text-gray-500">
            <div className="flex justify-between">
              <span>Income Tax (15%)</span>
              <span>−${tax.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span>Social Security (5%)</span>
              <span>−${socialSecurity.toLocaleString()}</span>
            </div>
            {otherDeductions > 0 && (
              <div className="flex justify-between">
                <span>Other Deductions</span>
                <span>−${otherDeductions.toLocaleString()}</span>
              </div>
            )}
          </div>
          <div className="border-t border-gray-200 pt-2 flex justify-between text-gray-900 font-bold text-base">
            <span>Net Pay</span>
            <span>${slip.netPay.toLocaleString()}</span>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50"
          >
            Close
          </button>
          <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700">
            <Download className="w-4 h-4" /> Download
          </button>
        </div>
      </div>
    </div>
  )
}

function PaySlips() {
  const [search, setSearch] = useState('')
  const [period, setPeriod] = useState('All Periods')
  const [selected, setSelected] = useState<PaySlip | null>(null)

  const filtered = payslips.filter((p) => {
    const matchesPeriod = period === 'All Periods' || p.period === period
    const q = search.toLowerCase()
    const matchesSearch = !q || p.employeeName.toLowerCase().includes(q) || p.id.toLowerCase().includes(q)
    return matchesPeriod && matchesSearch
  })

  return (
    <div className="space-y-5">
      {selected && <PaySlipDetail slip={selected} onClose={() => setSelected(null)} />}

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search pay slips…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </div>
        <select
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
          className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-white"
        >
          {periods.map((p) => <option key={p}>{p}</option>)}
        </select>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Issued', count: payslips.filter((p) => p.status === 'Issued').length, color: 'text-emerald-600' },
          { label: 'Pending', count: payslips.filter((p) => p.status === 'Pending').length, color: 'text-amber-600' },
          { label: 'Disputed', count: payslips.filter((p) => p.status === 'Disputed').length, color: 'text-red-600' },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-xl shadow-sm p-4 text-center">
            <p className={`text-2xl font-bold ${s.color}`}>{s.count}</p>
            <p className="text-xs text-gray-500 mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 text-xs text-gray-500 border-b border-gray-100">
                <th className="text-left px-5 py-3 font-medium">Slip ID</th>
                <th className="text-left px-5 py-3 font-medium">Employee</th>
                <th className="text-left px-5 py-3 font-medium hidden sm:table-cell">Period</th>
                <th className="text-right px-5 py-3 font-medium hidden md:table-cell">Gross</th>
                <th className="text-right px-5 py-3 font-medium">Net Pay</th>
                <th className="text-center px-5 py-3 font-medium">Status</th>
                <th className="px-3 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((slip) => (
                <tr key={slip.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-5 py-3.5 text-gray-500 font-mono text-xs">{slip.id}</td>
                  <td className="px-5 py-3.5 font-medium text-gray-900">{slip.employeeName}</td>
                  <td className="px-5 py-3.5 text-gray-500 hidden sm:table-cell">{slip.period}</td>
                  <td className="px-5 py-3.5 text-right text-gray-600 hidden md:table-cell">${slip.grossPay.toLocaleString()}</td>
                  <td className="px-5 py-3.5 text-right font-semibold text-gray-900">${slip.netPay.toLocaleString()}</td>
                  <td className="px-5 py-3.5 text-center">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${statusColors[slip.status]}`}>
                      {slip.status}
                    </span>
                  </td>
                  <td className="px-3 py-3.5">
                    <button
                      onClick={() => setSelected(slip)}
                      className="text-gray-400 hover:text-indigo-600 transition-colors"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-5 py-8 text-center text-gray-400 text-sm">
                    No pay slips found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="px-5 py-3 border-t border-gray-100 text-xs text-gray-400">
          Showing {filtered.length} of {payslips.length} pay slips
        </div>
      </div>
    </div>
  )
}
