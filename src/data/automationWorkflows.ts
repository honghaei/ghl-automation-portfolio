// Business-process simulations based on the existing project case studies.
import type { WorkflowModel } from './supportFlowWorkflow'

export const dentalFlowWorkflow: WorkflowModel = {
  "title": "DentalFlow AI",
  "width": 1350,
  "height": 362,
  "nodeWidth": 182,
  "nodeHeight": 78,
  "nodes": [
    {
      "id": "start",
      "x": 24,
      "y": 20,
      "title": "Start conversation",
      "subtitle": "Voice · text · website",
      "kind": "start",
      "system": "Customer website",
      "detail": "A customer asks Cassidy a question after consent, or starts the regular booking form. The AI can answer service questions without requiring a booking.",
      "input": "Question or appointment request",
      "output": "Customer intent"
    },
    {
      "id": "intent",
      "x": 248,
      "y": 20,
      "title": "Identify request",
      "subtitle": "Service or appointment",
      "kind": "decision",
      "system": "Cassidy + website",
      "detail": "Service inquiries are answered from clinic knowledge. Appointment actions use the backend and the appropriate customer authorization.",
      "input": "Customer intent",
      "output": "Information or appointment action"
    },
    {
      "id": "availability",
      "x": 472,
      "y": 20,
      "title": "Check availability",
      "subtitle": "Service · dentist · time",
      "kind": "decision",
      "system": "Python API + Calendar",
      "detail": "Check the actual calendar for booking or rescheduling. A slot is not guaranteed until the confirmed change is committed.",
      "input": "Service, dentist, requested time",
      "output": "Available times or alternatives"
    },
    {
      "id": "review",
      "x": 696,
      "y": 20,
      "title": "Review & confirm",
      "subtitle": "Customer approval required",
      "kind": "decision",
      "system": "Website review card",
      "detail": "The website presents the details for explicit approval. Cassidy cannot directly commit a booking. Cancellation and rescheduling require authorized access to the existing appointment.",
      "input": "Proposed appointment change",
      "output": "Explicit confirmation or no change"
    },
    {
      "id": "commit",
      "x": 920,
      "y": 20,
      "title": "Commit & verify",
      "subtitle": "Calendar + Sheets",
      "kind": "process",
      "system": "Python + n8n worker",
      "detail": "Persist the confirmed intent, coordinate the provider changes and verify the updated records. Stop safely if the outcome is uncertain.",
      "input": "Approved change",
      "output": "Verified appointment change"
    },
    {
      "id": "notify",
      "x": 1144,
      "y": 20,
      "title": "Notify customer",
      "subtitle": "Matching lifecycle email",
      "kind": "success",
      "system": "Gmail + website",
      "detail": "Queue the appropriate confirmation, rescheduling or cancellation email after the verified change. The private management page reflects the current appointment.",
      "input": "Verified appointment event",
      "output": "Receipt and customer notification"
    },
    {
      "id": "answer",
      "x": 248,
      "y": 142,
      "title": "Answer inquiry",
      "subtitle": "Clinic knowledge",
      "kind": "success",
      "system": "Cassidy",
      "detail": "Answer questions about services, durations, clinic hours or policies using the configured knowledge. No appointment mutation is needed.",
      "input": "Service question",
      "output": "Helpful answer"
    },
    {
      "id": "alternative",
      "x": 472,
      "y": 142,
      "title": "Offer another time",
      "subtitle": "Requested slot unavailable",
      "kind": "waiting",
      "system": "Calendar + website",
      "detail": "If the requested time is unavailable, present alternatives or allow another selection. Check availability again before preparing a review.",
      "input": "Unavailable requested time",
      "output": "Alternative choice"
    },
    {
      "id": "manage",
      "x": 24,
      "y": 142,
      "title": "Manage appointment",
      "subtitle": "Private management link",
      "kind": "start",
      "system": "Website + Python API",
      "detail": "An existing appointment can be rescheduled or cancelled using its authorized private management capability. No account is required.",
      "input": "Authorized appointment",
      "output": "Manageable booking"
    },
    {
      "id": "cancel",
      "x": 696,
      "y": 142,
      "title": "Prepare cancellation",
      "subtitle": "Existing appointment",
      "kind": "process",
      "system": "Python API",
      "detail": "Prepare cancellation against the existing appointment and require explicit confirmation; no new appointment is created.",
      "input": "Authorized cancellation request",
      "output": "Cancellation review"
    },
    {
      "id": "decline",
      "x": 696,
      "y": 264,
      "title": "No change",
      "subtitle": "Confirmation not given",
      "kind": "exception",
      "system": "Website",
      "detail": "If the customer does not confirm, no provider mutation or lifecycle email is authorized.",
      "input": "Unconfirmed review",
      "output": "Existing records unchanged"
    },
    {
      "id": "uncertain",
      "x": 920,
      "y": 142,
      "title": "Pause & reconcile",
      "subtitle": "Uncertain provider result",
      "kind": "waiting",
      "system": "Durable worker",
      "detail": "Preserve intent and receipts, reconcile before another mutation and never blindly repeat an uncertain email.",
      "input": "Unknown provider outcome",
      "output": "Recover or owner intervention"
    }
  ],
  "edges": [
    {
      "id": "start-intent",
      "to": "intent",
      "path": "M206 59.0 H248",
      "from": "start"
    },
    {
      "id": "intent-availability",
      "to": "availability",
      "path": "M430 59.0 H472",
      "from": "intent"
    },
    {
      "id": "availability-review",
      "to": "review",
      "path": "M654 59.0 H696",
      "from": "availability"
    },
    {
      "id": "review-commit",
      "to": "commit",
      "path": "M878 59.0 H920",
      "from": "review"
    },
    {
      "id": "commit-notify",
      "to": "notify",
      "path": "M1102 59.0 H1144",
      "from": "commit"
    },
    {
      "id": "intent-answer",
      "to": "answer",
      "path": "M339.0 98 V118 H339.0 V142",
      "from": "intent",
      "label": "Information",
      "labelX": 339,
      "labelY": 109
    },
    {
      "id": "availability-alternative",
      "to": "alternative",
      "path": "M587 98 V142",
      "from": "availability",
      "label": "Unavailable",
      "labelX": 601,
      "labelY": 120
    },
    {
      "id": "alternative-availability",
      "to": "availability",
      "path": "M539 142 V98",
      "from": "alternative"
    },
    {
      "id": "manage-availability",
      "to": "availability",
      "path": "M206 181 H228 V124 H563 V98",
      "from": "manage",
      "label": "Reschedule",
      "labelX": 450,
      "labelY": 124
    },
    {
      "id": "manage-cancel",
      "to": "cancel",
      "path": "M115 220 V239 H787 V220",
      "from": "manage",
      "label": "Cancel",
      "labelX": 451,
      "labelY": 234
    },
    {
      "id": "cancel-review",
      "to": "review",
      "path": "M787.0 142 V127 H787.0 V98",
      "from": "cancel"
    },
    {
      "id": "review-decline",
      "to": "decline",
      "path": "M878 59 H893 V263 H787 V264",
      "from": "review",
      "label": "Not confirmed",
      "labelX": 836,
      "labelY": 251
    },
    {
      "id": "commit-uncertain",
      "to": "uncertain",
      "path": "M1011.0 98 V118 H1011.0 V142",
      "from": "commit",
      "label": "Uncertain",
      "labelX": 1011,
      "labelY": 118
    }
  ],
  "scenarios": [
    {
      "id": "book",
      "name": "Book an appointment",
      "request": "New appointment",
      "description": "Follow the customer from an inquiry to a confirmed appointment.",
      "outcome": "A calendar event, register entry and confirmation email.",
      "steps": [
        {
          "node": "start"
        },
        {
          "node": "intent",
          "edge": "start-intent"
        },
        {
          "node": "availability",
          "edge": "intent-availability"
        },
        {
          "node": "review",
          "edge": "availability-review"
        },
        {
          "node": "commit",
          "edge": "review-commit"
        },
        {
          "node": "notify",
          "edge": "commit-notify"
        }
      ]
    },
    {
      "id": "inquiry",
      "name": "Ask about services",
      "request": "Information only",
      "description": "Cassidy answers a service question without creating an appointment.",
      "outcome": "An answer without an appointment change.",
      "steps": [
        {
          "node": "start"
        },
        {
          "node": "intent",
          "edge": "start-intent"
        },
        {
          "node": "answer",
          "edge": "intent-answer"
        }
      ]
    },
    {
      "id": "unavailable",
      "name": "Unavailable time",
      "request": "Alternative slot",
      "description": "Check another available time before confirmation.",
      "outcome": "A reviewed alternative, then a verified booking.",
      "steps": [
        {
          "node": "start"
        },
        {
          "node": "intent",
          "edge": "start-intent"
        },
        {
          "node": "availability",
          "edge": "intent-availability"
        },
        {
          "node": "alternative",
          "edge": "availability-alternative"
        },
        {
          "node": "availability",
          "edge": "alternative-availability"
        },
        {
          "node": "review",
          "edge": "availability-review"
        },
        {
          "node": "commit",
          "edge": "review-commit"
        },
        {
          "node": "notify",
          "edge": "commit-notify"
        }
      ]
    },
    {
      "id": "reschedule",
      "name": "Reschedule appointment",
      "request": "Existing booking",
      "description": "Use private appointment access, select a new available time and approve the change.",
      "outcome": "Same appointment updated, with a matching reschedule notice.",
      "steps": [
        {
          "node": "manage"
        },
        {
          "node": "availability",
          "edge": "manage-availability"
        },
        {
          "node": "review",
          "edge": "availability-review"
        },
        {
          "node": "commit",
          "edge": "review-commit"
        },
        {
          "node": "notify",
          "edge": "commit-notify"
        }
      ]
    },
    {
      "id": "cancel",
      "name": "Cancel appointment",
      "request": "Existing booking",
      "description": "Prepare and confirm a cancellation against the existing appointment.",
      "outcome": "Appointment cancellation and matching notification.",
      "steps": [
        {
          "node": "manage"
        },
        {
          "node": "cancel",
          "edge": "manage-cancel"
        },
        {
          "node": "review",
          "edge": "cancel-review"
        },
        {
          "node": "commit",
          "edge": "review-commit"
        },
        {
          "node": "notify",
          "edge": "commit-notify"
        }
      ]
    },
    {
      "id": "decline",
      "name": "Leave review unconfirmed",
      "request": "Customer control",
      "description": "The customer stops before explicit confirmation.",
      "outcome": "No appointment mutation or email.",
      "steps": [
        {
          "node": "start"
        },
        {
          "node": "intent",
          "edge": "start-intent"
        },
        {
          "node": "availability",
          "edge": "intent-availability"
        },
        {
          "node": "review",
          "edge": "availability-review"
        },
        {
          "node": "decline",
          "edge": "review-decline"
        }
      ]
    },
    {
      "id": "recover",
      "name": "Uncertain provider result",
      "request": "Recovery design",
      "description": "A confirmed change encounters an uncertain provider result.",
      "outcome": "Preserved intent; reconciliation or owner intervention.",
      "steps": [
        {
          "node": "start"
        },
        {
          "node": "intent",
          "edge": "start-intent"
        },
        {
          "node": "availability",
          "edge": "intent-availability"
        },
        {
          "node": "review",
          "edge": "availability-review"
        },
        {
          "node": "commit",
          "edge": "review-commit"
        },
        {
          "node": "uncertain",
          "edge": "commit-uncertain"
        }
      ]
    }
  ]
}

