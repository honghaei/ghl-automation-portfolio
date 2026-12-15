export default function StudioIcon({ name }: { name: string }) {
  return <svg viewBox="0 0 32 32" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {name === 'crm' ? <><path d="M4 27h24M7 24V15h5v9m2 0V10h5v14m2 0V5h5v19"/></> :
    name === 'funnel' ? <path d="M3 5h26v3L19 19v8l-6-3v-5L3 8z"/> :
    name === 'automation' ? <><circle cx="16" cy="6" r="3.5"/><circle cx="6" cy="25" r="3.5"/><circle cx="26" cy="25" r="3.5"/><path d="M16 10v5m0 0L8 22m8-7 8 7"/></> :
    <><path d="m11 9-8 7 8 7m10-14 8 7-8 7M19 5l-6 22"/></>}
  </svg>
}
