export interface Fact {
  label: string;
  value: string;
}

export interface BeforeAfterRow {
  criterion: string;
  before: string;
  after: string;
}

export interface DecisionOption {
  name: string;
  description: string;
}

export interface Decision {
  title: string;
  question: string;
  options: DecisionOption[];
  choice: string;
  reasoning: string;
  examples?: string[];
  tradeoff?: string;
}

export interface Figure {
  caption: string;
  src?: string; // add an image path later; a dashed placeholder is shown until then
}

export interface CaseStudy {
  id: string;
  title: string;
  tagline: string;
  facts: Fact[];
  problem: {
    summary: string;
    painPoints: string[];
    constraints: string[];
  };
  approach: {
    steps: string[];
    figures: Figure[];
  };
  beforeAfter: BeforeAfterRow[];
  decisions: Decision[];
  implementation: string[];
  implementationFigures: Figure[];
  rollout: string[];
  results: string[];
  learned: string[];
  role: string;
}

export const caseStudies: CaseStudy[] = [
  {
    id: 'bpm-iso-digitalization',
    title: 'Digitalizing 20 ISO Processes with BPMN and a BPM System',
    tagline:
      'Replaced paper forms and handwritten signatures with digital approval workflows across 5 departments, working solo from analysis to training.',
    facts: [
      { label: 'Role', value: 'IT Specialist (solo): process analysis, BPMN modeling, implementation, training and support' },
      { label: 'Industry', value: 'Chemical manufacturing' },
      { label: 'Scope', value: '20 ISO processes across 5 departments' },
      { label: 'Stack', value: 'BPMN, EFGP BPM, ERP, SQL Server (BPM source database), PostgreSQL (data warehouse), Airflow, dbt, Superset' },
      { label: 'Period', value: 'Main project phase 11/2025 - 06/2026; new processes have been added routinely since' },
      { label: 'Result', value: 'About 2,500 paper forms a month removed; approval time from 2-3 days to a few hours; stuck step or person visible in real time' },
    ],
    problem: {
      summary:
        'ISO audits depended on paper forms and handwritten signatures. Requests moved from desk to desk by hand, so they were slow to approve and easy to lose.',
      painPoints: [
        'Forms lost or stuck, with no way to see where',
        'The same data re-entered 2-3 times',
        'Slow approvals and unclear ownership',
        'People walking around the company to bring forms to approvers',
      ],
      constraints: [
        'The processes written in the ISO documents did not fully match actual practice: there were many special cases the documents never mentioned.',
        'Many users had low IT skills and were not willing to change how they worked.',
      ],
    },
    approach: {
      steps: [
        'Read the ISO procedure for the process',
        'Interview the people who actually run it',
        'Map the real flow in BPMN, including the special cases',
        'Get the map approved by the process owners',
        'Build the workflow in the BPM system',
        'Pilot with a small group',
        'Train users and roll out',
      ],
      figures: [
        { caption: '[BPMN diagram: one example process, before (paper) and after (digital)]' },
      ],
    },
    beforeAfter: [
      { criterion: 'Forms per month', before: 'About 2,500 on paper', after: '0 on paper' },
      { criterion: 'Data entry', before: '2-3 times', after: 'Once' },
      { criterion: 'Re-entry errors', before: 'Possible', after: 'Manual re-entry errors removed' },
      { criterion: 'Approval time', before: '2-3 days (estimate from interviews)', after: 'A few hours [add measured figure]' },
      { criterion: 'Approver out of office', before: 'Request stuck until they return', after: 'Can still approve online' },
      { criterion: 'Tracking', before: 'None', after: 'Real-time status' },
      { criterion: 'Cross-department consistency', before: '[add: how departments handled it before]', after: 'One standard digital flow across 5 departments' },
    ],
    decisions: [
      {
        title: 'Decision 1: One big process or several small ones?',
        question:
          'Several departments are involved in many processes. Should each be modeled as one large cross-department process, or split into smaller processes that hand off to each other?',
        options: [
          { name: 'One big process', description: 'A single flow across 3-4 departments with one form.' },
          { name: 'Several small processes', description: 'Separate, simple flows linked together, each with its own form.' },
        ],
        choice:
          'Decide by how the form travels. If it passes back and forth between departments, use one big process. If it only moves forward, split it.',
        reasoning:
          'Back-and-forth flows split into many small processes would need many forms and constant re-linking. Straight-through flows are easier to run, change and report on when kept small.',
        examples: [
          'One big process: a sales request goes to the sample department, which adjusts timing if needed and asks sales to agree. The sampler produces the sample, the sample manager marks it done, and sales reviews and closes it.',
          'Several small processes: a purchase request from any department leads to a purchase order, then a goods receipt after delivery. The system then routes the receipt by condition: material that needs testing goes to QA and then the warehouse, material that does not goes straight to the warehouse, and miscellaneous items go to the general department.',
        ],
        tradeoff:
          'Linked small processes need a reference between them. Every process has an ID, and each child process stores the ID of its direct parent.',
      },
      {
        title: 'Decision 2: Digitalize end to end, or only some steps?',
        question:
          'Should every process be digitalized from start to finish (vertical), or only the steps that suit it (horizontal)?',
        options: [
          { name: 'Vertical (end to end)', description: 'The whole process runs in the system. It works when every participant can use a computer or phone.' },
          { name: 'Horizontal (selected steps)', description: 'Only some steps are digital. The rest stay on paper where printing is required or where people cannot use phones or computers.' },
        ],
        choice:
          'Use vertical where every participant can work on a screen, and horizontal where some steps involve printing or field staff who cannot carry phones or computers near paint and thinner because of fire risk.',
        reasoning:
          'Forcing a screen into places where it is unsafe or impractical would make the system fail exactly where it matters. Digitalizing the office steps still removes most of the walking and waiting.',
        examples: [
          'Scrapping non-recyclable paint: the request, QC manager approval, financial director approval and warehouse manager approval are digital. Moving the paint and the final confirmations stay on paper.',
        ],
        tradeoff:
          'At the end of the paper part, an assistant re-types the result into the system. Staff no longer run around the company, but the re-typing problem remains for these processes.',
      },
    ],
    implementation: [
      'Form design and field validation, so errors are caught when the form is filled in',
      'Approval routing and roles, including delegation when an approver is away',
      'Process-duration analytics: BPM data from SQL Server is loaded into a PostgreSQL warehouse with Airflow and dbt, and dashboards show time per step and per process across about 50 processes',
      'Screenshots below use fake data',
    ],
    implementationFigures: [
      { caption: '[Screenshot: example approval form with fake data]' },
      { caption: '[Screenshot: process-duration dashboard showing the stuck step, with fake data]' },
    ],
    rollout: [
      'Three training classes with 12 attendees in total',
      'A user guide for each of the 20 processes',
      'About 20 support requests a month',
      'Adoption: the manager and company owner required use of the system, while I kept supporting users, discussing their concerns and improving the process for the people affected',
    ],
    results: [
      'About 2,500 paper forms a month removed, together with printing, physical circulation and handwritten signatures',
      'Data entered once instead of 2-3 times across 20 processes and 5 departments',
      'Approval time down from 2-3 days to a few hours [add how it was measured]',
      'Real-time status shows which step or person a request is waiting on',
      'About [X] hours a month saved, calculated as forms per month x minutes saved per form (from user interviews) / 60',
    ],
    learned: [
      'The written process can differ from how people actually work, so the two have to be reconciled before building anything.',
      'A process does not need to be digitalized end to end. Pick the steps that suit it (the horizontal approach).',
    ],
    role:
      'I worked solo on this project: reading the ISO procedures, interviewing users, BPMN modeling, building the workflows, integrating the data, writing the guides and running the training and support.',
  },
];