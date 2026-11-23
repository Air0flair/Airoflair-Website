import type { ReactNode } from 'react';

export type IconName = 'sparkles' | 'database' | 'graduation' | 'wrench' | 'calendar' | 'arrow' | 'check' | 'shield' | 'users' | 'search' | 'chart' | 'file' | 'upload' | 'clock' | 'layers' | 'menu' | 'x' | 'bolt' | 'building' | 'play' | 'chevron';

const paths: Record<IconName, ReactNode> = {
  sparkles: <><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/><path d="m19 17 .8 2.2L22 20l-2.2.8L19 23l-.8-2.2L16 20l2.2-.8L19 17ZM5 16l1 2.5L8.5 19 6 20l-1 2.5L4 20l-2.5-1L4 18.5 5 16Z"/></>,
  database: <><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.7 4 3 9 3s9-1.3 9-3V5M3 12c0 1.7 4 3 9 3s9-1.3 9-3"/></>,
  graduation: <><path d="m2 9 10-5 10 5-10 5L2 9ZM6 11v6c3.4 3.2 8.6 3.2 12 0v-6M22 9v7"/></>,
  wrench: <><path d="M14.7 6.3a6 6 0 0 0-7.4 7.4L2 19l3 3 5.3-5.3a6 6 0 0 0 7.4-7.4L14 13l-3-3 3.7-3.7Z"/></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18M8 14h3M8 18h7"/></>,
  arrow: <><path d="M5 12h14M13 6l6 6-6 6"/></>,
  check: <><path d="m4 12 5 5L20 6"/></>,
  shield: <><path d="m12 2 9 4v6c0 5.5-3.8 8.8-9 10-5.2-1.2-9-4.5-9-10V6l9-4Z"/><path d="m8 12 3 3 5-6"/></>,
  users: <><circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2M16 5a3 3 0 0 1 0 6M18 14a5 5 0 0 1 3 5v1"/></>,
  search: <><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></>,
  chart: <><path d="M4 20h16M6 17V9M12 17V4M18 17v-6"/></>,
  file: <><path d="M6 2h8l5 5v15H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z"/><path d="M14 2v6h5M8 13h8M8 17h8"/></>,
  upload: <><path d="M12 16V3m-5 5 5-5 5 5M4 16v4h16v-4"/></>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l4 2"/></>,
  layers: <><path d="m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5"/></>,
  menu: <><path d="M4 6h16M4 12h16M4 18h16"/></>,
  x: <><path d="M5 5 19 19M19 5 5 19"/></>,
  bolt: <><path d="m14 2-9 11h7l-2 9 9-12h-7l2-8Z"/></>,
  building: <><rect x="4" y="3" width="16" height="18" rx="1"/><path d="M8 7h2M14 7h2M8 11h2M14 11h2M8 15h2M14 15h2M10 21v-3h4v3"/></>,
  play: <><path d="m8 5 11 7-11 7V5Z"/></>,
  chevron: <><path d="m9 6 6 6-6 6"/></>,
};

export default function Icon({ name, size = 20, className = '' }: { name: IconName; size?: number; className?: string }) {
  return <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}
