'use client'

import { useState } from 'react'
import { PricingPlan } from '@/lib/types'
import { upsertPricing, deletePricing } from '@/app/actions/admin'

export default function PricingManager({ data }: { data: PricingPlan[] }) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<Partial<PricingPlan> | null>(null)

  const handleEdit = (item: PricingPlan) => {
    setEditingItem(item)
    setIsModalOpen(true)
  }

  const handleNew = () => {
    setEditingItem({
      name: '',
      tagline: '',
      price: '',
      unit: '',
      duration: 'sekali bayar',
      features: [],
      cta: 'Pilih Paket',
      is_featured: false,
      color: 'default',
      active: true,
      order_index: data.length + 1,
    })
    setIsModalOpen(true)
  }

  const handleDelete = async (id: string) => {
    if (confirm('Yakin ingin menghapus?')) {
      await deletePricing(id)
    }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    
    let features = []
    try {
      features = JSON.parse(form.get('features') as string || '[]')
    } catch(err) {
      alert('Format features harus JSON valid. Contoh: [{"text": "Web 5 hal", "included": true}]')
      return
    }

    const payload: Partial<PricingPlan> = {
      ...(editingItem?.id ? { id: editingItem.id } : {}),
      name: form.get('name') as string,
      tagline: form.get('tagline') as string,
      price: form.get('price') as string,
      unit: form.get('unit') as string,
      duration: form.get('duration') as string,
      cta: form.get('cta') as string,
      color: form.get('color') as string,
      is_featured: form.get('is_featured') === 'on',
      active: form.get('active') === 'on',
      order_index: Number(form.get('order_index')),
      features,
    }

    await upsertPricing(payload)
    setIsModalOpen(false)
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h2>Pricing Plans</h2>
        <button onClick={handleNew} className="btn btn-primary" style={{ padding: '0.5rem 1rem' }}>+ Tambah</button>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table className="adminTable">
          <thead>
            <tr>
              <th>Order</th>
              <th>Name</th>
              <th>Price</th>
              <th>Featured</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.map(item => (
              <tr key={item.id}>
                <td>{item.order_index}</td>
                <td>{item.name}</td>
                <td>{item.price} {item.unit}</td>
                <td>{item.is_featured ? 'Ya' : 'Tidak'}</td>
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
              <h3 className="modalTitle">{editingItem.id ? 'Edit Pricing' : 'Tambah Pricing'}</h3>
              <button onClick={() => setIsModalOpen(false)} className="closeBtn">&times;</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="formGroup">
                <label className="formLabel">Name</label>
                <input type="text" name="name" className="formInput" defaultValue={editingItem.name} required />
              </div>
              <div className="formGroup">
                <label className="formLabel">Tagline</label>
                <input type="text" name="tagline" className="formInput" defaultValue={editingItem.tagline} />
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <div className="formGroup" style={{ flex: 1 }}>
                  <label className="formLabel">Price</label>
                  <input type="text" name="price" className="formInput" defaultValue={editingItem.price} required />
                </div>
                <div className="formGroup" style={{ flex: 1 }}>
                  <label className="formLabel">Unit (e.g. juta)</label>
                  <input type="text" name="unit" className="formInput" defaultValue={editingItem.unit} />
                </div>
                <div className="formGroup" style={{ flex: 1 }}>
                  <label className="formLabel">Duration</label>
                  <input type="text" name="duration" className="formInput" defaultValue={editingItem.duration} />
                </div>
              </div>
              
              <div className="formGroup">
                <label className="formLabel">Features (JSON Array)</label>
                <textarea name="features" className="formTextarea" rows={4} defaultValue={JSON.stringify(editingItem.features || [], null, 2)} />
              </div>

              <div style={{ display: 'flex', gap: '1rem' }}>
                <div className="formGroup" style={{ flex: 1 }}>
                  <label className="formLabel">CTA Text</label>
                  <input type="text" name="cta" className="formInput" defaultValue={editingItem.cta} />
                </div>
                <div className="formGroup" style={{ flex: 1 }}>
                  <label className="formLabel">Color Style</label>
                  <select name="color" className="formSelect" defaultValue={editingItem.color}>
                    <option value="default">Default</option>
                    <option value="gradient">Gradient</option>
                    <option value="dark">Dark</option>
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
