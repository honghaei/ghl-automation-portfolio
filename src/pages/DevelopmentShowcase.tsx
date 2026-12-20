import LeadSenseScrollShowcase, { ShowcaseProof } from '../components/LeadSenseScrollShowcase'
import ScrollProcessTimeline from '../components/ScrollProcessTimeline'
import type { Project } from '../data/projects'
import './DevelopmentShowcase.css'

type Module = { number: string; title: string; text: string }
type EvidenceChapter = { title: string; eyebrow: string; explanation: string; shots: number[] }
type CaseNarrative = {
  eyebrow: string; title: string; emphasis: string; subtitle: string; audience: string
  context: [string, string]; approach: [string, string]; journey: string; outcome: string
  challenges: Module[]; decisions: Module[]; process: Module[]
  technology: { title: string; tools: string; purpose: string }[]
  evidence: EvidenceChapter[]; result: string; boundary: string
}

const details: Record<string, CaseNarrative> = {
  'lakbay-3d-philippines-tourism-map': {
    eyebrow: 'Travel discovery / Interactive 3D map',
    title: 'The Philippines, explored', emphasis: 'in three dimensions.',
    subtitle: 'For travelers deciding where to go next, Lakbay puts destinations, photos and directions on the same map. Visitors can build a shortlist without piecing together a trip from separate tabs.',
    context: ['A beautiful photo.', 'But where is it?'],
    audience: 'A provincial tourism office or travel publisher needs to help visitors discover places beyond the headline attraction. A list of names gives little sense of what else is nearby.',
    challenges: [
      {number:'01',title:'Lost between tabs',text:'A visitor sees a beach in an article, opens a map to locate it and loses the other places they were considering.'},
      {number:'02',title:'Too much at once',text:'Showing every attraction at nationwide scale makes individual destinations hard to pick out. Visitors need a way to narrow the map first.'},
      {number:'03',title:'Listings need an editor',text:'Public map entries can be incomplete. A tourism team needs to check the source before recommending a place to visitors.'},
    ],
    approach: ['Start with a province.', 'Keep the map in view.'],
    journey: 'Follow a traveler from a countrywide view to a shortlist saved in this browser.',
    outcome: 'Which places make the shortlist?',
    decisions: [
      {number:'01',title:'3D exploration as the core interface',text:'I used CesiumJS to make the map itself the main product. Province labels, interactive borders, camera transitions, and zoom-aware attraction markers create context before detail.'},
      {number:'02',title:'Review before publication',text:'Supabase tracks the source and review status of each candidate. Editors can hold an incomplete listing back until they have enough information.'},
      {number:'03',title:'From map curiosity to trip planning',text:'Destination previews link to rich detail pages and credited imagery, while a browser-persistent wishlist helps users collect places for later.'},
    ],
    process: [
      {number:'01',title:'Explore the Philippines',text:'Start from a nationwide 3D view with province boundaries and labels.'},
      {number:'02',title:'Find the relevant destination',text:'Search, select provinces, or use map navigation to narrow the geographic area.'},
      {number:'03',title:'Browse curated attractions',text:'Open curated pins, previews, categories and source-backed destination details.'},
      {number:'04',title:'Create a shortlist',text:'Save favorites and use gallery, location and direction details to plan an itinerary.'},
    ],
    technology: [
      {title:'Product interface',tools:'Next.js 16 · React · TypeScript',purpose:'Page architecture, responsive UI, search, favorites and destination presentation.'},
      {title:'Geospatial experience',tools:'CesiumJS · Cesium ion',purpose:'3D map rendering, geographic camera movement, province selection and attraction positioning.'},
      {title:'Destination data',tools:'Supabase · OpenStreetMap · Wikimedia',purpose:'Stored destination information, curation metadata, source verification and attributed imagery.'},
      {title:'Release workflow',tools:'GitHub · Netlify',purpose:'Version control, environment configuration and deployment of the live site.'},
    ],
    evidence: [
      {eyebrow:'01 / Exploration',title:'A map that invites discovery',explanation:'The real experience starts with geographic context. Users move from a nationwide view into selected provinces and attraction previews without losing their place.',shots:[0,1]},
      {eyebrow:'02 / Destination content',title:'From a pin to a meaningful place',explanation:'Destination profiles turn map coordinates into something useful: cultural or natural context, credited images and practical visit information.',shots:[2,3]},
      {eyebrow:'03 / Product utility',title:'Save places, then return to them',explanation:'A personal wishlist bridges discovery and trip planning. The saved state remains available in the browser.',shots:[4]},
    ],
    result:'For a regional guide, I can adapt the map to local categories and editorial checks. Test whether visitors find and save a second attraction more easily than with a directory. Saved places indicate interest, while actual visits require separate evidence.',
    boundary:'The wishlist stays in the current browser. Destination coverage depends on editorial review.',
  },
  'campusflow-learning-management-system': {
    eyebrow:'School administration / Learning management',
    title:'From approved enrollment',emphasis:'to the first lesson.',
    subtitle:'For schools with several sections per grade, CampusFlow connects registrar approval to subject access. Students can find their modules on day one, with fewer requests for teachers to resend links.',
    context:['The class list changed.', 'Who can open the lesson?'],
    audience:'Registrars confirm placement, teachers publish materials and students need the right files. When each uses a separate list, even a routine section change can hold up a lesson.',
    challenges:[
      {number:'01',title:'Enrollment and access drift apart',text:'If teachers distribute links from a copied roster, they may miss a new student or share material with the wrong section.'},
      {number:'02',title:'Files get buried in chat',text:'A learner who misses a message has to ask for the worksheet again. Teachers spend time forwarding the same files.'},
      {number:'03',title:'Students lose their place',text:'A folder of downloads gives a student little indication of which modules they finished or where to find a certificate.'},
    ],
    approach:['One approved placement.', 'The right subjects.'],
    journey:'Start with registrar review and follow a student into an assigned subject, a module and a conversation with the teacher.',
    outcome:'Could teachers spend less time fixing access?',
    decisions:[
      {number:'01',title:'Role-based academic journeys',text:'Registrar-reviewed placement governs subject enrollment; student and instructor dashboards reflect the access and tasks relevant to each role.'},
      {number:'02',title:'Subject → modules → files',text:'A consistent hierarchy organizes course content. Instructors can publish learning resources and students can preview, download and mark progress.'},
      {number:'03',title:'Keep questions and certificates accessible',text:'Certificate assignment and in-app messaging sit alongside learning activity, while responsive interface refinements keep daily tasks practical.'},
    ],
    process:[
      {number:'01',title:'Sign in and confirm academic access',text:'The registrar reviews placement. Until approval, the student needs the registrar to resolve eligibility before choosing a section.'},
      {number:'02',title:'Open assigned subjects',text:'The student selects an eligible section and opens the subjects linked to that placement.'},
      {number:'03',title:'Learn and track progress',text:'Module files open in protected previews or downloads; course progress updates as learning activities are completed.'},
      {number:'04',title:'Collaborate and document achievement',text:'Instructors manage content, students use messaging, and certificates remain available for preview and download.'},
    ],
    technology:[
      {title:'Backend & access',tools:'Laravel · PHP',purpose:'Role-aware application logic, routes, academic enrollment checks and resource handling.'},
      {title:'UI & templates',tools:'Blade · JavaScript · Responsive CSS',purpose:'Student and instructor screens, subject navigation, interactions and mobile-friendly page layouts.'},
      {title:'Data persistence',tools:'MySQL',purpose:'Courses, enrollments, modules, account records, certificates and message data.'},
      {title:'Development environment',tools:'Laragon · Local test data',purpose:'Isolated validation using fictional student, instructor and academic records.'},
    ],
    evidence:[
      {eyebrow:'01 / Student experience',title:'An academic dashboard with a clear next step',explanation:'The student journey connects a high-level overview with assigned subjects and module progress so learning content is accessible without hunting through menus.',shots:[0,1,2]},
      {eyebrow:'02 / Content delivery',title:'Modules built around usable course resources',explanation:'Files can be previewed in context, and instructors have a separate workspace for managing what learners can access.',shots:[3,4,5]},
      {eyebrow:'03 / Academic governance',title:'Enrollment before access',explanation:'The registrar verification interface documents the academic gate that connects enrollment eligibility to student subject access.',shots:[6]},
      {eyebrow:'04 / Records & communication',title:'Keep achievement and discussion in one place',explanation:'Certificates and instructor messaging extend the platform beyond a list of files into a coordinated student experience.',shots:[7,8,9,10]},
    ],
    result:'I can adapt the placement rules to one grade and pilot the first week of classes. Compare missing-subject reports and repeat file requests per class, then check how many approved students can open their first module without help.',
    boundary:'Local demonstration with fictional student records. The school retains responsibility for placement decisions.',
  },
  'iparcel-hrms': {
    eyebrow:'Multi-company HR / Workforce administration',
    title:'One HR team.',emphasis:'Four company rosters.',
    subtitle:'IParcel HRMS gives a shared HR team one place to check attendance, review leave and produce company reports. Staff can answer a manager’s question without first merging separate spreadsheets.',
    context:['Who is available', 'for today’s shift?'],
    audience:'The demo covers IParcel Plus, IPXpress, Swift and Nagali. An HR administrator needs to move between companies while keeping each roster and leave decision easy to identify.',
    challenges:[
      {number:'01',title:'Different copies of the roster',text:'When a department changes, someone must update every copy. A manager can end up planning a shift from an outdated list.'},
      {number:'02',title:'Leave buried in messages',text:'An absence can look unexplained until an administrator finds the approval. Pending requests also need a clear decision from HR.'},
      {number:'03',title:'Reports rebuilt by hand',text:'Combining attendance files and checking totals for every company can delay a staffing review and introduce copying errors.'},
    ],
    approach:['Enter the record once.', 'Filter by company.'],
    journey:'See how an HR administrator can move from a staff lookup to a leave decision and a report for a manager.',
    outcome:'How much time does reporting take?',
    decisions:[
      {number:'01',title:'A single employee directory',text:'A multi-company dashboard and filterable employee directory give HR one entry point for operational oversight and record updates.'},
      {number:'02',title:'Purpose-built management screens',text:'HR records time entries, checks pending leave and approves or rejects each request with notes. A manager can distinguish an approved absence from a missing time entry.'},
      {number:'03',title:'Connected backend and reporting layer',text:'The React/TypeScript frontend communicates with a PHP backend and MySQL, supporting persistent records, review states and export-ready reports.'},
    ],
    process:[
      {number:'01',title:'Authenticate as HR administrator',text:'Enter a dedicated workspace designed for administrative work and protected access.'},
      {number:'02',title:'Manage employees and departments',text:'Add, update, search and filter people records with company-specific controls.'},
      {number:'03',title:'Process attendance and leave',text:'Record time entries, inspect daily rosters, and review pending requests with approval history.'},
      {number:'04',title:'Communicate and report',text:'Publish announcements and generate operational report views with download and print support.'},
    ],
    technology:[
      {title:'Frontend',tools:'React · TypeScript · Vite',purpose:'Responsive management screens, administrator workflows, dashboards and filtering.'},
      {title:'Backend',tools:'PHP · Axios',purpose:'Request handling and communication between the administrative interface and persistence layer.'},
      {title:'Database',tools:'MySQL',purpose:'Structured employee, department, attendance, leave and reporting data.'},
      {title:'Development tools',tools:'XAMPP · GitHub',purpose:'Local backend/database development and source-version management.'},
    ],
    evidence:[
      {eyebrow:'01 / Administration entry',title:'A clear view of the workforce',explanation:'An administrator-focused login and dashboard make the multi-company operating context visible immediately.',shots:[0,1]},
      {eyebrow:'02 / People management',title:'Records that are easy to search and maintain',explanation:'The employee directory and department screens organize the workforce while preserving company-specific filters and editing actions.',shots:[2,5]},
      {eyebrow:'03 / Daily HR operations',title:'Attendance and leave, handled in one system',explanation:'Time entry controls, roster summaries, and request review support routine HR decisions with traceable states.',shots:[3,4]},
      {eyebrow:'04 / Reporting & oversight',title:'Communicate, measure and administer',explanation:'Announcement management, report previews and administrator settings complete the operations suite.',shots:[6,7,8]},
    ],
    result:'Illustrative example — if each of four weekly company reports takes 15 fewer minutes to prepare, HR gains an hour a week. I can tailor filters and exports to your reporting cycle and compare preparation time and corrections with your current process.',
    boundary:'The screens show administrative tools. HR enters attendance and decides leave requests. Payroll processing is outside this case study.',
  },
}

