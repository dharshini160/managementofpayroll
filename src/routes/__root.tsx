import { HeadContent, Outlet, Scripts, createRootRoute } from '@tanstack/react-router'
import { Link, useRouterState } from '@tanstack/react-router'
import { useState } from 'react'
import {
  LayoutDashboard,
  Users,
  FileText,
  DollarSign,
  Menu,
  X,
  ChevronRight,
} from 'lucide-react'
import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'PayManagement' },
    ],
  }),
  shellComponent: RootDocument,
})

const navItems = [
  { label: 'Dashboard', to: '/', icon: LayoutDashboard },
  { label: 'Employees', to: '/employees', icon: Users },
  { label: 'Pay Slips', to: '/payslips', icon: FileText },
  { label: 'Salary Tracking', to: '/salary', icon: DollarSign },
]

function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouterState()
  const pathname = router.location.pathname

  return (
    <>
      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-20 lg:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-indigo-900 text-white z-30 flex flex-col transform transition-transform duration-200
          ${open ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static lg:z-auto`}
      >
        <div className="flex items-center gap-3 px-6 py-5 border-b border-indigo-800">
          <div className="bg-indigo-500 rounded-lg p-1.5">
            <DollarSign className="w-5 h-5 text-white" />
          </div>
          <span className="text-lg font-bold tracking-tight">PayManagement</span>
          <button className="ml-auto lg:hidden" onClick={onClose}>
            <X className="w-5 h-5 text-indigo-300" />
          </button>
        </div>
        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
          {navItems.map(({ label, to, icon: Icon }) => {
            const active = pathname === to
            return (
              <Link
                key={to}
                to={to}
                onClick={onClose}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors
                  ${active
                    ? 'bg-indigo-700 text-white'
                    : 'text-indigo-200 hover:bg-indigo-800 hover:text-white'}`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {label}
                {active && <ChevronRight className="w-4 h-4 ml-auto" />}
              </Link>
            )
          })}
        </nav>
        <div className="px-6 py-4 border-t border-indigo-800 text-xs text-indigo-400">
          &copy; {new Date().getFullYear()} PayManagement
        </div>
      </aside>
    </>
  )
}

function AppShell({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const router = useRouterState()
  const pathname = router.location.pathname
  const currentPage = navItems.find((n) => n.to === pathname)?.label ?? 'Dashboard'

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top bar */}
        <header className="bg-white border-b border-gray-200 px-4 sm:px-6 py-4 flex items-center gap-4 shrink-0">
          <button
            className="lg:hidden p-1 rounded-md text-gray-500 hover:text-gray-700"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="w-5 h-5" />
          </button>
          <h1 className="text-xl font-semibold text-gray-800">{currentPage}</h1>
        </header>
        <main className="flex-1 overflow-y-auto px-4 sm:px-6 py-6">
          {children}
        </main>
      </div>
    </div>
  )
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <AppShell>
          <Outlet />
        </AppShell>
        <Scripts />
      </body>
    </html>
  )
}
