'use client'

import { useState } from 'react'
import { ProcessStep } from '@/lib/types'
import { upsertProcess, deleteProcess } from '@/app/actions/admin'

export default function ProcessManager({ data }: { data: ProcessStep[] }) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<Partial<ProcessStep> | null>(null)

  const handleEdit = (item: ProcessStep) => {
    setEditingItem(item)
    setIsModalOpen(true)
  }

  const handleNew = () => {
    setEditingItem({
      step_number: '0' + (data.length + 1),
      title: '',
      description: '',
      icon_name: 'help-circle',
      duration: '1-2 hari',
      order_index: data.length + 1,
    })
    setIsModalOpen(true)
  }

  const handleDelete = async (id: string) => {
    if (confirm('Yakin ingin menghapus?')) {
      await deleteProcess(id)
    }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    
    const payload: Partial<ProcessStep> = {
      ...(editingItem?.id ? { id: editingItem.id } : {}),
      step_number: form.get('step_number') as string,
      title: form.get('title') as string,
      description: form.get('description') as string,
      icon_name: form.get('icon_name') as string,
      duration: form.get('duration') as string,
      order_index: Number(form.get('order_index')),
    }

    await upsertProcess(payload)
    setIsModalOpen(false)
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h2>Process Steps</h2>
        <button onClick={handleNew} className="btn btn-primary" style={{ padding: '0.5rem 1rem' }}>+ Tambah</button>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table className="adminTable">
          <thead>
            <tr>
              <th>Order</th>
              <th>Step No</th>
              <th>Title</th>
              <th>Duration</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.map(item => (
              <tr key={item.id}>
                <td>{item.order_index}</td>
                <td>{item.step_number}</td>
                <td>{item.title}</td>
                <td>{item.duration}</td>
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
              <h3 className="modalTitle">{editingItem.id ? 'Edit Process' : 'Tambah Process'}</h3>
              <button onClick={() => setIsModalOpen(false)} className="closeBtn">&times;</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <div className="formGroup" style={{ flex: 1 }}>
                  <label className="formLabel">Step Number (e.g. 01)</label>
                  <input type="text" name="step_number" className="formInput" defaultValue={editingItem.step_number} required />
                </div>
                <div className="formGroup" style={{ flex: 3 }}>
                  <label className="formLabel">Title</label>
                  <input type="text" name="title" className="formInput" defaultValue={editingItem.title} required />
                </div>
              </div>
              <div className="formGroup">
                <label className="formLabel">Description</label>
                <textarea name="description" className="formTextarea" rows={3} defaultValue={editingItem.description} />
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <div className="formGroup" style={{ flex: 1 }}>
                  <label className="formLabel">Duration</label>
                  <input type="text" name="duration" className="formInput" defaultValue={editingItem.duration} />
                </div>
                <div className="formGroup" style={{ flex: 1 }}>
                  <label className="formLabel">Icon Name</label>
                  <select name="icon_name" className="formSelect" defaultValue={editingItem.icon_name}>
                    <option value="help-circle">Help Circle (Discovery)</option>
                    <option value="pencil">Pencil (Design)</option>
                    <option value="code">Code (Development)</option>
                    <option value="eye">Eye (Review)</option>
                    <option value="send">Send (Launch)</option>
                  </select>
                </div>
              </div>
              <div className="formGroup" style={{ display: 'flex', gap: '1.5rem', marginTop: '1rem' }}>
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
