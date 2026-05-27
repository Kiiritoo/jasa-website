'use server'

import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import { createServerClient } from '@/lib/supabase/server'
import {
  PortfolioItem,
  PricingPlan,
  Service,
  ProcessStep,
  Testimonial,
} from '@/lib/types'

const SESSION_COOKIE = 'admin_session'

export async function verifyAdminPassword(prevState: any, formData: FormData) {
  const email = formData.get('email') as string
  const password = formData.get('password') as string

  if (!email || !password) {
    return { success: false, message: 'Email dan password wajib diisi.' }
  }

  // Check if it's a gmail address as requested by the user
  if (!email.toLowerCase().endsWith('@gmail.com')) {
    return { success: false, message: 'Harap gunakan akun Gmail.' }
  }

  const supabase = createServerClient()
  const { data: admin, error } = await supabase
    .from('admin_users')
    .select('*')
    .eq('email', email)
    .single()

  if (error || !admin || admin.password !== password) {
    return { success: false, message: 'Email atau password salah.' }
  }

  const cookieStore = await cookies()
  cookieStore.set(SESSION_COOKIE, 'true', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 60 * 24, // 1 day
    path: '/',
  })
  redirect('/admin')
}

export async function logoutAdmin() {
  const cookieStore = await cookies()
  cookieStore.delete(SESSION_COOKIE)
  redirect('/admin/login')
}

// Ensure caller is authenticated
async function checkAuth() {
  const cookieStore = await cookies()
  if (!cookieStore.get(SESSION_COOKIE)) {
    throw new Error('Unauthorized')
  }
}

// --- PORTFOLIO ---
export async function upsertPortfolio(data: Partial<PortfolioItem>) {
  await checkAuth()
  const supabase = createServerClient()
  const { error } = await supabase.from('portfolio_items').upsert({
    ...data,
    updated_at: new Date().toISOString(),
  })
  if (error) throw new Error(error.message)
  revalidatePath('/')
  revalidatePath('/admin')
}

export async function deletePortfolio(id: string) {
  await checkAuth()
  const supabase = createServerClient()
  const { error } = await supabase.from('portfolio_items').delete().eq('id', id)
  if (error) throw new Error(error.message)
  revalidatePath('/')
  revalidatePath('/admin')
}

// --- PRICING ---
export async function upsertPricing(data: Partial<PricingPlan>) {
  await checkAuth()
  const supabase = createServerClient()
  const { error } = await supabase.from('pricing_plans').upsert({
    ...data,
    updated_at: new Date().toISOString(),
  })
  if (error) throw new Error(error.message)
  revalidatePath('/')
  revalidatePath('/admin')
}

export async function deletePricing(id: string) {
  await checkAuth()
  const supabase = createServerClient()
  const { error } = await supabase.from('pricing_plans').delete().eq('id', id)
  if (error) throw new Error(error.message)
  revalidatePath('/')
  revalidatePath('/admin')
}

// --- SERVICES ---
export async function upsertService(data: Partial<Service>) {
  await checkAuth()
  const supabase = createServerClient()
  const { error } = await supabase.from('services').upsert({
    ...data,
    updated_at: new Date().toISOString(),
  })
  if (error) throw new Error(error.message)
  revalidatePath('/')
  revalidatePath('/admin')
}

export async function deleteService(id: string) {
  await checkAuth()
  const supabase = createServerClient()
  const { error } = await supabase.from('services').delete().eq('id', id)
  if (error) throw new Error(error.message)
  revalidatePath('/')
  revalidatePath('/admin')
}

// --- PROCESS STEPS ---
export async function upsertProcess(data: Partial<ProcessStep>) {
  await checkAuth()
  const supabase = createServerClient()
  const { error } = await supabase.from('process_steps').upsert({
    ...data,
    updated_at: new Date().toISOString(),
  })
  if (error) throw new Error(error.message)
  revalidatePath('/')
  revalidatePath('/admin')
}

export async function deleteProcess(id: string) {
  await checkAuth()
  const supabase = createServerClient()
  const { error } = await supabase.from('process_steps').delete().eq('id', id)
  if (error) throw new Error(error.message)
  revalidatePath('/')
  revalidatePath('/admin')
}

// --- TESTIMONIALS ---
export async function upsertTestimonial(data: Partial<Testimonial>) {
  await checkAuth()
  const supabase = createServerClient()
  const { error } = await supabase.from('testimonials').upsert({
    ...data,
    updated_at: new Date().toISOString(),
  })
  if (error) throw new Error(error.message)
  revalidatePath('/')
  revalidatePath('/admin')
}

export async function deleteTestimonial(id: string) {
  await checkAuth()
  const supabase = createServerClient()
  const { error } = await supabase.from('testimonials').delete().eq('id', id)
  if (error) throw new Error(error.message)
  revalidatePath('/')
  revalidatePath('/admin')
}

// --- CONTACT INBOX ---
export async function markContactRead(id: string) {
  await checkAuth()
  const supabase = createServerClient()
  const { error } = await supabase.from('contact_submissions').update({
    read_at: new Date().toISOString()
  }).eq('id', id)
  if (error) throw new Error(error.message)
  revalidatePath('/admin')
}

export async function deleteContact(id: string) {
  await checkAuth()
  const supabase = createServerClient()
  const { error } = await supabase.from('contact_submissions').delete().eq('id', id)
  if (error) throw new Error(error.message)
  revalidatePath('/admin')
}
