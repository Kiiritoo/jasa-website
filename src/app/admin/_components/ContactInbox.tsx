'use client'

import { useState } from 'react'
import { ContactSubmission } from '@/lib/types'
import { markContactRead, deleteContact } from '@/app/actions/admin'

export default function ContactInbox({ data }: { data: ContactSubmission[] }) {
  const [viewItem, setViewItem] = useState<ContactSubmission | null>(null)

  const handleView = async (item: ContactSubmission) => {
    setViewItem(item)
    if (!item.read_at) {
      await markContactRead(item.id)
    }
  }

  const handleDelete = async (id: string) => {
    if (confirm('Yakin ingin menghapus pesan ini?')) {
      await deleteContact(id)
      setViewItem(null)
    }
  }

  return (
    <div>
      <div style={{ marginBottom: '1rem' }}>
        <h2>Inbox ({data.filter(d => !d.read_at).length} Unread)</h2>
      </div>

      <div style={{ display: 'flex', gap: '2rem' }}>
        <div style={{ flex: 1, overflowX: 'auto' }}>
          <table className="adminTable">
            <thead>
              <tr>
                <th>Date</th>
                <th>Name</th>
                <th>Service</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.map(item => (
                <tr key={item.id} style={{ background: item.read_at ? 'transparent' : 'rgba(124, 92, 252, 0.05)' }}>
                  <td>{new Date(item.created_at).toLocaleDateString()}</td>
                  <td style={{ fontWeight: item.read_at ? 'normal' : 'bold' }}>{item.name}</td>
                  <td>{item.service}</td>
                  <td>{item.read_at ? 'Dibaca' : 'Baru'}</td>
                  <td>
                    <button onClick={() => handleView(item)} className="adminActionBtn">Lihat</button>
                    <button onClick={() => handleDelete(item.id)} className="adminActionBtn danger">Hapus</button>
                  </td>
                </tr>
              ))}
              {data.length === 0 && (
                <tr>
                  <td colSpan={5} style={{ textAlign: 'center' }}>Belum ada pesan masuk.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {viewItem && (
          <div style={{ flex: 1, background: 'var(--color-bg-card)', padding: '1.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
              <h3 style={{ margin: 0 }}>Detail Pesan</h3>
              <button onClick={() => setViewItem(null)} className="adminActionBtn">&times; Tutup</button>
            </div>
            
            <div style={{ marginBottom: '1rem' }}>
              <div className="text-muted text-sm">Nama</div>
              <div>{viewItem.name}</div>
            </div>
            <div style={{ marginBottom: '1rem' }}>
              <div className="text-muted text-sm">Email</div>
              <div><a href={`mailto:${viewItem.email}`} style={{ color: 'var(--color-primary-light)' }}>{viewItem.email}</a></div>
            </div>
            <div style={{ marginBottom: '1rem' }}>
              <div className="text-muted text-sm">Telepon</div>
              <div>{viewItem.phone || '-'}</div>
            </div>
            <div style={{ marginBottom: '1rem' }}>
              <div className="text-muted text-sm">Layanan Diminati</div>
              <div>{viewItem.service || '-'}</div>
            </div>
            <div style={{ marginBottom: '1rem' }}>
              <div className="text-muted text-sm">Estimasi Budget</div>
              <div>{viewItem.budget || '-'}</div>
            </div>
            <div style={{ marginBottom: '1rem' }}>
              <div className="text-muted text-sm">Pesan</div>
              <div style={{ whiteSpace: 'pre-wrap', background: 'var(--color-bg)', padding: '1rem', borderRadius: 'var(--radius-sm)', marginTop: '0.5rem', border: '1px solid var(--color-border)' }}>
                {viewItem.message}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
