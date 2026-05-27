'use client'

import { useActionState } from 'react'
import { verifyAdminPassword } from '@/app/actions/admin'

const initialState = {
  success: false,
  message: '',
}

export default function LoginPage() {
  const [state, formAction, pending] = useActionState(verifyAdminPassword, initialState)

  return (
    <div className="loginContainer">
      <div className="card loginCard">
        <h1 className="display-md text-center" style={{ marginBottom: '0.5rem' }}>Admin Login</h1>
        <p className="text-muted text-center" style={{ marginBottom: '2rem' }}>
          Masukkan email dan password untuk mengakses dashboard.
        </p>

        <form action={formAction}>
          <div className="formGroup">
            <input
              type="email"
              name="email"
              className="formInput"
              placeholder="Email Gmail Anda..."
              required
            />
          </div>
          <div className="formGroup">
            <input
              type="password"
              name="password"
              className="formInput"
              placeholder="Password..."
              required
            />
          </div>

          {state?.message && (
            <p style={{ color: '#ef4444', fontSize: '0.875rem', marginBottom: '1rem', textAlign: 'center' }}>
              {state.message}
            </p>
          )}

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%', justifyContent: 'center' }}
            disabled={pending}
          >
            {pending ? 'Memverifikasi...' : 'Login'}
          </button>
        </form>
      </div>
    </div>
  )
}
