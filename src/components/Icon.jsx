// Line icons. <Icon name="phone" size={20} />
const S = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' };
const P = {
  phone: <path {...S} d="M5 3h4l2 5-2.5 1.5a11 11 0 006 6L16 13l5 2v4a2 2 0 01-2 2A16 16 0 013 5a2 2 0 012-2z" />,
  cal: <g {...S}><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M3 10h18M8 3v4M16 3v4M8 14h2M14 14h2M8 17h2" /></g>,
  pin: <g {...S}><path d="M12 22s7-6.5 7-12a7 7 0 00-14 0c0 5.5 7 12 7 12z" /><circle cx="12" cy="10" r="2.5" /></g>,
  clock: <g {...S}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></g>,
  mail: <g {...S}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></g>,
  check: <path {...S} strokeWidth="2.6" d="M5 12.5l4.5 4.5L19 7.5" />,
  arrow: <path {...S} strokeWidth="2.2" d="M5 12h14M13 6l6 6-6 6" />,
  steth: <g {...S}><path d="M6 3v6a5 5 0 0010 0V3" /><path d="M11 14v2a5 5 0 0010 0v-2" /><circle cx="21" cy="12" r="2" /><path d="M5 3h2M15 3h2" /></g>,
  pill: <g {...S}><rect x="2.5" y="8" width="19" height="8" rx="4" transform="rotate(-35 12 12)" /><path d="M9.6 7.6l4.6 6.6" /></g>,
  leaf: <g {...S}><path d="M5 19c0-9 6-14 15-15-1 9-6 15-15 15z" /><path d="M5 19l8-8" /></g>,
  baby: <g {...S}><circle cx="12" cy="9" r="5" /><path d="M10 8.5h.01M14 8.5h.01M10.5 11a2 2 0 003 0" /><path d="M7 21c0-3 2.2-5 5-5s5 2 5 5" /></g>,
  band: <g {...S}><rect x="2" y="8" width="20" height="8" rx="4" transform="rotate(-45 12 12)" /><path d="M10 12h.01M12 10h.01M14 12h.01M12 14h.01" strokeWidth="2.6" /></g>,
  flask: <g {...S}><path d="M9 3h6M10 3v6L4.5 18.5A2 2 0 006.3 21h11.4a2 2 0 001.8-2.5L14 9V3" /><path d="M7 15h10" /></g>,
  heart: <g {...S}><path d="M12 21s-8-5-8-11a4.5 4.5 0 018-2.8A4.5 4.5 0 0120 10c0 6-8 11-8 11z" /><path d="M7 12h3l1.5-2.5 2 5L15 12h2" /></g>,
  shield: <g {...S}><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /><path d="M9 12l2 2 4-4" /></g>,
  medal: <g {...S}><circle cx="12" cy="15" r="6" /><path d="M8.5 10L6 3h4l2 4 2-4h4l-2.5 7" /></g>,
  hosp: <g {...S}><path d="M4 21V8l8-5 8 5v13z" /><path d="M12 9v6M9 12h6M9 21v-3h6v3" /></g>,
  user: <g {...S}><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0116 0" /></g>,
  family: <g {...S}><circle cx="7" cy="6" r="2.5" /><circle cx="17" cy="6" r="2.5" /><circle cx="12" cy="12" r="2" /><path d="M3 20v-4a4 4 0 018 0M13 16a4 4 0 018 0v4M9 21v-2a3 3 0 016 0v2" /></g>,
  chat: <g {...S}><path d="M4 5h16v11H9l-5 4z" /><path d="M8 10h8M8 13h5" /></g>,
  chart: <g {...S}><path d="M3 3v18h18" /><path d="M7 14l4-4 3 3 6-6" /></g>,
  thermo: <g {...S}><path d="M14 14.8V5a2 2 0 10-4 0v9.8a4 4 0 104 0z" /><path d="M12 9v7" /></g>,
  drop: <g {...S}><path d="M12 3s6 6.5 6 11a6 6 0 01-12 0c0-4.5 6-11 6-11z" /><path d="M9.5 14.5a2.5 2.5 0 002.5 2.5" /></g>,
  gland: <g {...S}><path d="M12 6c-2-3-8-2-8 3 0 4 4 7 8 9 4-2 8-5 8-9 0-5-6-6-8-3z" /><path d="M12 6v12" /></g>,
  lungs: <g {...S}><path d="M12 3v8M12 11l-3 2M12 11l3 2" /><path d="M8 7C5 7 3 12 3 17c0 2 1 3 3 3s3-2 3-4v-6" /><path d="M16 7c3 0 5 5 5 10 0 2-1 3-3 3s-3-2-3-4v-6" /></g>,
  skin: <g {...S}><path d="M4 7c3-3 13-3 16 0v10c-3 3-13 3-16 0z" /><path d="M8 10h.01M12 12h.01M16 10h.01M10 15h.01M15 14h.01" strokeWidth="2.8" /></g>,
  woman: <g {...S}><circle cx="12" cy="9" r="5" /><path d="M12 14v8M9 19h6" /></g>,
  bone: <path {...S} d="M8.5 6.5a2.5 2.5 0 10-3.5 3.5 2.5 2.5 0 103.5 3.5l1-1L14 17l-1 1a2.5 2.5 0 103.5 3.5 2.5 2.5 0 103.5-3.5 2.5 2.5 0 10-3.5-3.5l-1 1L11 10l1-1A2.5 2.5 0 108.5 5.5z" />,
  alert: <g {...S} strokeWidth="2.2"><path d="M12 3l10 18H2z" /><path d="M12 10v4M12 17.5h.01" /></g>,
  menu: <path {...S} strokeWidth="2.4" d="M4 7h16M4 12h16M4 17h16" />,
  close: <path {...S} strokeWidth="2.4" d="M6 6l12 12M18 6L6 18" />,
  star: <path fill="currentColor" d="M12 2.8l2.8 5.8 6.4.9-4.6 4.5 1.1 6.3L12 17.3l-5.7 3 1.1-6.3L2.8 9.5l6.4-.9z" />,
  plus: <path {...S} d="M12 5v14M5 12h14" />,
  quote: <path fill="currentColor" d="M7 6C4 7 2.5 9.5 2.5 13v5h7v-7h-4c0-2 1-3.5 3-4.2zm11 0c-3 1-4.5 3.5-4.5 7v5h7v-7h-4c0-2 1-3.5 3-4.2z" />,
  wa: <path fill="currentColor" d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.2a8.2 8.2 0 01-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1112 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 01-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 00-.7.3 3 3 0 00-.9 2.2 5.2 5.2 0 001.1 2.7 11.8 11.8 0 004.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 001.8-1.2 2.2 2.2 0 00.1-1.2c0-.1-.2-.2-.5-.3z" />,
};

export default function Icon({ name, size = 22, className, style }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" className={className} style={style} aria-hidden="true">{P[name] || P.plus}</svg>;
}
