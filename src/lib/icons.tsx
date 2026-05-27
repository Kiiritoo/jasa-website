import React from 'react'

const BASE = {
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
}

const BASE_SM = { ...BASE, width: 22, height: 22 }

export const SERVICE_ICONS: Record<string, string> = {
  monitor: 'Monitor / Company Profile',
  lightning: 'Lightning / Landing Page',
  cart: 'Cart / E-Commerce',
  code: 'Code / Web App',
  pencil: 'Pencil / Redesign',
  box: 'Box / Maintenance',
}

export const PROCESS_ICONS: Record<string, string> = {
  'help-circle': 'Help Circle / Discovery',
  pencil: 'Pencil / Design',
  code: 'Code / Development',
  eye: 'Eye / Review',
  send: 'Send / Launch',
}

export function getServiceIcon(name: string): React.ReactNode {
  switch (name) {
    case 'monitor':
      return (
        <svg {...BASE}>
          <rect x="2" y="3" width="20" height="14" rx="2" />
          <polyline points="8 21 12 17 16 21" />
        </svg>
      )
    case 'lightning':
      return (
        <svg {...BASE}>
          <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
        </svg>
      )
    case 'cart':
      return (
        <svg {...BASE}>
          <circle cx="8" cy="21" r="1" />
          <circle cx="19" cy="21" r="1" />
          <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
        </svg>
      )
    case 'code':
      return (
        <svg {...BASE}>
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      )
    case 'pencil':
      return (
        <svg {...BASE}>
          <path d="M12 20h9" />
          <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
        </svg>
      )
    case 'box':
      return (
        <svg {...BASE}>
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        </svg>
      )
    default:
      return (
        <svg {...BASE}>
          <circle cx="12" cy="12" r="10" />
        </svg>
      )
  }
}

export function getProcessIcon(name: string): React.ReactNode {
  switch (name) {
    case 'help-circle':
      return (
        <svg {...BASE_SM}>
          <circle cx="12" cy="12" r="10" />
          <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
          <line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
      )
    case 'pencil':
      return (
        <svg {...BASE_SM}>
          <path d="M12 20h9" />
          <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
        </svg>
      )
    case 'code':
      return (
        <svg {...BASE_SM}>
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      )
    case 'eye':
      return (
        <svg {...BASE_SM}>
          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      )
    case 'send':
      return (
        <svg {...BASE_SM}>
          <path d="M22 2L11 13" />
          <path d="M22 2L15 22 11 13 2 9l20-7z" />
        </svg>
      )
    default:
      return (
        <svg {...BASE_SM}>
          <circle cx="12" cy="12" r="10" />
        </svg>
      )
  }
}
