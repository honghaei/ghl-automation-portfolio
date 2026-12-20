import { ghlProjects } from './ghlProjects'
import { funnels } from './funnels'
import { projects } from './projects'

export const categories = [
  { id: 'crm', title: 'GHL Automation & CRM Systems', short: 'GoHighLevel & CRM', description: 'See which leads need a call and which tickets need a reply.', icon: 'crm', feature: 'flowdesk-support-ticketing-automation' },
  { id: 'funnels', title: 'Funnel Design & Conversion Systems', short: 'Funnels', description: 'Guide visitors from a service page to a consultation or application.', icon: 'funnel', feature: 'aura-skin-studio' },
  { id: 'automation', title: 'AI & Workflow Automation', short: 'AI & n8n', description: 'Let customers book by voice or chat and keep staff records in sync.', icon: 'automation', feature: 'dentalflow-ai' },
  { id: 'development', title: 'Web & App Development', short: 'Development', description: 'Give office and field teams one place to review work, from attendance to repairs.', icon: 'code', feature: 'leadsense-ai' },
] as const

export type CategoryId = typeof categories[number]['id']
export type WorkItem = {
  id: string
  title: string
  category: CategoryId
  description: string
  image?: string
  path: string
  tools: readonly string[]
  status: string
}
export const portfolioWork: WorkItem[] = [
  ...ghlProjects.filter(p => !['camera-rental-booking-automation', 'b2b-agency-sales-pipeline'].includes(p.slug)).map((p): WorkItem => ({ id: p.slug, title: p.title, category: 'crm', description: p.description, image: p.slug === 'flowdesk-support-ticketing-automation' ? '/projects/flowdesk/flowdesk-cover.webp' : p.image || p.heroImage, path: '/ghl-project/' + p.slug, tools: p.tools, status: p.status })),
  ...funnels.map((p): WorkItem => ({ id: p.slug, title: p.name, category: 'funnels', description: p.description, image: p.screenshots[0]?.src, path: p.caseStudyPath, tools: ['GoHighLevel', 'Funnel design'], status: 'Portfolio demonstration' })),
  { id: 'dentalflow-ai', title: 'DentalFlow AI', category: 'automation', description: 'Dental patients can check times, book and change visits online, leaving reception fewer routine calls to handle.', image: '/projects/dentalflow/portfolio-cover.webp', path: '/project/dentalflow-ai', tools: ['n8n', 'ElevenLabs', 'Python', 'React', 'Google APIs'], status: 'Recorded demo available' },
  { id: 'supportflow', title: 'SupportFlow', category: 'automation', description: 'Agency support teams can assign Trello tickets and keep Sheets and Gmail in step without copying every status change.', image: '/projects/supportflow/thumbnail-supportflow.webp', path: '/project/supportflow', tools: ['n8n', 'Node.js', 'Trello', 'Google Sheets', 'Gmail'], status: 'Customer support automation' },
  { id: 'leadsense-ai', title: 'LeadSense AI', category: 'development', description: 'Online retailers can explore historical shopping sessions and judge whether purchase intent is worth testing on their own data.', image: '/projects/leadsense/overview.webp', path: '/project/leadsense-ai', tools: ['Next.js', 'TypeScript', 'Python', 'FastAPI', 'React', 'scikit-learn'], status: 'Project showcase' },
  ...projects.map((p): WorkItem => ({ id: p.slug, title: p.title, category: 'development', description: p.summary, image: p.coverImage, path: '/project/' + p.slug, tools: p.stack, status: p.status })),
]
export const featuredWork = categories.map(category => portfolioWork.find(item => item.id === category.feature)!).filter(Boolean)
