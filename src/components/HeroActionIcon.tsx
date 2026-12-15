export default function HeroActionIcon({name}:{name:'folder'|'chat'|'arrow'}) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    {name==='folder'?<path d="M3 18V6a1.5 1.5 0 0 1 1.5-1.5H9l2 2H19a2 2 0 0 1 2 2v1H7l-4 10h16l3-10H7"/>:name==='chat'?<path d="M21 11.5a9 9 0 0 1-9 9 9.8 9.8 0 0 1-4-.9L3 21l1.4-4.8A9 9 0 1 1 21 11.5Z"/>:<path d="M4 12h15M13 6l6 6-6 6"/>}
  </svg>
}
