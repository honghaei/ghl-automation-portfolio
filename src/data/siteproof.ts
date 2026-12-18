import type { WorkflowModel, FlowNode } from './supportFlowWorkflow'
export const asset = (s: string) => '/projects/siteproof/' + s
export const management = [
  ['01-angular-dashboard', 'Dashboard'],
  ['02-project-explorer', 'Project explorer'],
  ['03-interactive-floor-plan', 'Floor plans'],
  ['04-defect-details', 'Defect record'],
  ['05-contractor-assignment', 'Assignment'],
  ['06-verification-center', 'Verification center'],
  ['07-before-and-after-evidence', 'Evidence review'],
  ['08-turnover-readiness', 'Turnover readiness'],
  ['09-activity-history', 'Activity history'],
  ['10-administration', 'Administration'],
]
export const field = [
  ['11-field-dashboard', 'Field dashboard'],
  ['12-mobile-defect-reporting', 'Report & photo upload'],
  ['13-mobile-floor-plan', 'Location selection'],
  ['14-contractor-task-details', 'Assigned repairs'],
  ['15-repair-submission', 'Progress & submission'],
]
export const stages = [
  [
    'Report the defect',
    'Inspector / Vue',
    'Record a title, notes, severity, category and blocking flag. FastAPI validates the finding and issues a reference.',
    'Finding and turnover impact',
    'A persistent, shared report.',
    'POST /defects',
    '12-mobile-defect-reporting',
  ],
  [
    'Identify the location',
    'Inspector / Vue',
    'Choose a room and marker. SVG inverse transforms normalize the point; the API checks room ownership and bounds. Location is part of the report, not a separate status.',
    'Unit, room and normalized x/y',
    'A precise location across screen sizes.',
    'Shared geometry + room validation',
    '13-mobile-floor-plan',
  ],
  [
    'Attach photographic evidence',
    'Inspector / Vue',
    'Preview and upload the image. The API validates, orients, resizes and stores a protected JPEG.',
    'Image and inspection caption',
    'Original conditions preserved for comparison.',
    'POST /defects/{id}/evidence',
    '12-mobile-defect-reporting',
  ],
  [
    'Review the report',
    'Manager / Angular',
    'Find the issue in the dashboard, register or plan. Polling and refresh read the same stored finding reported in Vue.',
    'Reference, findings and evidence',
    'A prioritized repair with context.',
    'GET /defects + dashboard',
    '04-defect-details',
  ],
  [
    'Assign a contractor',
    'Manager / Angular',
    'Select an active contractor and valid deadline. Server permissions and assignment history preserve accountability.',
    'Contractor and repair deadline',
    'Status Assigned; work has an owner.',
    'POST /defects/{id}/assign',
    '05-contractor-assignment',
  ],
  [
    'Start the repair',
    'Contractor / Vue',
    'Open an assigned task, start work and record progress. The API checks ownership and the allowed transition.',
    'Assigned task and progress notes',
    'Visible work in progress.',
    'POST /start + /progress',
    '14-contractor-task-details',
  ],
  [
    'Submit completion evidence',
    'Contractor / Vue',
    'Upload new repair photos and completion notes. The API requires fresh evidence for every attempt.',
    'Fresh images and repair notes',
    'Awaiting verification with a linked attempt.',
    'POST /evidence + /submit',
    '15-repair-submission',
  ],
  [
    'Review the repair',
    'Engineer / Angular',
    'Compare original and completion evidence with the repair notes. Verification is reserved for engineers or administrators.',
    'Submitted attempt and evidence',
    'An independent quality review.',
    'GET /defects/{id}',
    '07-before-and-after-evidence',
  ],
  [
    'Approve or request rework',
    'Engineer / Angular',
    'Approve satisfactory work or supply a reason to reject it. Empty rejection reasons are refused.',
    'Decision and review reason',
    'A recorded decision rather than an informal closure.',
    'POST /defects/{id}/verify',
    '06-verification-center',
  ],
  [
    'Complete rework',
    'Contractor / Vue',
    'Read the rejection reason, restart work, upload fresh evidence and resubmit. Older attempts remain intact.',
    'New photo, notes and repair attempt',
    'Another reviewable attempt with preserved history.',
    'POST /start, /evidence, /submit',
    '15-repair-submission',
  ],
  [
    'Verify completed work',
    'Engineer / Angular',
    'Approve the fresh evidence. The transaction preserves the repair attempt, engineer decision and audit entry.',
    'Engineer approval and notes',
    'Verified status visible in both portals.',
    'POST /defects/{id}/verify',
    '07-before-and-after-evidence',
  ],
  [
    'Recalculate readiness',
    'Shared backend',
    'Derive readiness on read from the required inspection and live unresolved blockers. Non-blocking observations remain visible.',
    'Inspection status and defect records',
    'An honest, current handover signal.',
    'services.readiness + GET /units',
    '08-turnover-readiness',
  ],
]
const nodes: FlowNode[] = stages.map((s, i) => ({
  id: String(i + 1),
  x: 24 + (i % 6) * 202,
  y: 30 + Math.floor(i / 6) * 155,
  title: s[0],
  subtitle: s[1],
  kind:
    i === 0
      ? 'start'
      : i === 8
        ? 'decision'
        : i === 9
          ? 'waiting'
          : i === 11
            ? 'success'
            : 'process',
  detail: s[2],
  system: s[1] + ' / ' + s[5],
  input: s[3],
  output: s[4],
}))
const edges = [
  ...Array.from({ length: 11 }, (_, i) => [i + 1, i + 2]),
  [9, 11],
  [10, 6],
].map(([a, b]) => {
  const x = nodes[a - 1],
    y = nodes[b - 1]
  return {
    id: `${a}-${b}`,
    from: String(a),
    to: String(b),
    path:
      a === 6
        ? `M${x.x + 178} ${x.y + 38} H1235 V155 H12 V${y.y + 38} H${y.x}`
        : `M${x.x + 178} ${x.y + 38} L${y.x} ${y.y + 38}`,
  }
})
export const workflow: WorkflowModel = {
  title: 'SiteProof',
  kindLabels: {
    start: 'Finding',
    process: 'User / system action',
    decision: 'Engineer decision',
    waiting: 'Rework',
    success: 'Handover signal',
  },
  width: 1250,
  height: 300,
  nodeWidth: 178,
  nodeHeight: 76,
  nodes,
  edges,
  scenarios: [
    {
      id: 'rework',
      name: 'Repair with rework',
      description:
        'Follow a kitchen leak through a rejected repair and verified second attempt.',
      request: 'Unit 1004 / Kitchen / High / Blocking',
      outcome:
        'Verified repair, preserved history and readiness derived from completed inspection.',
      steps: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 6, 7, 8, 9, 11, 12].map((n) => ({
        node: String(n),
      })),
    },
    {
      id: 'approval',
      name: 'Approved first time',
      description:
        'An acceptable first repair moves straight from review to verification.',
      request: 'Fresh completion evidence / Engineer review',
      outcome:
        'Repair verified; the required inspection must still be complete.',
      steps: [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12].map((n) => ({
        node: String(n),
      })),
    },
  ],
}
export const stageMedia = Object.fromEntries(
  stages.map((s, i) => [
    String(i + 1),
    {
      src: asset(s[6] + '.webp'),
      alt: 'Actual SiteProof application: ' + s[0],
    },
  ]),
)
export const defects = [
  {
    id: 'DEMO-01',
    title: 'Cold-water coupling leak',
    room: 'Kitchen',
    x: 0.72,
    y: 0.18,
    severity: 'high',
    status: 'rework_required',
    description:
      'Illustrative finding: moisture remains beneath the coupling after pressure testing.',
    history: [
      'Inspector reports a blocking leak.',
      'Manager assigns Rafael Plumbing and a deadline.',
      'Contractor submits repair evidence.',
      'Engineer requests a repeat pressure test and fresh evidence.',
    ],
  },
  {
    id: 'DEMO-02',
    title: 'Loose power outlet',
    room: 'Living & Dining',
    x: 0.3,
    y: 0.27,
    severity: 'critical',
    status: 'assigned',
    description:
      'Fictional finding: an outlet plate moves under light pressure; isolate and inspect before handover.',
    history: [
      'Inspector records the condition.',
      'Manager assigns the electrical contractor.',
    ],
  },
  {
    id: 'DEMO-03',
    title: 'Bathroom sealant gap',
    room: 'Bathroom',
    x: 0.77,
    y: 0.43,
    severity: 'medium',
    status: 'in_progress',
    description: 'Fictional finishing finding at the shower junction.',
    history: [
      'Inspector locates the gap.',
      'Contractor begins replacing the sealant.',
    ],
  },
  {
    id: 'DEMO-04',
    title: 'Bedroom trim scuff',
    room: 'Bedroom 1',
    x: 0.3,
    y: 0.76,
    severity: 'low',
    status: 'verified',
    description:
      'Fictional non-blocking observation accepted after paint touch-up.',
    history: [
      'Minor observation reported.',
      'Fresh completion evidence submitted.',
      'Engineer verifies the finish.',
    ],
  },
]