function DevelopmentEvidenceChapter({ chapter, screenshots, index }: { chapter: EvidenceChapter; screenshots: Project['screenshots']; index: number }) {
  const selectedShots = chapter.shots.map(id => screenshots[id]).filter(shot => Boolean(shot?.image))
  if (!selectedShots.length) return null
  return <article className="dev-showcase-chapter">
    <header className="dev-showcase-chapter-heading">
      <span className="dev-kicker">{chapter.eyebrow}</span>
      <span className="dev-showcase-counter">CHAPTER {String(index + 1).padStart(2, '0')} / {String(selectedShots.length).padStart(2, '0')} SCREENS</span>
    </header>
    <h3 className="dev-showcase-editorial-title">{chapter.title}</h3>
    <p className="dev-showcase-editorial-lead">{chapter.explanation}</p>
    <LeadSenseScrollShowcase
      title={`${chapter.eyebrow} / Project screens`}
      steps={selectedShots.map(shot=>({title:shot.title,description:shot.description,eyebrow:chapter.eyebrow}))}
      renderContent={(_step, shotIndex) => {
        const shot = selectedShots[shotIndex]
        return <ShowcaseProof image={shot.image ?? ''} title={shot.title} description={shot.description}
          eyebrow={`REAL SCREEN / ${String(shotIndex+1).padStart(2,'0')} of ${selectedShots.length}`} />
      }}
    />
  </article>
}

