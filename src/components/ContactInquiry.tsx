import { useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { categories } from '../data/portfolioWork'
import { contactEmail, whatsappUrl, inquiryEndpoint } from '../data/contact'

type Status = 'idle'|'sending'|'success'|'error'|'unconfigured'
export default function ContactInquiry(){
  const [status,setStatus]=useState<Status>('idle')
  const latch=useRef(false)
  async function submit(event:FormEvent<HTMLFormElement>){
    event.preventDefault()
    if(latch.current)return
    const form=event.currentTarget
    const data=new FormData(form)
    if(['name','requirements'].some(key=>!String(data.get(key)||'').trim())){setStatus('error');return}
    // Only a configured Formspree form endpoint may receive visitor data.
    if(!/^https:\/\/formspree\.io\/f\/[A-Za-z0-9]+$/.test(inquiryEndpoint)){setStatus('unconfigured');return}
    if(String(data.get('_gotcha')||'').trim()){setStatus('error');return}
    latch.current=true;setStatus('sending')
    const abort=new AbortController()
    const timeout=window.setTimeout(()=>abort.abort(),15000)
    try{
      const body=new FormData()
      data.forEach((value,key)=>body.set(key,String(value).trim()))
      const response=await fetch(inquiryEndpoint,{method:'POST',headers:{Accept:'application/json'},body,signal:abort.signal,credentials:'omit',redirect:'error'})
      if(!response.ok)throw new Error('Submission rejected')
      const result=await response.json()
      if(result?.ok!==true)throw new Error('Submission not confirmed')
      form.reset();setStatus('success')
    }catch{setStatus('error')}
    finally{window.clearTimeout(timeout);latch.current=false}
  }
  return <section id="contact" className="studio-section studio-contact" aria-labelledby="contact-title">
    <div className="portfolio-home-section studio-contact-layout">
      <div className="studio-section-intro">
        <p className="portfolio-home-eyebrow">06 / Contact</p>
        <h2 id="contact-title">Tell me about<br/>your next <span>project.</span></h2>
        <p>Where does your team lose time or miss opportunities? Walk me through one example and the result you want. I’ll suggest a practical first step.</p>
        <div className="studio-contact-links">
          <a className="portfolio-secondary-btn" href={`mailto:${contactEmail}`}>Email me ↗</a>
          <a className="portfolio-secondary-btn" href={whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>
        </div>
        <p className="studio-contact-note">Open for freelance and remote opportunities.</p>
      </div>
      <form className="studio-contact-form" name="portfolio-inquiry" method="POST" onSubmit={submit} aria-busy={status==='sending'}>
        <input type="hidden" name="subject" value="New portfolio project inquiry"/>
        <div hidden><label>Leave this blank<input name="_gotcha" tabIndex={-1} autoComplete="off"/></label></div>
        <div className="studio-form-pair">
          <label>Full name <span>*</span><input name="name" required maxLength={100} autoComplete="name" placeholder="Your name"/></label>
          <label>Email address <span>*</span><input name="email" type="email" required maxLength={254} autoComplete="email" placeholder="you@company.com"/></label>
        </div>
        <label>Company or website (optional)<input name="company" maxLength={180} placeholder="Business or website" autoComplete="organization"/></label>
        <div className="studio-form-pair">
          <label>Service needed <span>*</span><select name="service" required defaultValue=""><option value="" disabled>Choose a service</option>{categories.map(c=><option key={c.id}>{c.title}</option>)}<option>Other / Not sure yet</option></select></label>
          <label>Estimated budget (optional)<select name="budget" defaultValue="Not decided yet">{['Not decided yet','Under $500','$500–$1,000','$1,000–$2,500','$2,500–$5,000','$5,000+'].map(b=><option key={b}>{b}</option>)}</select></label>
        </div>
        <label>Project requirements <span>*</span><textarea name="requirements" required maxLength={1600} rows={5} placeholder="What happens today, who handles it and what would you like to change?"/></label>
        <p className="studio-form-note">Your details will be processed by Formspree and used to respond to your inquiry. Please do not include passwords or sensitive information.</p>
        <button className="portfolio-primary-btn" type="submit" disabled={status==='sending'}>{status==='sending'?'Sending…':'Send project inquiry ↗'}</button>
        <div role="status" aria-live="polite" className={`studio-form-feedback ${status}`}>
          {status==='success'?'Thank you. Your inquiry has been submitted. I’ll respond by email.':status==='error'?'Your inquiry could not be confirmed. Your details are still here. Check your connection and try again, or use Email me or WhatsApp.':status==='unconfigured'?'Online inquiry delivery is not configured yet. No inquiry was sent. Please use Email me or WhatsApp instead.':''}
        </div>
      </form>
    </div>
  </section>
}
