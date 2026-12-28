import React from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const links = [
  ['Google', 'Google Review', import.meta.env.VITE_REVIEW_URL || 'https://www.google.com/maps/search/Turf+Score+100'],
  ['Instagram', 'Instagram', 'https://www.instagram.com/turfscore100?avpt=eng4c2NicHFuaDhs'],
  ['WhatsApp', 'WhatsApp', 'https://wa.me/917999856694']
];

function Delivery() {
  return <div className="delivery" aria-hidden="true">
    <svg width="0" height="0">
      <filter id="isolate" colorInterpolationFilters="sRGB">
        <feComponentTransfer><feFuncA type="linear" slope="5" intercept="-4"/></feComponentTransfer>
      </filter>
    </svg>
    <div className="bowler"><div className="player"/></div>
    <div className="batter"><div className="player"/></div>
    <div className="ball"/>
    <div className="wicket"><i/><i/><i/><b/><b/></div>
  </div>;
}
function App() {
  return <main>
    <header><h1>TURF SCORE</h1><strong>100</strong></header>
    <Delivery/>
    <section>
      <nav aria-label="Turf Score 100">
        {links.map(([icon,label,url]) => <a key={icon} href={url} target="_blank" rel="noreferrer">
          <ServiceIcon name={icon}/>{label}
        </a>)}
      </nav>
    </section>
    <a className="credit" href="https://adversecreation.in/" target="_blank" rel="noreferrer">
      <img src="/adverse-creation.svg" alt="Adverse Creation"/>
    </a>
  </main>;
}
createRoot(document.getElementById('root')).render(<App/>);
function ServiceIcon({ name }) {
  const shapes = {
    Google: <path fill="currentColor" d="M21.6 12.2c0-.7-.1-1.4-.2-2.1H12v3.9h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.8 3-4.3 3-7.3ZM12 22c2.7 0 5-.9 6.6-2.5L15.4 17c-.9.6-2 .9-3.4.9a6 6 0 0 1-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22ZM6.4 13.8a6 6 0 0 1 0-3.6V7.6H3.1a10 10 0 0 0 0 8.8l3.3-2.6ZM12 6.1c1.5 0 2.8.5 3.8 1.5l2.9-2.9A9.7 9.7 0 0 0 12 2a10 10 0 0 0-8.9 5.6l3.3 2.6A6 6 0 0 1 12 6.1Z"/>,
    Instagram: <g fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></g>,
    WhatsApp: <><path fill="none" stroke="currentColor" strokeWidth="1.8" d="M3 21l1.3-4.7A9 9 0 1 1 8 20Z"/><path fill="currentColor" d="M8.2 6.7c-.6 0-1.4.9-1.4 2.1 0 2.7 4.1 7.5 7.8 8.1 1.3.2 2.8-.6 3-1.7l.1-.8-3-1.5-1.1 1.3c-1.5-.6-3.1-2-3.9-3.5l1-1.3-1.3-2.7z"/></>
  };
  return <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24">{shapes[name]}</svg>;
}




