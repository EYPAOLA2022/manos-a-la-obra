export function Logo({ size = 42 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 240 240" aria-hidden="true">
      <rect width="240" height="240" rx="48" fill="#26282c" />
      <path d="M48 176V98L84 58L120 98L156 58L192 98V176" fill="none" stroke="#E65416" strokeWidth="20" />
      <rect x="40" y="186" width="160" height="12" fill="#D8D6C9" />
      <rect x="104" y="132" width="32" height="44" fill="#D8D6C9" />
      <circle cx="156" cy="58" r="7" fill="#ffd2b8" />
    </svg>
  );
}

export function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#fff" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.2c0-.1-.2-.2-.4-.3Z" />
    </svg>
  );
}

export function Check({ dark = false }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r={dark ? 10 : 11} fill="#E65416" />
      <path d="M7 12.5l3 3 7-7" fill="none" stroke={dark ? '#1f2023' : '#fff'} strokeWidth="2.5" />
    </svg>
  );
}

export function Pin() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
    </svg>
  );
}

// Íconos de línea para la franja naranja (toman el color del texto)
export function LineIcon({ name }) {
  const p = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' };
  switch (name) {
    case 'reloj':
      return (<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" {...p} /><path d="M12 7v5l3 2" {...p} /></svg>);
    case 'casa':
      return (<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11l9-7 9 7M5 9.5V20h14V9.5M10 20v-6h4v6" {...p} /></svg>);
    case 'chat':
      return (<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H9l-5 4Z" {...p} /><path d="M8 10h8M8 13h5" {...p} /></svg>);
    case 'escudo':
      return (<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6Z" {...p} /><path d="M8.5 12l2.5 2.5 4.5-5" {...p} /></svg>);
    default:
      return null;
  }
}

export function ServiceIcon({ name }) {
  switch (name) {
    case 'marco':
      return (<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="9" y="3" width="22" height="34" rx="2" fill="#E65416" /><rect x="13" y="7" width="14" height="30" fill="#c98a5e" /><circle cx="24" cy="22" r="2" fill="#E65416" /></svg>);
    case 'ventana':
      return (<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="4" y="7" width="32" height="26" rx="2" fill="#E65416" /><rect x="8" y="11" width="24" height="18" fill="#9fd0e6" /><path d="M20 11V29M8 20H32" stroke="#E65416" strokeWidth="2.5" /></svg>);
    case 'soldar':
      return (<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M5 35V12M35 35V12M5 15H35M5 26H35M13 15V35M21 15V35M29 15V35" stroke="#2f3238" strokeWidth="2.8" fill="none" /><g stroke="#E65416" strokeWidth="2.4" strokeLinecap="round"><path d="M21 26l-6-6M21 26l7-5M21 26l-1-8" /></g></svg>);
    case 'arreglo':
      return (<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M9 31l13-13" stroke="#E65416" strokeWidth="5" strokeLinecap="round" /><circle cx="26" cy="14" r="7.5" fill="none" stroke="#E65416" strokeWidth="4" /><circle cx="26" cy="14" r="2.5" fill="#E65416" /></svg>);
    case 'techo':
      return (<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M3 21L20 7l17 14" fill="none" stroke="#2f3238" strokeWidth="3.2" strokeLinejoin="round" /><path d="M8 19v16h24V19" fill="none" stroke="#2f3238" strokeWidth="2.6" /><path d="M20 15c-3 4-4.5 6.5-4.5 8.5a4.5 4.5 0 0 0 9 0c0-2-1.5-4.5-4.5-8.5Z" fill="#E65416" /></svg>);
    case 'obra':
      return (<svg viewBox="0 0 40 40" aria-hidden="true"><g fill="#E65416"><rect x="4" y="26" width="15" height="8" rx="1" /><rect x="21" y="26" width="15" height="8" rx="1" /><rect x="12" y="16" width="16" height="8" rx="1" /></g><path d="M24 4l8 8M30 4l-6 6" stroke="#2f3238" strokeWidth="2.6" strokeLinecap="round" /></svg>);
    case 'tanque':
      return (<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="8" y="5" width="20" height="24" rx="4" fill="#E65416" /><path d="M8 12h20" stroke="#fff" strokeWidth="2" /><path d="M28 22h6v13M18 29v6" stroke="#2f3238" strokeWidth="3" fill="none" strokeLinecap="round" /></svg>);
    case 'poda':
      return (<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="18" y="20" width="4" height="17" fill="#6f4a2d" /><circle cx="20" cy="16" r="12" fill="#4f8a3c" /><circle cx="15" cy="12" r="5" fill="#6aa94f" /></svg>);
    default:
      return null;
  }
}