export const flowDeskWorkflow: WorkflowModel = {
  "title": "FlowDesk",
  "width": 1350,
  "height": 362,
  "nodeWidth": 182,
  "nodeHeight": 78,
  "nodes": [
    {
      "id": "intake",
      "x": 24,
      "y": 20,
      "title": "Submit request",
      "subtitle": "Branded support form",
      "kind": "start",
      "system": "GoHighLevel form",
      "detail": "Collect contact details, category, support type, problem description and optional evidence.",
      "input": "Support inquiry",
      "output": "Structured request"
    },
    {
      "id": "guard",
      "x": 248,
      "y": 20,
      "title": "Check active ticket",
      "subtitle": "Intake routing guard",
      "kind": "decision",
      "system": "GHL Workflow 01",
      "detail": "Check approved intake conditions and whether an eligible active ticket already exists. Do not create an unnecessary duplicate.",
      "input": "Contact and request",
      "output": "New ticket or follow-up"
    },
    {
      "id": "create",
      "x": 472,
      "y": 20,
      "title": "Create ticket",
      "subtitle": "Native opportunity ID",
      "kind": "process",
      "system": "GHL Workflows 01–02",
      "detail": "Create a New/Open opportunity when appropriate, use its native ID as ticket reference and apply category tags.",
      "input": "Eligible new inquiry",
      "output": "Structured CRM ticket"
    },
    {
      "id": "route",
      "x": 696,
      "y": 20,
      "title": "Route by stage",
      "subtitle": "Priority and category",
      "kind": "decision",
      "system": "GHL Workflows 02–03",
      "detail": "Check category, urgency, stage and reference. Urgent/Open handling notifies the support owner.",
      "input": "Ticket details",
      "output": "Normal or urgent work queue"
    },
    {
      "id": "work",
      "x": 920,
      "y": 20,
      "title": "Work on ticket",
      "subtitle": "In Progress / Open",
      "kind": "process",
      "system": "GHL Workflow 04",
      "detail": "Staff work in the support pipeline. Guarded progress logic keeps unrelated tickets out of the wrong sequence.",
      "input": "Staff stage change",
      "output": "Progress and internal notification"
    },
    {
      "id": "resolve",
      "x": 1144,
      "y": 20,
      "title": "Resolve ticket",
      "subtitle": "Meaningful resolution",
      "kind": "success",
      "system": "GHL Workflow 06",
      "detail": "Successful Resolved/Won handling requires a meaningful resolution; no-response closure is distinct.",
      "input": "Resolution and ticket state",
      "output": "Resolved/Won record"
    },
    {
      "id": "existing",
      "x": 248,
      "y": 142,
      "title": "Record follow-up",
      "subtitle": "Eligible active ticket",
      "kind": "success",
      "system": "GHL Workflow 01",
      "detail": "Record additional information for the eligible existing opportunity rather than opening another ticket.",
      "input": "Matching active ticket",
      "output": "Existing-ticket follow-up"
    },
    {
      "id": "urgent",
      "x": 696,
      "y": 142,
      "title": "Notify owner",
      "subtitle": "Urgent / Open",
      "kind": "process",
      "system": "GHL Workflow 03",
      "detail": "Guard the urgent path with stage and ticket-reference conditions, then notify the owner for priority handling.",
      "input": "Urgent ticket",
      "output": "Internal priority notification"
    },
    {
      "id": "await",
      "x": 920,
      "y": 142,
      "title": "Await customer reply",
      "subtitle": "Additional information",
      "kind": "waiting",
      "system": "GHL Workflow 05",
      "detail": "Request missing details using the branded email. The design separates customer reply from a three-day timeout. Unattended reminder/closure actions are gated.",
      "input": "Incomplete issue details",
      "output": "Reply or timeout"
    },
    {
      "id": "reply",
      "x": 472,
      "y": 264,
      "title": "Review matched reply",
      "subtitle": "Exact ticket attribution",
      "kind": "decision",
      "system": "GHL Workflow 07",
      "detail": "A workflow-specific reply is detected and routed to internal review. Automatic exact-ticket/cycle attribution remains integration-gated.",
      "input": "Customer email reply",
      "output": "Internal ticket review"
    },
    {
      "id": "timeout",
      "x": 920,
      "y": 264,
      "title": "Review no response",
      "subtitle": "3-day / 5-day policy",
      "kind": "waiting",
      "system": "GHL Workflow 05",
      "detail": "The design checks a three-day timeout and preserves a five-day closure-review policy. It does not claim automatic live reminders or closure.",
      "input": "No reply",
      "output": "Review checkpoint"
    },
    {
      "id": "abandoned",
      "x": 1144,
      "y": 264,
      "title": "No-response closure",
      "subtitle": "Resolved / Abandoned",
      "kind": "exception",
      "system": "GHL Workflow 06",
      "detail": "Configured no-response closure differs from successful resolution and requires the applicable review.",
      "input": "Reviewed no-response case",
      "output": "Abandoned state"
    },
    {
      "id": "reopen",
      "x": 1144,
      "y": 142,
      "title": "Review reopen request",
      "subtitle": "Seven-day checkpoint",
      "kind": "waiting",
      "system": "GHL Workflow 08",
      "detail": "The seven-day reopen design marks a review checkpoint. Exact-ticket automatic reopening remains approval-gated.",
      "input": "Reply after closure",
      "output": "Owner review"
    }
  ],
  "edges": [
    {
      "id": "intake-guard",
      "to": "guard",
      "path": "M206 59.0 H248",
      "from": "intake"
    },
    {
      "id": "guard-create",
      "to": "create",
      "path": "M430 59.0 H472",
      "from": "guard"
    },
    {
      "id": "create-route",
      "to": "route",
      "path": "M654 59.0 H696",
      "from": "create"
    },
    {
      "id": "route-work",
      "to": "work",
      "path": "M878 59.0 H920",
      "from": "route"
    },
    {
      "id": "work-resolve",
      "to": "resolve",
      "path": "M1102 59.0 H1144",
      "from": "work"
    },
    {
      "id": "guard-existing",
      "to": "existing",
      "path": "M339.0 98 V118 H339.0 V142",
      "from": "guard",
      "label": "Active ticket",
      "labelX": 339,
      "labelY": 118
    },
    {
      "id": "route-urgent",
      "to": "urgent",
      "path": "M787.0 98 V118 H787.0 V142",
      "from": "route",
      "label": "Urgent",
      "labelX": 787,
      "labelY": 118
    },
    {
      "id": "urgent-work",
      "to": "work",
      "path": "M787.0 142 V127 H1011.0 V98",
      "from": "urgent"
    },
    {
      "id": "work-await",
      "to": "await",
      "path": "M1011.0 98 V118 H1011.0 V142",
      "from": "work",
      "label": "Needs info",
      "labelX": 1011,
      "labelY": 118
    },
    {
      "id": "await-reply",
      "to": "reply",
      "path": "M1011.0 220 V240 H563.0 V264",
      "from": "await",
      "label": "Reply",
      "labelX": 787,
      "labelY": 240
    },
    {
      "id": "reply-work",
      "to": "work",
      "path": "M563 264 V247 H907 V59 H920",
      "from": "reply"
    },
    {
      "id": "await-timeout",
      "to": "timeout",
      "path": "M1011.0 220 V240 H1011.0 V264",
      "from": "await",
      "label": "No reply",
      "labelX": 1011,
      "labelY": 240
    },
    {
      "id": "timeout-abandoned",
      "to": "abandoned",
      "path": "M1102 303.0 H1144",
      "from": "timeout"
    },
    {
      "id": "resolve-reopen",
      "to": "reopen",
      "path": "M1235.0 98 V118 H1235.0 V142",
      "from": "resolve",
      "label": "Later reply",
      "labelX": 1235,
      "labelY": 118
    }
  ],
  "scenarios": [
    {
      "id": "standard",
      "name": "Standard support ticket",
      "request": "Configured lifecycle",
      "description": "Follow a new support ticket through routing and staff resolution.",
      "outcome": "Traceable CRM ticket and meaningful resolution.",
      "steps": [
        {
          "node": "intake"
        },
        {
          "node": "guard",
          "edge": "intake-guard"
        },
        {
          "node": "create",
          "edge": "guard-create"
        },
        {
          "node": "route",
          "edge": "create-route"
        },
        {
          "node": "work",
          "edge": "route-work"
        },
        {
          "node": "resolve",
          "edge": "work-resolve"
        }
      ]
    },
    {
      "id": "existing",
      "name": "Existing active ticket",
      "request": "Intake guard",
      "description": "Additional details belong to an eligible active opportunity.",
      "outcome": "Existing ticket retained.",
      "steps": [
        {
          "node": "intake"
        },
        {
          "node": "guard",
          "edge": "intake-guard"
        },
        {
          "node": "existing",
          "edge": "guard-existing"
        }
      ]
    },
    {
      "id": "urgent",
      "name": "Urgent issue",
      "request": "Priority handling",
      "description": "Route an urgent ticket to the owner before staff work.",
      "outcome": "Priority notification and staff resolution.",
      "steps": [
        {
          "node": "intake"
        },
        {
          "node": "guard",
          "edge": "intake-guard"
        },
        {
          "node": "create",
          "edge": "guard-create"
        },
        {
          "node": "route",
          "edge": "create-route"
        },
        {
          "node": "urgent",
          "edge": "route-urgent"
        },
        {
          "node": "work",
          "edge": "urgent-work"
        },
        {
          "node": "resolve",
          "edge": "work-resolve"
        }
      ]
    },
    {
      "id": "reply",
      "name": "Customer reply",
      "request": "Review-controlled path",
      "description": "A customer supplies missing information; internal review checks attribution before staff resumes.",
      "outcome": "Reviewed reply, then staff can resume the ticket.",
      "steps": [
        {
          "node": "intake"
        },
        {
          "node": "guard",
          "edge": "intake-guard"
        },
        {
          "node": "create",
          "edge": "guard-create"
        },
        {
          "node": "route",
          "edge": "create-route"
        },
        {
          "node": "work",
          "edge": "route-work"
        },
        {
          "node": "await",
          "edge": "work-await"
        },
        {
          "node": "reply",
          "edge": "await-reply"
        },
        {
          "node": "work",
          "edge": "reply-work"
        },
        {
          "node": "resolve",
          "edge": "work-resolve"
        }
      ]
    },
    {
      "id": "timeout",
      "name": "No customer response",
      "request": "Configured policy · gated",
      "description": "Illustrate the three-day timeout and five-day closure-review design.",
      "outcome": "A reviewed Abandoned closure, not an automatic live closure.",
      "steps": [
        {
          "node": "intake"
        },
        {
          "node": "guard",
          "edge": "intake-guard"
        },
        {
          "node": "create",
          "edge": "guard-create"
        },
        {
          "node": "route",
          "edge": "create-route"
        },
        {
          "node": "work",
          "edge": "route-work"
        },
        {
          "node": "await",
          "edge": "work-await"
        },
        {
          "node": "timeout",
          "edge": "await-timeout"
        },
        {
          "node": "abandoned",
          "edge": "timeout-abandoned"
        }
      ]
    },
    {
      "id": "reopen",
      "name": "Reply after resolution",
      "request": "Configured policy · gated",
      "description": "A later reply enters the seven-day review design.",
      "outcome": "Owner review; no automatic reopening claim.",
      "steps": [
        {
          "node": "intake"
        },
        {
          "node": "guard",
          "edge": "intake-guard"
        },
        {
          "node": "create",
          "edge": "guard-create"
        },
        {
          "node": "route",
          "edge": "create-route"
        },
        {
          "node": "work",
          "edge": "route-work"
        },
        {
          "node": "resolve",
          "edge": "work-resolve"
        },
        {
          "node": "reopen",
          "edge": "resolve-reopen"
        }
      ]
    }
  ]
}

