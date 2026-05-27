'use client'

import { useState } from 'react'
import { PortfolioItem } from '@/lib/types'
import { upsertPortfolio, deletePortfolio } from '@/app/actions/admin'

export default function PortfolioManager({ data }: { data: PortfolioItem[] }) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<Partial<PortfolioItem> | null>(null)

  const handleEdit = (item: PortfolioItem) => {
    setEditingItem(item)
    setIsModalOpen(true)
  }

  const handleNew = () => {
    setEditingItem({
      title: '',
      category: '',
      description: '',
      tags: [],
      gradient: 'linear-gradient(135deg, #7c5cfc 0%, #22d3ee 100%)',
      metrics: [],
      active: true,
      order_index: data.length + 1,
    })
    setIsModalOpen(true)
  }

  const handleDelete = async (id: string) => {
    if (confirm('Yakin ingin menghapus?')) {
      await deletePortfolio(id)
    }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    
    // Parse tags from comma separated
    const tagsRaw = form.get('tags') as string
    const tags = tagsRaw ? tagsRaw.split(',').map(t => t.trim()) : []
    
    // Quick parse metrics (assuming simplified for now, or JSON)
    const metricsRaw = form.get('metrics') as string
    let metrics = []
    try {
      metrics = metricsRaw ? JSON.parse(metricsRaw) : []
    } catch(e) {
      alert('Format metrics harus JSON valid. Contoh: [{"val": "100+", "label": "User"}]')
      return
    }

    const payload: Partial<PortfolioItem> = {
      ...(editingItem?.id ? { id: editingItem.id } : {}),
      title: form.get('title') as string,
      category: form.get('category') as string,
      description: form.get('description') as string,
      gradient: form.get('gradient') as string,
      active: form.get('active') === 'on',
      order_index: Number(form.get('order_index')),
      tags,
      metrics,
    }

    await upsertPortfolio(payload)
    setIsModalOpen(false)
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h2>Portfolio Items</h2>
        <button onClick={handleNew} className="btn btn-primary" style={{ padding: '0.5rem 1rem' }}>+ Tambah</button>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table className="adminTable">
          <thead>
            <tr>
              <th>Order</th>
              <th>Status</th>
              <th>Title</th>
              <th>Category</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.map(item => (
              <tr key={item.id}>
                <td>{item.order_index}</td>
                <td>{item.active ? 'Aktif' : 'Draft'}</td>
                <td>{item.title}</td>
                <td>{item.category}</td>
                <td>
                  <button onClick={() => handleEdit(item)} className="adminActionBtn">Edit</button>
                  <button onClick={() => handleDelete(item.id)} className="adminActionBtn danger">Hapus</button>
                </td>
              </tr>
            ))}
            {data.length === 0 && (
              <tr>
                <td colSpan={5} style={{ textAlign: 'center' }}>Tidak ada data.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {isModalOpen && editingItem && (
        <div className="modalOverlay">
          <div className="modalContent">
            <div className="modalHeader">
              <h3 className="modalTitle">{editingItem.id ? 'Edit Portfolio' : 'Tambah Portfolio'}</h3>
              <button onClick={() => setIsModalOpen(false)} className="closeBtn">&times;</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="formGroup">
                <label className="formLabel">Title</label>
                <input type="text" name="title" className="formInput" defaultValue={editingItem.title} required />
              </div>
              <div className="formGroup">
                <label className="formLabel">Category</label>
                <input type="text" name="category" className="formInput" defaultValue={editingItem.category} required />
              </div>
              <div className="formGroup">
                <label className="formLabel">Description</label>
                <textarea name="description" className="formTextarea" rows={3} defaultValue={editingItem.description} />
              </div>
              <div className="formGroup">
                <label className="formLabel">Tags (comma separated)</label>
                <input type="text" name="tags" className="formInput" defaultValue={editingItem.tags?.join(', ')} />
              </div>
              <div className="formGroup">
                <label className="formLabel">Gradient Background (CSS value)</label>
                <input type="text" name="gradient" className="formInput" defaultValue={editingItem.gradient} />
              </div>
              <div className="formGroup">
                <label className="formLabel">Metrics (JSON Array)</label>
                <textarea name="metrics" className="formTextarea" rows={2} defaultValue={JSON.stringify(editingItem.metrics || [])} />
                <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Contoh: [{`{"val":"+240%","label":"Traffic"}`}]</span>
              </div>
              <div className="formGroup" style={{ display: 'flex', gap: '1rem' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <input type="checkbox" name="active" defaultChecked={editingItem.active} />
                  Aktif
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  Urutan:
                  <input type="number" name="order_index" className="formInput" style={{ width: '80px' }} defaultValue={editingItem.order_index} />
                </label>
              </div>
              <div className="formActions">
                <button type="button" onClick={() => setIsModalOpen(false)} className="btn btn-secondary">Batal</button>
                <button type="submit" className="btn btn-primary">Simpan</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
