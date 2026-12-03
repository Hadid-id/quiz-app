export function DolanLogoIcon({ size = 34 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <rect width="36" height="36" rx="10" fill="#2557F5" />
      <rect x="8.5" y="8.5" width="7.5" height="7.5" rx="2.2" fill="#FFFFFF" />
      <rect x="20" y="8.5" width="7.5" height="7.5" rx="2.2" fill="#FFFFFF" />
      <rect x="8.5" y="20" width="7.5" height="7.5" rx="2.2" fill="#FFFFFF" />
      <rect x="20" y="20" width="7.5" height="7.5" rx="3.75" fill="#FFFFFF" />
    </svg>
  );
}

export function NavIcon({ id, active }) {
  const color = active ? '#2557F5' : '#647084';
  const strokeWidth = 1.75;

  switch (id) {
    case 'beranda':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 10.5L12 3l9 7.5V20a1.5 1.5 0 0 1-1.5 1.5H15v-6.5h-6V21.5H4.5A1.5 1.5 0 0 1 3 20v-9.5Z" />
        </svg>
      );
    case 'bank-soal':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round">
          <line x1="4" y1="7" x2="20" y2="7" />
          <line x1="4" y1="12" x2="15" y2="12" />
          <line x1="4" y1="17" x2="18" y2="17" />
        </svg>
      );
    case 'sesi-game':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
          <rect x="2.5" y="6.5" width="19" height="11" rx="5.5" />
          <line x1="7.5" y1="10" x2="7.5" y2="14" />
          <line x1="5.5" y1="12" x2="9.5" y2="12" />
          <circle cx="15.5" cy="10.8" r="0.8" fill={color} stroke="none" />
          <circle cx="17.5" cy="13.2" r="0.8" fill={color} stroke="none" />
        </svg>
      );
    case 'kelas-siswa':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
          <circle cx="9" cy="8.5" r="3" />
          <path d="M3.5 19c0-2.8 2.4-4.5 5.5-4.5s5.5 1.7 5.5 4.5" />
          <circle cx="16.5" cy="9.5" r="2.3" />
          <path d="M16.5 14.8c2.2.2 4 1.5 4 4.2" />
        </svg>
      );
    case 'laporan':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round">
          <line x1="5" y1="19" x2="19" y2="19" />
          <line x1="7" y1="19" x2="7" y2="13" />
          <line x1="12" y1="19" x2="12" y2="7" />
          <line x1="17" y1="19" x2="17" y2="10" />
        </svg>
      );
    case 'pengaturan':
    default:
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
        </svg>
      );
  }
}

export function ArrowRightIcon({ size = 16, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="4" y1="10" x2="15.5" y2="10" />
      <polyline points="11 5.5 15.5 10 11 14.5" />
    </svg>
  );
}

export function CheckIcon({ size = 18, color = '#0F9D7A' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

export function LinesIcon({ size = 18, color = '#B46924' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round">
      <line x1="5" y1="8" x2="19" y2="8" />
      <line x1="5" y1="12.5" x2="15" y2="12.5" />
      <line x1="5" y1="17" x2="19" y2="17" />
    </svg>
  );
}

export function StarOutlineIcon({ size = 18, color = '#2557F5' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 3 14.8 8.8 21 9.6 16.5 14 17.6 20.2 12 17.2 6.4 20.2 7.5 14 3 9.6 9.2 8.8 12 3" />
    </svg>
  );
}

export function WarningTriangleIcon({ size = 17, color = '#9A5114' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10.3 3.9 2.2 18a1.8 1.8 0 0 0 1.6 2.7h16.4a1.8 1.8 0 0 0 1.6-2.7L13.7 3.9a1.9 1.9 0 0 0-3.4 0Z" />
      <line x1="12" y1="9.5" x2="12" y2="13.5" />
      <circle cx="12" cy="16.8" r="0.7" fill={color} stroke="none" />
    </svg>
  );
}

export function MonitorIcon({ size = 17, color = '#2557F5' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="12.5" rx="2.2" />
      <line x1="8" y1="20" x2="16" y2="20" />
      <line x1="12" y1="16.5" x2="12" y2="20" />
    </svg>
  );
}

export function PlayFilledIcon({ size = 16, color = '#1A1F2E' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M8 5.8v12.4a.8.8 0 0 0 1.24.67l9.8-6.2a.8.8 0 0 0 0-1.34l-9.8-6.2A.8.8 0 0 0 8 5.8Z" />
    </svg>
  );
}

export function TrashIcon({ size = 15, color = '#CD2B2B' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
      <path d="M10 11v6" />
      <path d="M14 11v6" />
      <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
    </svg>
  );
}