export const isDetailedDevelopmentProject = (slug?: string) => Boolean(slug && details[slug])

export default function DevelopmentShowcase({ project }: { project: Project }) {
  const story = details[project.slug]
  if (!story) return null
  return <main className={`dev-case dev-case--${project.slug.split('-')[0]}`}>
    <section className="dev-case-shell dev-hero">
      <a className="dev-back" href="/#development-projects">← Back to development projects</a>
      <div className="dev-hero-grid">
        <div className="dev-hero-copy">
          <span className="dev-kicker">{story.eyebrow}</span>
          <p className="dev-project-name">{project.title}</p>
          <h1>{story.title} <em>{story.emphasis}</em></h1>
          <p className="dev-lead">{story.subtitle}</p>
          <div className="dev-tag-row">{project.stack.slice(0,5).map(item=><span key={item}>{item}</span>)}</div>
          <div className="dev-action-row">{project.liveUrl&&<a className="dev-btn dev-btn--primary" href={project.liveUrl} target="_blank" rel="noopener noreferrer">Open live project ↗</a>}{project.githubUrl&&<a className="dev-btn dev-btn--ghost" href={project.githubUrl} target="_blank" rel="noopener noreferrer">View source code ↗</a>}<a className="dev-btn dev-btn--ghost" href="#dev-evidence">Explore project evidence ↓</a></div>
          <p className="dev-verified"><span>●</span> {story.boundary}</p>
        </div>
        <div className="dev-hero-visual"><div className="dev-window-chrome"><span>● ● ●</span><span>PROJECT / REAL APPLICATION SCREEN</span><span>SHOWCASE</span></div><img src={project.screenshots[0]?.image ?? project.coverImage} alt={`${project.title} interface screenshot`} /><div className="dev-hero-visual-foot"><span>{project.type}</span><span>Evidence from the project</span></div></div>
      </div>
    </section>

    <section className="dev-case-band"><div className="dev-case-shell dev-band-grid"><div><strong>{project.stack.length.toString().padStart(2,'0')}</strong><span>Key technologies</span></div><div><strong>{story.process.length.toString().padStart(2,'0')}</strong><span>Core process steps</span></div><div><strong>{project.screenshots.length.toString().padStart(2,'0')}</strong><span>Documented app screens</span></div><div><strong>{project.status.includes('Live')?'LIVE':'BUILT'}</strong><span>{project.status.includes('Live')?'Publicly deployed':'Working implementation'}</span></div></div></section>

    <section className="dev-section dev-case-shell"><div className="dev-section-heading"><span className="dev-kicker">01 / Project context</span><h2>{story.context[0]} <em>{story.context[1]}</em></h2><p>{story.audience}</p></div><div className="dev-problem-grid">{story.challenges.map(item=><article key={item.number}><span>{item.number}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div><div className="dev-solution-statement"><span>HOW THE WORK CHANGES</span><h3>{project.solution}</h3></div></section>

    <section className="dev-section dev-section--surface"><div className="dev-case-shell"><div className="dev-section-heading"><span className="dev-kicker">02 / Product decisions</span><h2>{story.approach[0]} <em>{story.approach[1]}</em></h2></div><div className="dev-decision-grid">{story.decisions.map(item=><article key={item.number}><span>{item.number} / DECISION</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div></div></section>

    <section className="dev-section dev-case-shell"><div className="dev-section-heading"><span className="dev-kicker">03 / How the system works</span><h2>Follow the <em>workflow.</em></h2><p>{story.journey}</p></div><ScrollProcessTimeline title={`${project.title} / Product journey`} steps={story.process.map(item=>({title:item.title,detail:item.text,eyebrow:`STEP ${item.number}`}))}/></section>

    <section className="dev-section dev-section--surface"><div className="dev-case-shell"><div className="dev-section-heading"><span className="dev-kicker">04 / Engineering stack</span><h2>How I built <em>{project.title.split(' — ')[0]}.</em></h2></div><div className="dev-tech-grid">{story.technology.map(item=><article key={item.title}><span>{item.title}</span><h3>{item.tools}</h3><p>{item.purpose}</p></article>)}</div></div></section>

    <section className="dev-section dev-case-shell" id="dev-evidence">
      <div className="dev-section-heading"><span className="dev-kicker">05 / Product in action</span><h2>Inside <em>{project.title.split(' — ')[0]}.</em></h2><p>Explore each part of the product through larger, interactive project evidence. Choose a screen to read what it does, then open the original image for full-resolution inspection.</p></div>
      <div className="dev-showcase-chapters">{story.evidence.map((chapter,index)=><DevelopmentEvidenceChapter chapter={chapter} screenshots={project.screenshots} index={index} key={chapter.title}/>)}</div>
    </section>

    <section className="dev-section dev-case-shell"><div className="dev-summary-panel"><div><span className="dev-kicker">06 / What to measure</span><h2>{story.outcome}</h2><p>{story.result}</p><p className="dev-scope-note">{story.boundary}</p></div><div className="dev-summary-actions">{project.liveUrl&&<a className="dev-btn dev-btn--primary" href={project.liveUrl} target="_blank" rel="noopener noreferrer">Explore the live project ↗</a>}<a className="dev-btn dev-btn--ghost" href="/#contact">Discuss a similar system ↗</a></div></div></section>
  </main>
}