export const veloraWorkflow: WorkflowModel = {
  "title": "Velora Aesthetics",
  "width": 1350,
  "height": 362,
  "nodeWidth": 182,
  "nodeHeight": 78,
  "nodes": [
    {
      "id": "lead",
      "x": 24,
      "y": 20,
      "title": "Capture inquiry",
      "subtitle": "Form → CRM opportunity",
      "kind": "start",
      "system": "GHL Workflow 01",
      "detail": "Create the New Lead opportunity from the Velora inquiry form.",
      "input": "Customer inquiry",
      "output": "Open opportunity"
    },
    {
      "id": "qualify",
      "x": 248,
      "y": 20,
      "title": "Qualify lead",
      "subtitle": "Readiness · intent · area",
      "kind": "decision",
      "system": "GHL Workflow 02",
      "detail": "Check consultation timeline, genuine intent, local service area and willingness to travel. Eligible leads move to Qualified for Consultation.",
      "input": "Qualification fields",
      "output": "Qualified, nurture or review"
    },
    {
      "id": "guard",
      "x": 472,
      "y": 20,
      "title": "Check invitation",
      "subtitle": "Eight-condition guard",
      "kind": "decision",
      "system": "GHL Workflow 02",
      "detail": "Eight AND conditions cover approved email, qualification, queued/sent tags, correct pipeline, Open status, correct stage and email DND exclusion. When enabled, the configured sequence queues the invitation, sends the email and tags it sent. Those actions are disabled after the supervised test. Booking is a separate customer action.",
      "input": "Qualified opportunity",
      "output": "Eligible invitation or hold"
    },
    {
      "id": "booking",
      "x": 696,
      "y": 20,
      "title": "Consultation booked",
      "subtitle": "Calendar confirmation",
      "kind": "start",
      "system": "GHL Workflow 03",
      "detail": "A confirmed appointment on the Velora calendar triggers removal from no-show recovery and lookup of the latest Open Velora opportunity.",
      "input": "Confirmed appointment",
      "output": "Booking event and lookup"
    },
    {
      "id": "update",
      "x": 920,
      "y": 20,
      "title": "Update opportunity",
      "subtitle": "Existing Open record",
      "kind": "decision",
      "system": "GHL Workflow 03",
      "detail": "Move the matching Open opportunity to Consultation Booked. If no record is found, notify the administrator and continue to the confirmation path without creating a replacement.",
      "input": "Calendar event and CRM lookup",
      "output": "Updated record or admin alert"
    },
    {
      "id": "confirm",
      "x": 1144,
      "y": 20,
      "title": "Confirm consultation",
      "subtitle": "Email + reminder schedule",
      "kind": "success",
      "system": "GHL Workflow 03",
      "detail": "Send the consultation confirmation. Relative 24-hour and one-hour reminder waits are configured; later delivery is not established.",
      "input": "Confirmed booking",
      "output": "Confirmation and configured waits"
    },
    {
      "id": "nurture",
      "x": 24,
      "y": 142,
      "title": "Nurture for later",
      "subtitle": "Not ready yet",
      "kind": "waiting",
      "system": "GHL Workflow 02",
      "detail": "A not-ready lead receives the configured nurture update/tag and exits the qualification branch.",
      "input": "Not-ready timeline",
      "output": "Nurture status"
    },
    {
      "id": "review",
      "x": 248,
      "y": 142,
      "title": "Manual review",
      "subtitle": "Unclear intent / area",
      "kind": "waiting",
      "system": "GHL Workflow 02",
      "detail": "Unclear intent or outside-area leads unwilling to travel route to manual review. Outside-area leads willing to travel may qualify.",
      "input": "Unclear or ineligible lead",
      "output": "Manual review queue"
    },
    {
      "id": "held",
      "x": 472,
      "y": 142,
      "title": "Hold invitation",
      "subtitle": "Guard not satisfied",
      "kind": "exception",
      "system": "GHL Workflow 02",
      "detail": "When the shared guard is not satisfied, do not send an invitation. The invitation actions currently remain disabled.",
      "input": "Ineligible invitation",
      "output": "No invitation"
    },
    {
      "id": "missing",
      "x": 920,
      "y": 142,
      "title": "Notify administrator",
      "subtitle": "No matching opportunity",
      "kind": "waiting",
      "system": "GHL Workflow 03",
      "detail": "Alert the administrator about the missing opportunity. Continue to the shared confirmation path without creating a replacement.",
      "input": "Unmatched booking",
      "output": "Admin alert"
    },
    {
      "id": "event",
      "x": 696,
      "y": 142,
      "title": "Appointment change",
      "subtitle": "Calendar status event",
      "kind": "decision",
      "system": "GHL Workflows 04–06",
      "detail": "Separate cancellation, rescheduling and no-show events. A rescheduling email requires the actual Rescheduled=True condition.",
      "input": "Appointment event",
      "output": "Applicable lifecycle branch"
    },
    {
      "id": "cancel",
      "x": 248,
      "y": 264,
      "title": "Cancellation follow-up",
      "subtitle": "Needs Follow-up",
      "kind": "process",
      "system": "GHL Workflow 04",
      "detail": "Return the matching opportunity to Qualified for Consultation, mark Needs Follow-up and prepare cancellation email. Missing opportunity triggers admin notice. This is configured behavior.",
      "input": "Cancelled appointment",
      "output": "Follow-up and cancellation notice"
    },
    {
      "id": "resched",
      "x": 696,
      "y": 264,
      "title": "Reschedule notice",
      "subtitle": "Only if rescheduled",
      "kind": "success",
      "system": "GHL Workflow 05",
      "detail": "When the rescheduled condition is true, send the rescheduled consultation confirmation. The false branch exits; this workflow does not recalculate prior reminder waits.",
      "input": "Rescheduled appointment",
      "output": "Configured reschedule notice"
    },
    {
      "id": "noshow",
      "x": 1144,
      "y": 264,
      "title": "No-show recovery",
      "subtitle": "Day 3 · 7 · 14 checks",
      "kind": "waiting",
      "system": "GHL Workflow 06",
      "detail": "The configured recovery sequence sends initial, day 3 and day 7 messages for a matching opportunity, then checks the open qualified opportunity at day 14 before applying a nurture tag if eligible. Missing opportunity alerts an administrator and exits. Rebooking removes recovery enrollment.",
      "input": "No-show appointment",
      "output": "Configured recovery sequence"
    },
    {
      "id": "nochange",
      "x": 472,
      "y": 264,
      "title": "No reschedule email",
      "subtitle": "Condition is false",
      "kind": "exception",
      "system": "GHL Workflow 05",
      "detail": "A new or unchanged appointment does not satisfy Rescheduled=True. The workflow exits without a rescheduling email.",
      "input": "Non-rescheduled event",
      "output": "Safe exit"
    }
  ],
  "edges": [
    {
      "id": "lead-qualify",
      "to": "qualify",
      "path": "M206 59.0 H248",
      "from": "lead"
    },
    {
      "id": "qualify-guard",
      "to": "guard",
      "path": "M430 59.0 H472",
      "from": "qualify"
    },
    {
      "id": "guard-booking",
      "to": "booking",
      "path": "M654 59 H696",
      "from": "guard"
    },
    {
      "id": "booking-update",
      "to": "update",
      "path": "M878 59.0 H920",
      "from": "booking"
    },
    {
      "id": "update-confirm",
      "to": "confirm",
      "path": "M1102 59.0 H1144",
      "from": "update"
    },
    {
      "id": "qualify-nurture",
      "to": "nurture",
      "path": "M339.0 98 V118 H115.0 V142",
      "from": "qualify",
      "label": "Not ready",
      "labelX": 227,
      "labelY": 118
    },
    {
      "id": "qualify-review",
      "to": "review",
      "path": "M339.0 98 V118 H339.0 V142",
      "from": "qualify",
      "label": "Review",
      "labelX": 339,
      "labelY": 118
    },
    {
      "id": "guard-held",
      "to": "held",
      "path": "M563.0 98 V118 H563.0 V142",
      "from": "guard",
      "label": "Guard fails",
      "labelX": 563,
      "labelY": 118
    },
    {
      "id": "update-missing",
      "to": "missing",
      "path": "M1011.0 98 V118 H1011.0 V142",
      "from": "update",
      "label": "Not found",
      "labelX": 1011,
      "labelY": 118
    },
    {
      "id": "missing-confirm",
      "to": "confirm",
      "path": "M1011.0 142 V127 H1235.0 V98",
      "from": "missing"
    },
    {
      "id": "event-cancel",
      "to": "cancel",
      "path": "M787.0 220 V240 H339.0 V264",
      "from": "event",
      "label": "Cancelled",
      "labelX": 563,
      "labelY": 240
    },
    {
      "id": "event-resched",
      "to": "resched",
      "path": "M787.0 220 V240 H787.0 V264",
      "from": "event",
      "label": "Rescheduled",
      "labelX": 787,
      "labelY": 240
    },
    {
      "id": "event-noshow",
      "to": "noshow",
      "path": "M787.0 220 V240 H1235.0 V264",
      "from": "event",
      "label": "No-show",
      "labelX": 1011,
      "labelY": 240
    },
    {
      "id": "event-nochange",
      "from": "event",
      "to": "nochange",
      "path": "M787 220 V246 H563 V264",
      "label": "Not rescheduled",
      "labelX": 675,
      "labelY": 246
    }
  ],
  "scenarios": [
    {
      "id": "qualified",
      "name": "Qualified inquiry to booking",
      "request": "Local qualified lead",
      "description": "Follow the configured qualification and booking journey. Invitation actions are currently disabled; the booking is a separate customer event.",
      "outcome": "Same Open opportunity reaches Consultation Booked.",
      "steps": [
        {
          "node": "lead"
        },
        {
          "node": "qualify",
          "edge": "lead-qualify"
        },
        {
          "node": "guard",
          "edge": "qualify-guard"
        },
        {
          "node": "booking",
          "edge": "guard-booking"
        },
        {
          "node": "update",
          "edge": "booking-update"
        },
        {
          "node": "confirm",
          "edge": "update-confirm"
        }
      ]
    },
    {
      "id": "travel",
      "name": "Willing to travel",
      "request": "Outside local area",
      "description": "A willing outside-area lead can qualify through the shared invitation guard.",
      "outcome": "Eligible qualified record; current invitation actions remain disabled.",
      "steps": [
        {
          "node": "lead"
        },
        {
          "node": "qualify",
          "edge": "lead-qualify"
        },
        {
          "node": "guard",
          "edge": "qualify-guard"
        },
        {
          "node": "held",
          "edge": "guard-held"
        }
      ]
    },
    {
      "id": "nurture",
      "name": "Not ready",
      "request": "Configured branch",
      "description": "Lead timeline is not ready for consultation.",
      "outcome": "Nurture update and exit.",
      "steps": [
        {
          "node": "lead"
        },
        {
          "node": "qualify",
          "edge": "lead-qualify"
        },
        {
          "node": "nurture",
          "edge": "qualify-nurture"
        }
      ]
    },
    {
      "id": "review",
      "name": "Unclear or outside area",
      "request": "Configured branch",
      "description": "Unclear intent or an unwilling outside-area lead goes to review.",
      "outcome": "Manual review, not forced qualification.",
      "steps": [
        {
          "node": "lead"
        },
        {
          "node": "qualify",
          "edge": "lead-qualify"
        },
        {
          "node": "review",
          "edge": "qualify-review"
        }
      ]
    },
    {
      "id": "blocked",
      "name": "Invitation held",
      "request": "Delivery guard",
      "description": "A guard fails or invitation actions are disabled.",
      "outcome": "No invitation sent.",
      "steps": [
        {
          "node": "lead"
        },
        {
          "node": "qualify",
          "edge": "lead-qualify"
        },
        {
          "node": "guard",
          "edge": "qualify-guard"
        },
        {
          "node": "held",
          "edge": "guard-held"
        }
      ]
    },
    {
      "id": "missing",
      "name": "Booking without opportunity",
      "request": "Configured exception",
      "description": "A calendar booking cannot be linked to an existing Open opportunity.",
      "outcome": "Administrator alerted; confirmation path continues.",
      "steps": [
        {
          "node": "booking"
        },
        {
          "node": "update",
          "edge": "booking-update"
        },
        {
          "node": "missing",
          "edge": "update-missing"
        },
        {
          "node": "confirm",
          "edge": "missing-confirm"
        }
      ]
    },
    {
      "id": "cancel",
      "name": "Cancelled consultation",
      "request": "Configured workflow",
      "description": "Illustrate the cancellation follow-up design.",
      "outcome": "Matching opportunity returned for follow-up; cancellation notice configured.",
      "steps": [
        {
          "node": "event"
        },
        {
          "node": "cancel",
          "edge": "event-cancel"
        }
      ]
    },
    {
      "id": "reschedule",
      "name": "Rescheduled consultation",
      "request": "Configured workflow",
      "description": "A true reschedule condition takes the confirmation branch.",
      "outcome": "Rescheduled notice configured; reminder waits not recalculated here.",
      "steps": [
        {
          "node": "event"
        },
        {
          "node": "resched",
          "edge": "event-resched"
        }
      ]
    },
    {
      "id": "noshow",
      "name": "No-show recovery",
      "request": "Configured workflow",
      "description": "Illustrate the staged recovery sequence and later nurture eligibility.",
      "outcome": "Recovery sequence or exit on rebooking.",
      "steps": [
        {
          "node": "event"
        },
        {
          "node": "noshow",
          "edge": "event-noshow"
        }
      ]
    },
    {
      "id": "nochange",
      "name": "New booking, not rescheduled",
      "request": "Reschedule guard",
      "description": "A normal appointment event does not satisfy the rescheduling condition.",
      "outcome": "No rescheduling email.",
      "steps": [
        {
          "node": "event"
        },
        {
          "node": "nochange",
          "edge": "event-nochange"
        }
      ]
    }
  ]
}

