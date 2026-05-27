'use client'

import { useState } from 'react'
import { Service } from '@/lib/types'
import { upsertService, deleteService } from '@/app/actions/admin'

export default function ServicesManager({ data }: { data: Service[] }) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<Partial<Service> | null>(null)

  const handleEdit = (item: Service) => {
    setEditingItem(item)
    setIsModalOpen(true)
  }

  const handleNew = () => {
    setEditingItem({
      title: '',
      description: '',
      icon_name: 'monitor',
      features: [],
      color: 'violet',
      is_featured: false,
      active: true,
      order_index: data.length + 1,
    })
    setIsModalOpen(true)
  }

  const handleDelete = async (id: string) => {
    if (confirm('Yakin ingin menghapus?')) {
      await deleteService(id)
    }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    
    const featuresRaw = form.get('features') as string
    const features = featuresRaw ? featuresRaw.split('\n').map(t => t.trim()).filter(Boolean) : []

    const payload: Partial<Service> = {
      ...(editingItem?.id ? { id: editingItem.id } : {}),
      title: form.get('title') as string,
      description: form.get('description') as string,
      icon_name: form.get('icon_name') as string,
      color: form.get('color') as string,
      is_featured: form.get('is_featured') === 'on',
      active: form.get('active') === 'on',
      order_index: Number(form.get('order_index')),
      features,
    }

    await upsertService(payload)
    setIsModalOpen(false)
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h2>Services</h2>
        <button onClick={handleNew} className="btn btn-primary" style={{ padding: '0.5rem 1rem' }}>+ Tambah</button>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table className="adminTable">
          <thead>
            <tr>
              <th>Order</th>
              <th>Title</th>
              <th>Icon</th>
              <th>Color</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.map(item => (
              <tr key={item.id}>
                <td>{item.order_index}</td>
                <td>{item.title} {item.is_featured && '⭐'}</td>
                <td>{item.icon_name}</td>
                <td>{item.color}</td>
                <td>
                  <button onClick={() => handleEdit(item)} className="adminActionBtn">Edit</button>
                  <button onClick={() => handleDelete(item.id)} className="adminActionBtn danger">Hapus</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && editingItem && (
        <div className="modalOverlay">
          <div className="modalContent">
            <div className="modalHeader">
              <h3 className="modalTitle">{editingItem.id ? 'Edit Service' : 'Tambah Service'}</h3>
              <button onClick={() => setIsModalOpen(false)} className="closeBtn">&times;</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="formGroup">
                <label className="formLabel">Title</label>
                <input type="text" name="title" className="formInput" defaultValue={editingItem.title} required />
              </div>
              <div className="formGroup">
                <label className="formLabel">Description</label>
                <textarea name="description" className="formTextarea" rows={3} defaultValue={editingItem.description} />
              </div>
              <div className="formGroup">
                <label className="formLabel">Features (Satu per baris)</label>
                <textarea name="features" className="formTextarea" rows={4} defaultValue={editingItem.features?.join('\n')} />
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <div className="formGroup" style={{ flex: 1 }}>
                  <label className="formLabel">Icon Name</label>
                  <select name="icon_name" className="formSelect" defaultValue={editingItem.icon_name}>
                    <option value="monitor">Monitor (Company Profile)</option>
                    <option value="lightning">Lightning (Landing Page)</option>
                    <option value="cart">Cart (E-Commerce)</option>
                    <option value="code">Code (Web App)</option>
                    <option value="pencil">Pencil (Redesign)</option>
                    <option value="box">Box (Maintenance)</option>
                  </select>
                </div>
                <div className="formGroup" style={{ flex: 1 }}>
                  <label className="formLabel">Color Style</label>
                  <select name="color" className="formSelect" defaultValue={editingItem.color}>
                    <option value="violet">Violet</option>
                    <option value="cyan">Cyan</option>
                  </select>
                </div>
              </div>
              <div className="formGroup" style={{ display: 'flex', gap: '1.5rem', marginTop: '1rem' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <input type="checkbox" name="is_featured" defaultChecked={editingItem.is_featured} />
                  Paling Populer
                </label>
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
