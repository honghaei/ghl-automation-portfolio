// Shared model: diagrams describe business behavior, not executable workflows.
export type NodeKind = 'start' | 'process' | 'decision' | 'success' | 'waiting' | 'exception'
export type FlowNode = {
  id: string; x: number; y: number; title: string; subtitle: string
  kind: NodeKind; detail: string; system: string; input: string; output: string
}
export type FlowEdge = {
  id: string; from: string; to: string; path: string
  label?: string; labelX?: number; labelY?: number
}
export type FlowStep = { node: string; detail?: string; edge?: string }
export type FlowScenario = {
  id: string; name: string; description: string; outcome: string
  request: string; steps: FlowStep[]
}
export type WorkflowModel = {
  kindLabels?: Partial<Record<NodeKind,string>>
  title: string; width: number; height: number; nodeWidth: number; nodeHeight: number
  nodes: FlowNode[]; edges: FlowEdge[]; scenarios: FlowScenario[]
  lanes?: { label: string; x: number; y: number; line: string }[]
}
const nodes: FlowNode[] = [
  {id:'receive',x:24,y:32,title:'Receive request',subtitle:'Support form',kind:'start',system:'Local form → n8n',detail:'A customer submits their request once. The bridge attaches a session-bound submission key and passes the structured request to intake.',input:'Name, email, subject, details, urgency',output:'Normalized intake candidate'},
  {id:'validate',x:220,y:32,title:'Validate & identify',subtitle:'Identity and input checks',kind:'decision',system:'n8n intake',detail:'Check required fields and email format, then compare the submission key and payload with existing tickets. Only a valid new request moves on to triage.',input:'Request and submission key',output:'Accepted, duplicate, invalid or conflict'},
  {id:'triage',x:416,y:32,title:'Classify & assign',subtitle:'Category · priority · SLA',kind:'process',system:'n8n business rules',detail:'Explainable keyword and urgency rules determine the category and priority, select the configured staff member and set response and resolution deadlines.',input:'Accepted support request',output:'Ticket category, priority, owner and SLA'},
  {id:'register',x:612,y:32,title:'Register ticket',subtitle:'Trello · Sheets · Gmail',kind:'process',system:'Trello + Google Sheets + Gmail',detail:'The controller advances durable registration steps, creates one staff card and one register row with the same ticket reference, and prepares the acknowledgment for policy-controlled delivery.',input:'Classified ticket and owner',output:'Linked card, row and acknowledgment event'},
  {id:'work',x:808,y:32,title:'Work & synchronize',subtitle:'Staff action · polling',kind:'process',system:'Trello → n8n → Google Sheets',detail:'Staff manage the ticket in Trello. Scheduled polling observes lifecycle changes, synchronizes the register and checks response and resolution deadlines.',input:'Card status, owner, deadlines',output:'Updated register and eligible status events'},
  {id:'resolve',x:1004,y:32,title:'Resolve & notify',subtitle:'Resolution · customer update',kind:'success',system:'Trello + Sheets + Gmail',detail:'A meaningful staff resolution is recorded on the original ticket. Its status and timestamps are synchronized, and the customer receives an eligible resolution notification. Closed is a separate terminal staff state.',input:'Resolved card and resolution summary',output:'Synchronized resolution and notification'},
  {id:'invalid',x:24,y:142,title:'Reject invalid',subtitle:'Required fields or email',kind:'exception',system:'n8n intake',detail:'An invalid request is rejected before ticket registration. The customer must correct the input; no new provider record is created.',input:'Invalid request fields',output:'HTTP 400 in the secure intake contract'},
  {id:'duplicate',x:220,y:142,title:'Reuse existing ticket',subtitle:'Same key + same content',kind:'success',system:'n8n identity ledger',detail:'An exact duplicate submission resolves to the original ticket identity rather than creating another card, row or notification.',input:'Matching submission key and payload',output:'Existing ticket reference (HTTP 200)'},
  {id:'conflict',x:416,y:142,title:'Reject conflict',subtitle:'Same key · changed content',kind:'exception',system:'n8n identity ledger',detail:'Changed content under an existing submission key is rejected. The original ticket and provider records remain unchanged.',input:'Reused key with a different payload',output:'Conflict (HTTP 409)'},
  {id:'reconcile',x:612,y:142,title:'Reconcile records',subtitle:'Read before another write',kind:'waiting',system:'Durable provider state',detail:'If a provider operation is interrupted, look up the exact ticket marker or row before deciding whether processing can continue. Confirmed existing records are adopted rather than recreated.',input:'Interrupted or uncertain provider intent',output:'Recovered identity or blocked operation'},
  {id:'waiting',x:808,y:142,title:'Waiting for customer',subtitle:'Staff requests information',kind:'waiting',system:'Trello + Google Sheets',detail:'Staff can place the ticket in Waiting for Customer while requesting more information. Polling reflects that state; staff return the ticket to In Progress when they can continue. SLA deadlines are retained.',input:'Staff moves ticket to waiting state',output:'Updated waiting status'},
  {id:'escalate',x:1004,y:142,title:'Escalate overdue',subtitle:'Response / resolution SLA',kind:'waiting',system:'SLA rules + Gmail policy',detail:'When a poll observes a missed response or resolution deadline, the escalation level and metadata are updated. Eligible staff notices are governed by the delivery policy; the ticket remains open for staff action.',input:'Open ticket past an SLA deadline',output:'Escalation state and eligible notice'},
  {id:'hold',x:612,y:252,title:'Pause for review',subtitle:'Unknown or conflicting result',kind:'exception',system:'Durable state + owner status',detail:'If an uncertain provider record cannot be safely identified, or a mail attempt is unknown, quarantine the operation for owner review instead of blindly retrying. Other permitted processing may continue.',input:'Unresolved identity or uncertain mutation',output:'Blocked operation and preserved evidence'},
]
const edges: FlowEdge[] = [
  {id:'receive-validate',from:'receive',to:'validate',path:'M192 64 H220'},
  {id:'validate-triage',from:'validate',to:'triage',path:'M388 64 H416'},
  {id:'triage-register',from:'triage',to:'register',path:'M584 64 H612'},
  {id:'register-work',from:'register',to:'work',path:'M780 64 H808'},
  {id:'work-resolve',from:'work',to:'resolve',path:'M976 64 H1004'},
  {id:'validate-invalid',from:'validate',to:'invalid',path:'M268 96 V116 H108 V142',label:'Invalid',labelX:108,labelY:128},
  {id:'validate-duplicate',from:'validate',to:'duplicate',path:'M304 96 V142',label:'Exact replay',labelX:304,labelY:128},
  {id:'validate-conflict',from:'validate',to:'conflict',path:'M340 96 V116 H500 V142',label:'Changed payload',labelX:500,labelY:128},
  {id:'register-reconcile',from:'register',to:'reconcile',path:'M696 96 V142',label:'Interrupted write',labelX:696,labelY:128},
  {id:'reconcile-register',from:'reconcile',to:'register',path:'M612 174 H598 V64 H612'},
  {id:'reconcile-hold',from:'reconcile',to:'hold',path:'M696 206 V252',label:'Uncertain identity',labelX:696,labelY:229},
  {id:'work-waiting',from:'work',to:'waiting',path:'M856 96 V142',label:'Needs info',labelX:856,labelY:128},
  {id:'waiting-work',from:'waiting',to:'work',path:'M976 174 H988 V85 H976'},
  {id:'work-escalate',from:'work',to:'escalate',path:'M928 96 V116 H1088 V142',label:'SLA missed',labelX:1088,labelY:128},
  {id:'escalate-work',from:'escalate',to:'work',path:'M1172 174 H1184 V105 H952 V96'},
]
const step=(node:string, detail?:string, edge?:string):FlowStep=>({node,detail,edge})
const start=[step('receive'),step('validate')]
const registered=[...start,step('triage'),step('register')]
const scenarios:FlowScenario[]=[
  {id:'normal',name:'Standard request',description:'A billing inquiry travels from the form to an assigned staff ticket, then to a resolution.',request:'Billing · Normal priority',outcome:'One ticket, linked records and customer updates.',steps:[...registered,step('work'),step('resolve')]},
  {id:'urgent',name:'Urgent request',description:'An integration issue is classified as Technical / High and receives shorter service targets.',request:'Technical · High priority',outcome:'High-priority ticket routed to staff with a 1-hour response and 8-hour resolution target.',steps:[...start,step('triage','The urgency rules classify this technical issue as High. Its first-response target is 1 hour and resolution target is 8 hours.'),step('register'),step('work','Staff see the High priority and assigned deadline on the card. Polling tracks the ticket against those targets.'),step('resolve')]},
  {id:'duplicate',name:'Duplicate submission',description:'The customer repeats the exact request under the same submission key.',request:'Existing ticket · Same key and content',outcome:'Original ticket returned; no additional card, row or email.',steps:[...start,step('duplicate')]},
  {id:'invalid',name:'Invalid request',description:'The request contains an invalid email address or missing required information.',request:'Incomplete / invalid input',outcome:'Rejected before registration.',steps:[...start,step('invalid')]},
  {id:'conflict',name:'Conflicting submission',description:'A previously used submission key arrives with changed request content.',request:'Existing key · Changed content',outcome:'Conflict rejected; original ticket preserved.',steps:[...start,step('conflict')]},
  {id:'waiting',name:'Waiting for customer',description:'Staff need additional information before they can resolve the request.',request:'Open ticket · More information needed',outcome:'Waiting status synchronized; staff resume and resolve the same ticket.',steps:[...registered,step('work'),step('waiting'),step('work','Staff return the original card to In Progress when information is available. The next poll synchronizes the resumed status.'),step('resolve')]},
  {id:'sla',name:'Overdue ticket',description:'An open ticket crosses a service deadline before the issue is resolved.',request:'Open ticket · SLA overdue',outcome:'Overdue condition recorded and eligible escalation generated; staff continue working.',steps:[...registered,step('work'),step('escalate'),step('work','The escalation does not resolve the issue. Staff remain responsible for the ticket and the original deadlines are preserved.'),step('resolve')]},
  {id:'recover',name:'Integration recovery',description:'A registration step is interrupted after a provider operation, but the existing record can be identified.',request:'Interrupted provider operation',outcome:'Existing provider identity recovered; no duplicate registration.',steps:[...registered,step('reconcile'),step('register','The exact existing provider record is identified and adopted. Registration resumes using its original reference.'),step('work'),step('resolve')]},
  {id:'hold',name:'Uncertain operation',description:'A provider mutation cannot be safely reconciled; the system refuses to guess.',request:'Interrupted write · Unknown outcome',outcome:'Operation paused for owner review; no blind create or resend.',steps:[...registered,step('reconcile'),step('hold')]},
]
export const supportFlowWorkflow:WorkflowModel={title:'SupportFlow',width:1200,height:328,nodeWidth:168,nodeHeight:64,nodes,edges,scenarios,lanes:[{label:'01 / CUSTOMER REQUEST',x:24,y:13,line:'M24 21H584'},{label:'02 / SERVICE OPERATIONS',x:612,y:13,line:'M612 21H1172'},{label:'INTAKE OUTCOMES',x:24,y:224,line:'M24 232H584'},{label:'LIFECYCLE BRANCHES',x:808,y:224,line:'M808 232H1172'}]}
