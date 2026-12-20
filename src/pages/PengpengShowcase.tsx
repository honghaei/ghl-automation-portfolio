import LeadSenseScrollShowcase, { ShowcaseProof } from '../components/LeadSenseScrollShowcase'
import { projects } from '../data/projects'
import './PengpengShowcase.css'

const project = projects.find(item => item.slug === 'pengpeng-ai-expense-tracker')!
const images = project.screenshots.filter(shot => Boolean(shot.image))
const paths = [
  { number:'01', title:'See the full financial picture', text:'Start at a connected dashboard showing total balance, daily spending, recent transactions and the category budgets that matter this month.' },
  { number:'02', title:'Give every peso a purpose', text:'Create category wallets, assign spending limits, move money between them and monitor the pace of expenses against available budget.' },
  { number:'03', title:'Plan for obligations and goals', text:'Track upcoming bills and subscriptions, organize payday allocations and make savings goals a visible part of the monthly plan.' },
  { number:'04', title:'Ask Pengpeng what the numbers mean', text:'Use local financial context to ask about spending patterns, risk of running out of budget and potential room to save.' },
]
const capabilities = [
 { no:'01', title:'Smart category wallets', text:'Set a cap for groceries or transport and record purchases against it. The wallet shows how much of that category is still available.', src:'/projects/pengpeng/03-wallets.png', tag:'CONTROL YOUR SPENDING', prompt:'How much of my transport budget is left?' },
 { no:'02', title:'Bills and subscriptions', text:'Review upcoming and overdue items together. Seeing due dates next to recorded payment status makes it easier to spot a bill you still need to handle.', src:'/projects/pengpeng/04-bills.png', tag:'STAY AHEAD OF PAYMENTS', prompt:'Which subscriptions renew before payday?' },
 { no:'03', title:'Savings goals and payday planning', text:'Split recorded income between wallets by percentage and check contributions against a savings target. A shortfall is visible while there is still time to adjust the plan.', src:'/projects/pengpeng/06-profile-goals.png', tag:'BUILD BETTER FINANCIAL HABITS', prompt:'How close am I to my target?' },
]

