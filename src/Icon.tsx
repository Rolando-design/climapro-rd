type IconName = 'install' | 'tune' | 'repair' | 'clean' | 'diagnostic' | 'home' | 'building' | 'check' | 'arrow'

export function Icon({ name, className = '' }: { name: IconName | string; className?: string }) {
  const paths: Record<string, React.ReactNode> = {
    install: <><rect x="3" y="5" width="18" height="10" rx="2"/><path d="M7 10h.01M17 10h.01M7 19c2-3 4 3 6 0s4 2 6-1"/></>,
    tune: <><path d="M4 6h10M18 6h2M4 12h2M10 12h10M4 18h7M15 18h5"/><circle cx="16" cy="6" r="2"/><circle cx="8" cy="12" r="2"/><circle cx="13" cy="18" r="2"/></>,
    repair: <path d="M14.7 6.3a4 4 0 0 0-5-5L12 3.6 9.6 6 7.3 3.7a4 4 0 0 0 5 5l-7.6 7.6a2 2 0 1 0 2.8 2.8z"/>,
    clean: <><path d="m3 21 9-9M15 4l5 5-8 8-5-5z"/><path d="M17 13v4M15 15h4M7 3v3M5.5 4.5h3"/></>,
    diagnostic: <><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4M8 11h6M11 8v6"/></>,
    home: <><path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10M9 20v-6h6v6"/></>,
    building: <><rect x="4" y="3" width="16" height="18" rx="1"/><path d="M8 7h2M14 7h2M8 11h2M14 11h2M8 15h2M14 15h2M10 21v-3h4v3"/></>,
    check: <path d="m5 12 4 4L19 6"/>,
    arrow: <path d="M5 12h14M13 6l6 6-6 6"/>,
  }
  return <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>
}
