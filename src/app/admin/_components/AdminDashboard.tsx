'use client'

import { useState } from 'react'
import { logoutAdmin } from '@/app/actions/admin'
import PortfolioManager from './PortfolioManager'
import PricingManager from './PricingManager'
import ServicesManager from './ServicesManager'
import ProcessManager from './ProcessManager'
import TestimonialsManager from './TestimonialsManager'
import ContactInbox from './ContactInbox'
import {
  PortfolioItem,
  PricingPlan,
  Service,
  ProcessStep,
  Testimonial,
  ContactSubmission,
} from '@/lib/types'

type Props = {
  initialPortfolio: PortfolioItem[]
  initialPricing: PricingPlan[]
  initialServices: Service[]
  initialProcess: ProcessStep[]
  initialTestimonials: Testimonial[]
  initialContacts: ContactSubmission[]
}

const TABS = [
  'Portfolio',
  'Harga',
  'Layanan',
  'Proses',
  'Testimoni',
  'Inbox',
]

export default function AdminDashboard({
  initialPortfolio,
  initialPricing,
  initialServices,
  initialProcess,
  initialTestimonials,
  initialContacts,
}: Props) {
  const [activeTab, setActiveTab] = useState('Portfolio')
  
  const unreadCount = initialContacts.filter(c => !c.read_at).length

  return (
    <div className="adminLayout">
      {/* Sidebar */}
      <aside className="adminSidebar">
        <div className="sidebarHeader">
          <h1 className="adminTitle" style={{ fontSize: '1.25rem' }}>SkalaUp Admin</h1>
        </div>
        
        <nav className="sidebarNav">
          {TABS.map(tab => (
            <button
              key={tab}
              className={`sidebarNavItem ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
              {tab === 'Inbox' && unreadCount > 0 && (
                <span className="sidebarBadge">{unreadCount}</span>
              )}
            </button>
          ))}
        </nav>
        
        <div className="sidebarFooter">
          <form action={logoutAdmin}>
            <button type="submit" className="btn btn-secondary" style={{ width: '100%' }}>Logout</button>
          </form>
        </div>
      </aside>

      {/* Main Content */}
      <main className="adminMainContent">
        <header className="adminHeader" style={{ borderBottom: 'none', marginBottom: '1rem', paddingBottom: 0 }}>
          <h2 style={{ margin: 0, fontWeight: 600 }}>{activeTab} Management</h2>
        </header>

        <div className="adminContentArea">
          {activeTab === 'Portfolio' && <PortfolioManager data={initialPortfolio} />}
          {activeTab === 'Harga' && <PricingManager data={initialPricing} />}
          {activeTab === 'Layanan' && <ServicesManager data={initialServices} />}
          {activeTab === 'Proses' && <ProcessManager data={initialProcess} />}
          {activeTab === 'Testimoni' && <TestimonialsManager data={initialTestimonials} />}
          {activeTab === 'Inbox' && <ContactInbox data={initialContacts} />}
        </div>
      </main>
    </div>
  )
}