export default function PengpengShowcase(){
 return <main className="peng-case">
   <div className="peng-shell"><a className="peng-back" href="/#development-projects">← Back to development projects</a></div>
   <section className="peng-hero peng-shell">
     <div className="peng-hero-copy">
       <span className="peng-kicker">PERSONAL FINANCE · PAYDAY PLANNING</span>
       <h1>Pengpeng — <em>The Smart AI Expense Tracker.</em></h1>
       <p className="peng-lead">For people budgeting between paydays, a balance alone can hide what’s due next. Pengpeng brings spending limits, upcoming bills and savings goals together so you can check what’s already spoken for before making a purchase.</p>
       <p className="peng-hero-sub">Log a purchase, check the remaining wallet budget and ask which categories are using it up. The answers draw on records saved on your phone.</p>
       <div className="peng-tags">{['React Native','Expo','AsyncStorage','Local retrieval & analytics','Personal finance UX'].map(t=><span key={t}>{t}</span>)}</div>
       <div className="peng-actions"><a href="#peng-how" className="peng-btn peng-btn--primary">Explore how Pengpeng works ↘</a><a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="peng-btn peng-btn--ghost">View source code ↗</a></div>
       <small className="peng-safe-note">Local records · Insights depend on what you log · Personal budgeting only</small>
     </div>
     <div className="peng-hero-display"><div className="peng-halo"/><img className="peng-hero-phone" src="/projects/pengpeng/01-splash.png" alt="Original Pengpeng splash screen"/><div className="peng-assistant-chip"><img src="/projects/pengpeng/pengpeng-avatar.png" alt=""/><div><strong>Meet Pengpeng</strong><span>Your financial context, explained.</span></div></div></div>
   </section>
   <section className="peng-signal"><div className="peng-shell peng-signal-inner"><div><strong>One connected view</strong><span>Transactions, balances, wallets</span></div><div><strong>Plan ahead</strong><span>Bills, payday, saving goals</span></div><div><strong>Context-aware insights</strong><span>Ask questions about your records</span></div><div><strong>Local-first</strong><span>Persistent personal finance data</span></div></div></section>
   <section className="peng-section peng-shell" id="peng-how"><div className="peng-section-intro"><span className="peng-kicker">01 / THE FINANCIAL PROBLEM</span><h2>What’s left <em>until payday?</em></h2><p>Imagine seeing ₱5,000 in your balance with ₱2,000 in bills due and ₱1,000 earmarked for savings. That leaves ₱2,000 for other spending. This example shows why Pengpeng puts upcoming commitments alongside spending history.</p></div><div className="peng-strategy"><div className="peng-strategy-anchor"><img src="/projects/pengpeng/05-pengpeng-ai.png" alt="Pengpeng context-aware insights on a mobile screen"/><p>A wallet can be close to its limit even when the total balance looks healthy.</p></div><div className="peng-strategy-story">{paths.map(p=><article key={p.number}><span>{p.number}</span><div><h3>{p.title}</h3><p>{p.text}</p></div></article>)}</div></div></section>
   <section className="peng-section peng-section--tint"><div className="peng-shell"><div className="peng-section-intro"><span className="peng-kicker">02 / EVERYDAY CAPABILITIES</span><h2>A practical toolkit for <em>more confident decisions.</em></h2><p>Start with a spending limit, check what’s coming due and track a goal across paydays.</p></div><div className="peng-capability-list">{capabilities.map((feature,i)=><article className={`peng-capability-row${i%2?' peng-capability-row--reverse':''}`} key={feature.no}><div className="peng-capability-visual"><img src={feature.src} alt={feature.title} loading="lazy"/></div><div className="peng-capability-description"><span className="peng-kicker">{feature.no} / {feature.tag}</span><h3>{feature.title}</h3><p>{feature.text}</p><span className="peng-detail-line">{feature.prompt}</span></div></article>)}</div></div></section>
   <section className="peng-section peng-shell"><div className="peng-insights"><div><span className="peng-kicker">03 / THE INTELLIGENCE LAYER</span><h2>Pengpeng responds to <em>your own financial context.</em></h2><p>When you ask about spending, Pengpeng retrieves relevant transactions, categories, budgets and goals from local storage. Rules and calculations turn those records into spending summaries and warnings about budget limits.</p><p>If you forget to log a purchase, the summary will miss it too. Adding it changes the figures the app can retrieve. The model does not retrain on your records.</p></div><div className="peng-insights-questions"><span>EXAMPLE QUESTIONS THE SYSTEM IS DESIGNED TO ADDRESS</span><blockquote>“Where did most of my money go this month?”</blockquote><blockquote>“Which wallet is close to its spending limit?”</blockquote><blockquote>“How much room do I have to save?”</blockquote></div></div></section>
   <section className="peng-section peng-shell" id="peng-screens"><div className="peng-section-intro"><span className="peng-kicker">04 / PRODUCT WALKTHROUGH</span><h2>Explore the real <em>mobile experience.</em></h2><p>Scroll the page to move through the real application screens in order, or choose a feature directly. Open the selected image to view the full-resolution screenshot.</p></div><LeadSenseScrollShowcase
     className="peng-lss-walkthrough"
     title="Pengpeng / Product walkthrough"
     steps={images.map(shot=>({title:shot.title,description:shot.description,eyebrow:'ACTUAL MOBILE APPLICATION'}))}
     renderContent={(_step, index)=> {
       const shot=images[index]
       return <ShowcaseProof image={shot.image ?? ''} title={shot.title} description={shot.description} eyebrow={`SCREEN ${String(index+1).padStart(2,'0')} / ${images.length}`}/>
     }}
   /></section>
   <section className="peng-section peng-shell"><div className="peng-outcome"><span className="peng-kicker">ENGINEERING & PRODUCT DESIGN</span><h2>Can people plan their next payday faster?</h2><p>For a team building a budgeting app, I’d test whether people can identify the next bill and remaining wallet budget faster than with their usual notes. I can adapt the React Native screens, local storage and allocation rules to different pay cycles.</p><a className="peng-btn peng-btn--primary" href="/#contact">Discuss a similar application ↗</a></div></section>
 </main>
}
