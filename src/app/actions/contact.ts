'use server'

import { revalidatePath } from 'next/cache'
import { createServerClient } from '@/lib/supabase/server'

type ActionState = {
  success?: boolean
  message?: string
  errors?: any
}

export async function submitContact(prevState: any, formData: FormData): Promise<ActionState> {
  const name = formData.get('name') as string
  const email = formData.get('email') as string
  const phone = formData.get('phone') as string
  const service = formData.get('service') as string
  const budget = formData.get('budget') as string
  const message = formData.get('message') as string

  if (!name || !email || !message) {
    return { success: false, message: 'Harap lengkapi field yang wajib.' }
  }

  const supabase = createServerClient()

  const { error } = await supabase.from('contact_submissions').insert({
    name,
    email,
    phone,
    service,
    budget,
    message,
  })

  if (error) {
    console.error('Error submitting contact form:', error)
    return { success: false, message: 'Gagal mengirim pesan. Silakan coba lagi.' }
  }

  // Optionally revalidate if admin inbox is fetching cached data
  revalidatePath('/admin')

  return { success: true, message: 'Pesan berhasil terkirim!' }
}
