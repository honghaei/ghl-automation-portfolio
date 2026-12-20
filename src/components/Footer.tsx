import { Link } from 'react-router-dom'
import { contactEmail, whatsappUrl } from '../data/contact'
import './Footer.css'
import { portfolioCaseVisitKey } from './PortfolioScrollMemory'

export default function Footer(){
  return <footer className="portfolio-footer studio-footer" aria-label="Footer" onClick={e=>{if((e.target as Element).closest('a[href^="/#"]')){try{window.sessionStorage.removeItem(portfolioCaseVisitKey)}catch{/* storage unavailable */}}}}>
    <div className="portfolio-footer-inner">
      <div className="studio-footer-top"><span className="studio-footer-kicker">07 / CONNECT</span><Link to="/#home" className="studio-footer-back">Back to top ↑</Link></div>
      <div className="portfolio-footer-main">
        <div className="portfolio-footer-brand"><h2>Charles Jacob Lat<span>.</span></h2><p>I build web and mobile apps and connect the tools teams use to manage inquiries, bookings and day-to-day work.</p><span className="portfolio-footer-role">Full Stack Development · Systems · AI Automation</span></div>
        <div className="portfolio-footer-group"><h3>Explore</h3><div className="portfolio-footer-links"><Link to="/#services">Services</Link><Link to="/work">Project archive</Link><Link to="/#about">About &amp; skills</Link><Link to="/#faqs">FAQs</Link></div></div>
        <div className="portfolio-footer-group"><h3>Get in touch</h3><div className="portfolio-footer-links"><a href={`mailto:${contactEmail}`}>Email ↗</a><a href={whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp ↗</a><a href="https://github.com/honghaei" target="_blank" rel="noopener noreferrer">GitHub ↗</a><Link to="/#contact">Project inquiry</Link></div></div>
      </div>
      <div className="portfolio-footer-bottom"><p>© {new Date().getFullYear()} Charles Jacob Lat. All rights reserved.</p><p className="portfolio-footer-status">Open for opportunities</p></div>
    </div>
  </footer>
}
