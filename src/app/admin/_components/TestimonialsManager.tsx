'use client'

import { useState } from 'react'
import { Testimonial } from '@/lib/types'
import { upsertTestimonial, deleteTestimonial } from '@/app/actions/admin'

export default function TestimonialsManager({ data }: { data: Testimonial[] }) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<Partial<Testimonial> | null>(null)

  const handleEdit = (item: Testimonial) => {
    setEditingItem(item)
    setIsModalOpen(true)
  }

  const handleNew = () => {
    setEditingItem({
      name: '',
      role: '',
      avatar_initials: 'XX',
      avatar_color: '#7c5cfc',
      rating: 5,
      text: '',
      active: true,
      order_index: data.length + 1,
    })
    setIsModalOpen(true)
  }

  const handleDelete = async (id: string) => {
    if (confirm('Yakin ingin menghapus?')) {
      await deleteTestimonial(id)
    }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)

    const payload: Partial<Testimonial> = {
      ...(editingItem?.id ? { id: editingItem.id } : {}),
      name: form.get('name') as string,
      role: form.get('role') as string,
      avatar_initials: form.get('avatar_initials') as string,
      avatar_color: form.get('avatar_color') as string,
      rating: Number(form.get('rating')),
      text: form.get('text') as string,
      active: form.get('active') === 'on',
      order_index: Number(form.get('order_index')),
    }

    await upsertTestimonial(payload)
    setIsModalOpen(false)
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h2>Testimonials</h2>
        <button onClick={handleNew} className="btn btn-primary" style={{ padding: '0.5rem 1rem' }}>+ Tambah</button>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table className="adminTable">
          <thead>
            <tr>
              <th>Order</th>
              <th>Name</th>
              <th>Role</th>
              <th>Rating</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.map(item => (
              <tr key={item.id}>
                <td>{item.order_index}</td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: item.avatar_color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px' }}>
                      {item.avatar_initials}
                    </div>
                    {item.name}
                  </div>
                </td>
                <td>{item.role}</td>
                <td>{item.rating}</td>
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
              <h3 className="modalTitle">{editingItem.id ? 'Edit Testimonial' : 'Tambah Testimonial'}</h3>
              <button onClick={() => setIsModalOpen(false)} className="closeBtn">&times;</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <div className="formGroup" style={{ flex: 1 }}>
                  <label className="formLabel">Name</label>
                  <input type="text" name="name" className="formInput" defaultValue={editingItem.name} required />
                </div>
                <div className="formGroup" style={{ flex: 1 }}>
                  <label className="formLabel">Role</label>
                  <input type="text" name="role" className="formInput" defaultValue={editingItem.role} />
                </div>
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <div className="formGroup" style={{ flex: 1 }}>
                  <label className="formLabel">Initials (max 2 chars)</label>
                  <input type="text" name="avatar_initials" className="formInput" defaultValue={editingItem.avatar_initials} maxLength={2} />
                </div>
                <div className="formGroup" style={{ flex: 1 }}>
                  <label className="formLabel">Color (Hex)</label>
                  <input type="text" name="avatar_color" className="formInput" defaultValue={editingItem.avatar_color} />
                </div>
                <div className="formGroup" style={{ flex: 1 }}>
                  <label className="formLabel">Rating</label>
                  <input type="number" name="rating" className="formInput" defaultValue={editingItem.rating} min={1} max={5} />
                </div>
              </div>
              <div className="formGroup">
                <label className="formLabel">Testimonial Text</label>
                <textarea name="text" className="formTextarea" rows={4} defaultValue={editingItem.text} required />
              </div>
              <div className="formGroup" style={{ display: 'flex', gap: '1.5rem', marginTop: '1rem' }}>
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
