import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import './admin.css'

const SESSION_COOKIE = 'admin_session'

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="admin-root" style={{ minHeight: '100vh', background: 'var(--color-bg)' }}>
      {children}
    </div>
  )
}
