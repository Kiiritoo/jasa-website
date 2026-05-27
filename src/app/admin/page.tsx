import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { createServerClient } from '@/lib/supabase/server'
import AdminDashboard from './_components/AdminDashboard'

const SESSION_COOKIE = 'admin_session'

export default async function AdminPage() {
  const cookieStore = await cookies()
  if (!cookieStore.get(SESSION_COOKIE)) {
    redirect('/admin/login')
  }

  const supabase = createServerClient()

  // Fetch all data for the dashboard
  const [
    { data: portfolio },
    { data: pricing },
    { data: services },
    { data: process },
    { data: testimonials },
    { data: contacts },
  ] = await Promise.all([
    supabase.from('portfolio_items').select('*').order('order_index'),
    supabase.from('pricing_plans').select('*').order('order_index'),
    supabase.from('services').select('*').order('order_index'),
    supabase.from('process_steps').select('*').order('order_index'),
    supabase.from('testimonials').select('*').order('order_index'),
    supabase.from('contact_submissions').select('*').order('created_at', { ascending: false }),
  ])

  return (
    <AdminDashboard
      initialPortfolio={portfolio || []}
      initialPricing={pricing || []}
      initialServices={services || []}
      initialProcess={process || []}
      initialTestimonials={testimonials || []}
      initialContacts={contacts || []}
    />
  )
}