export const csquaredWorkflow: WorkflowModel = {
  "title": "CSQUARED",
  "width": 1350,
  "height": 362,
  "nodeWidth": 182,
  "nodeHeight": 78,
  "nodes": [
    {
      "id": "discover",
      "x": 24,
      "y": 20,
      "title": "Explore rental offer",
      "subtitle": "Branded rental funnel",
      "kind": "start",
      "system": "GoHighLevel funnel",
      "detail": "The renter explores equipment and rental requirements. The funnel directs visitors to an inquiry rather than a payment commitment.",
      "input": "Rental interest",
      "output": "Inquiry form"
    },
    {
      "id": "form",
      "x": 248,
      "y": 20,
      "title": "Specify rental",
      "subtitle": "Duration · handover",
      "kind": "decision",
      "system": "GHL native form",
      "detail": "Capture duration, date/time and handover method. Meetup fields are supported in the controlled example; delivery mapping is future work.",
      "input": "Rental preferences",
      "output": "Structured inquiry"
    },
    {
      "id": "ack",
      "x": 472,
      "y": 20,
      "title": "Request received",
      "subtitle": "Not a reservation",
      "kind": "process",
      "system": "GHL customer experience",
      "detail": "Acknowledge receipt only; do not promise availability, payment or a confirmed booking.",
      "input": "Form submission",
      "output": "Request acknowledgment"
    },
    {
      "id": "crm",
      "x": 696,
      "y": 20,
      "title": "Record inquiry",
      "subtitle": "New Inquiry / Open",
      "kind": "process",
      "system": "GHL CRM",
      "detail": "Store the contact and opportunity in Sales & Booking with native identity and structured rental fields.",
      "input": "Rental inquiry",
      "output": "CRM opportunity"
    },
    {
      "id": "guard",
      "x": 920,
      "y": 20,
      "title": "Check intake guard",
      "subtitle": "Exact synthetic scope",
      "kind": "decision",
      "system": "GHL Workflow 01",
      "detail": "Check the approved synthetic identity and opportunity conditions before creating an internal task.",
      "input": "Native opportunity ID and conditions",
      "output": "Eligible review or no action"
    },
    {
      "id": "hold",
      "x": 1144,
      "y": 20,
      "title": "Create HOLD task",
      "subtitle": "Internal validation",
      "kind": "success",
      "system": "GHL Workflow 01",
      "detail": "Create a traceable internal HOLD task associated with the native opportunity. No customer messaging, payment or booking action follows automatically.",
      "input": "Eligible guarded opportunity",
      "output": "Staff review task"
    },
    {
      "id": "delivery",
      "x": 248,
      "y": 142,
      "title": "Delivery preference",
      "subtitle": "Future handover mapping",
      "kind": "waiting",
      "system": "Proposed handover design",
      "detail": "GrabExpress/delivery is a mapped option; delivery mapping and full opportunity-value reconciliation remain future checks.",
      "input": "Delivery selection",
      "output": "Future manual mapping review"
    },
    {
      "id": "stop",
      "x": 920,
      "y": 142,
      "title": "Do not advance",
      "subtitle": "Guard not matched",
      "kind": "exception",
      "system": "GHL Workflow 01",
      "detail": "An inquiry outside the approved guard must not run the controlled internal action.",
      "input": "Nonmatching conditions",
      "output": "No automated commitment"
    },
    {
      "id": "admin",
      "x": 1144,
      "y": 142,
      "title": "Administrative review",
      "subtitle": "Human decision · planned",
      "kind": "decision",
      "system": "Operational blueprint",
      "detail": "Staff review identity, camera condition and availability, dates, handover arrangements and payment evidence. This is the intended downstream operating process, not an automated booking.",
      "input": "HOLD task and supporting details",
      "output": "Human decision"
    },
    {
      "id": "review",
      "x": 696,
      "y": 264,
      "title": "Hold for more evidence",
      "subtitle": "Planned review route",
      "kind": "waiting",
      "system": "Operational blueprint",
      "detail": "Where evidence is incomplete or availability is uncertain, retain the inquiry for review without requesting payment or confirming a camera.",
      "input": "Incomplete review",
      "output": "No commitment"
    },
    {
      "id": "approved",
      "x": 1144,
      "y": 264,
      "title": "Coordinate reservation",
      "subtitle": "Planned · staff approval",
      "kind": "success",
      "system": "Operational blueprint",
      "detail": "After explicit business approval, staff can coordinate booking and handover. Payment, identity and fulfillment workflows are drafted, not live automated actions.",
      "input": "Explicit business approval",
      "output": "Proposed staff-coordinated reservation"
    }
  ],
  "edges": [
    {
      "id": "discover-form",
      "to": "form",
      "path": "M206 59.0 H248",
      "from": "discover"
    },
    {
      "id": "form-ack",
      "to": "ack",
      "path": "M430 59.0 H472",
      "from": "form"
    },
    {
      "id": "ack-crm",
      "to": "crm",
      "path": "M654 59.0 H696",
      "from": "ack"
    },
    {
      "id": "crm-guard",
      "to": "guard",
      "path": "M878 59.0 H920",
      "from": "crm"
    },
    {
      "id": "guard-hold",
      "to": "hold",
      "path": "M1102 59.0 H1144",
      "from": "guard"
    },
    {
      "id": "form-delivery",
      "to": "delivery",
      "path": "M339.0 98 V118 H339.0 V142",
      "from": "form",
      "label": "Delivery",
      "labelX": 339,
      "labelY": 118
    },
    {
      "id": "guard-stop",
      "to": "stop",
      "path": "M1011.0 98 V118 H1011.0 V142",
      "from": "guard",
      "label": "Mismatch",
      "labelX": 1011,
      "labelY": 118
    },
    {
      "id": "hold-admin",
      "to": "admin",
      "path": "M1235.0 98 V118 H1235.0 V142",
      "from": "hold",
      "label": "Human review",
      "labelX": 1235,
      "labelY": 118
    },
    {
      "id": "admin-review",
      "to": "review",
      "path": "M1235.0 220 V240 H787.0 V264",
      "from": "admin",
      "label": "More evidence",
      "labelX": 1011,
      "labelY": 240
    },
    {
      "id": "admin-approved",
      "to": "approved",
      "path": "M1235.0 220 V240 H1235.0 V264",
      "from": "admin",
      "label": "Staff approval",
      "labelX": 1235,
      "labelY": 240
    }
  ],
  "scenarios": [
    {
      "id": "meetup",
      "name": "Meetup inquiry",
      "request": "Controlled intake path",
      "description": "A rental request is captured, acknowledged and routed to the internal HOLD task.",
      "outcome": "New Inquiry / Open plus internal review task; no booking.",
      "steps": [
        {
          "node": "discover"
        },
        {
          "node": "form",
          "edge": "discover-form"
        },
        {
          "node": "ack",
          "edge": "form-ack"
        },
        {
          "node": "crm",
          "edge": "ack-crm"
        },
        {
          "node": "guard",
          "edge": "crm-guard"
        },
        {
          "node": "hold",
          "edge": "guard-hold"
        }
      ]
    },
    {
      "id": "delivery",
      "name": "Delivery preference",
      "request": "Future mapping",
      "description": "Explore the proposed delivery branch.",
      "outcome": "Delivery mapping remains future work.",
      "steps": [
        {
          "node": "discover"
        },
        {
          "node": "form",
          "edge": "discover-form"
        },
        {
          "node": "delivery",
          "edge": "form-delivery"
        }
      ]
    },
    {
      "id": "guard",
      "name": "Guard does not match",
      "request": "Scope protection",
      "description": "The opportunity does not satisfy the controlled intake guard.",
      "outcome": "No automatic downstream commitment.",
      "steps": [
        {
          "node": "discover"
        },
        {
          "node": "form",
          "edge": "discover-form"
        },
        {
          "node": "ack",
          "edge": "form-ack"
        },
        {
          "node": "crm",
          "edge": "ack-crm"
        },
        {
          "node": "guard",
          "edge": "crm-guard"
        },
        {
          "node": "stop",
          "edge": "guard-stop"
        }
      ]
    },
    {
      "id": "hold",
      "name": "Needs more evidence",
      "request": "Proposed human review",
      "description": "Illustrate an administrative review that cannot approve the request yet.",
      "outcome": "Request stays on HOLD; no payment or reservation.",
      "steps": [
        {
          "node": "discover"
        },
        {
          "node": "form",
          "edge": "discover-form"
        },
        {
          "node": "ack",
          "edge": "form-ack"
        },
        {
          "node": "crm",
          "edge": "ack-crm"
        },
        {
          "node": "guard",
          "edge": "crm-guard"
        },
        {
          "node": "hold",
          "edge": "guard-hold"
        },
        {
          "node": "admin",
          "edge": "hold-admin"
        },
        {
          "node": "review",
          "edge": "admin-review"
        }
      ]
    },
    {
      "id": "approve",
      "name": "Staff-approved reservation",
      "request": "Proposed downstream process",
      "description": "Illustrate how a staff-approved request could progress after checking availability and evidence.",
      "outcome": "Staff-coordinated reservation is a planned path, not a live automated outcome.",
      "steps": [
        {
          "node": "discover"
        },
        {
          "node": "form",
          "edge": "discover-form"
        },
        {
          "node": "ack",
          "edge": "form-ack"
        },
        {
          "node": "crm",
          "edge": "ack-crm"
        },
        {
          "node": "guard",
          "edge": "crm-guard"
        },
        {
          "node": "hold",
          "edge": "guard-hold"
        },
        {
          "node": "admin",
          "edge": "hold-admin"
        },
        {
          "node": "approved",
          "edge": "admin-approved"
        }
      ]
    }
  ]
}
