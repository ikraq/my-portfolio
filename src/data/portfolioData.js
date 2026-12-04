export const profileData = {
  brand: 'Ikraq.',
  fullName: 'Mohamad Ikraq Izhar Bin Mohd Rafi',
  shortName: 'Mohamad Ikraq Izhar',
  headline: 'Software Engineering Student & Aspiring Data Scientist',
  university: 'Universiti Tun Hussein Onn Malaysia (UTHM)',
  location: 'Kluang, Johor, Malaysia',
  campusLocation: 'Batu Pahat, Johor',
  email: 'iikraqizhar13@gmail.com',
  phoneDisplay: '017-2728387',
  phoneHref: 'tel:+60172728387',
  githubUrl: 'https://github.com/ikraq',
  githubHandle: 'github.com/ikraq',
  internshipPeriod: '3 Aug 2026 – 15 Jan 2027',
  internshipDuration: '6-Month Industrial Training',
  summary:
    'Final-year Software Engineering student at Universiti Tun Hussein Onn Malaysia (UTHM) with a strong focus on Data Analytics and Data Science. Experienced in data analysis, database management, machine learning, and developing data-driven solutions using SQL, Python, React, and PostgreSQL.',
};

export const educationData = [
  {
    id: 'uthm-degree',
    degree: 'Bachelor of Computer Science (Software Engineering) with Honours',
    shortDegree: 'B.CS (Software Engineering) Hons.',
    school: 'Universiti Tun Hussein Onn Malaysia (UTHM), Batu Pahat, Johor',
    period: 'Oct 2023 – Present',
    gpa: '3.29',
    scale: '4.00',
    status: 'Final Year',
    focusAreas: [
      'Software Engineering & System Architecture',
      'Data Analytics & Machine Learning Foundations',
      'Database Systems, SRS & UML Modeling',
    ],
  },
  {
    id: 'uitm-diploma',
    degree: 'Diploma in Computer Science And Mathematics',
    shortDegree: 'Diploma in CS & Mathematics',
    school: 'Universiti Teknologi MARA (UiTM), Jasin, Melaka',
    period: 'Oct 2018 – Mar 2021',
    gpa: '3.07',
    scale: '4.00',
    status: 'Graduated',
    focusAreas: [
      'Core Programming (Java, C, PHP, Web)',
      'Discrete Mathematics & Statistics',
      'Relational Databases & Computer Networks',
    ],
  },
];

export const certificationsData = [
  {
    id: 'sas-viya',
    title: 'SAS Viya Overview',
    domain: 'Data Science & AI',
    summary:
      'Covers the SAS Viya cloud-native analytics architecture, data preparation workflows, and visual analytics lifecycle.',
    skillsApplied: ['SAS', 'Data Modelling', 'Data Visualization'],
  },
  {
    id: 'data-literacy-practice',
    title: 'Data Literacy in Practice',
    domain: 'Analytics',
    summary:
      'Focuses on translating real-world datasets into structured insights, validating data quality, and communicating findings clearly.',
    skillsApplied: ['Data Analysis & Cleaning', 'Statistical Thinking', 'Reporting'],
  },
  {
    id: 'data-literacy-essentials',
    title: 'Data Literacy Essentials',
    domain: 'Analytics',
    summary:
      'Establishes foundational competence in reading distributions, spotting bias/anomalies, and evidence-based decision making.',
    skillsApplied: ['Data Interpretation', 'Descriptive Metrics'],
  },
  {
    id: 'ccna-networks',
    title: 'CCNA: Introduction to Networks',
    domain: 'Networking',
    summary:
      'Covers IPv4/IPv6 addressing, switching concepts, network protocols, and topology configuration using Cisco Packet Tracer.',
    skillsApplied: ['Network Design & Config', 'Cisco Packet Tracer'],
  },
  {
    id: 'cloud-fundamentals',
    title: 'Fundamentals of Cloud Computing',
    domain: 'Cloud & Infra',
    summary:
      'Covers cloud service models (IaaS, PaaS, SaaS), scalable deployment patterns, and cloud-hosted backend architecture.',
    skillsApplied: ['Cloud Backend Services', 'System Deployment'],
  },
];

export const skillCategories = [
  { id: 'All', label: 'All Skills' },
  { id: 'Data Science', label: 'Data Science & ML' },
  { id: 'Development', label: 'Software Dev' },
  { id: 'Database', label: 'Database & SQL' },
  { id: 'Networking', label: 'Networking' },
  { id: 'Tools', label: 'Tools & Platform' },
  { id: 'Soft Skills', label: 'Soft Skills & Languages' },
];

export const skillsData = [
  // Data Science & ML
  {
    name: 'Python',
    category: 'Data Science',
    context: 'Data processing, exploratory analysis scripts, and statistical workflow automation.',
  },
  {
    name: 'SQL',
    category: 'Data Science',
    context: 'Analytical querying, cohort aggregations, academic ranking logic, and relational joins.',
  },
  {
    name: 'Data Analysis & Cleaning',
    category: 'Data Science',
    context: 'Applied in SAKT to aggregate exam records, attendance logs, and identify academic risk trends.',
  },
  {
    name: 'Data Modelling',
    category: 'Data Science',
    context: 'Structuring normalized schemas and predictive feature relationships across academic datasets.',
  },
  {
    name: 'Statistical Analysis & Predictive Modeling',
    category: 'Data Science',
    context: 'Coursework and project modeling for trend evaluation and evidence-based metrics.',
  },
  {
    name: 'SAS',
    category: 'Data Science',
    context: 'SAS Viya environment familiarity for structured enterprise data workflows.',
  },
  {
    name: 'Power BI',
    category: 'Data Science',
    context: 'Interactive KPI reporting and dashboard visual storytelling.',
  },
  {
    name: 'Data Visualization',
    category: 'Data Science',
    context: 'Designing executive dashboards, attendance summaries, and automated student rank views.',
  },

  // Development
  {
    name: 'React',
    category: 'Development',
    context: 'Built modular multi-role portals for SAKT and interactive web interfaces.',
  },
  {
    name: 'TypeScript',
    category: 'Development',
    context: 'Typed frontend models and safe API contracts in the SAKT Final Year Project.',
  },
  {
    name: 'JavaScript',
    category: 'Development',
    context: 'Interactive DOM logic, async state management, and modern ES6+ UI engineering.',
  },
  {
    name: 'HTML / CSS',
    category: 'Development',
    context: 'Responsive grid layouts, custom CSS design tokens, accessibility, and Tailwind CSS.',
  },
  {
    name: 'Java',
    category: 'Development',
    context: 'Object-oriented software engineering coursework and algorithmic problem solving.',
  },
  {
    name: 'PHP / C',
    category: 'Development',
    context: 'Server-side scripting fundamentals and structured low-level programming from UiTM diploma.',
  },

  // Database
  {
    name: 'PostgreSQL',
    category: 'Database',
    context: 'Core SAKT relational database storing student, exam, assessment, and user records.',
  },
  {
    name: 'MySQL',
    category: 'Database',
    context: 'Relational schema design, CRUD operations, and structured data management.',
  },
  {
    name: 'Database Design',
    category: 'Database',
    context: 'ERD modeling, 3NF normalization, foreign-key integrity, and query structuring.',
  },
  {
    name: 'Row-Level Security (RLS)',
    category: 'Database',
    context: 'Enforced strict Admin, Teacher, and Parent data isolation at the database policy layer in SAKT.',
  },

  // Networking
  {
    name: 'Network Design & Configuration',
    category: 'Networking',
    context: 'Subnetting, routing basics, and topology validation backed by CCNA coursework.',
  },
  {
    name: 'Hardware Troubleshooting',
    category: 'Networking',
    context: 'System diagnostics, hardware setup, and frontline technical problem resolution.',
  },

  // Tools
  {
    name: 'Git & GitHub',
    category: 'Tools',
    context: 'Version control, repository workflows, and continuous Vercel deployment pipelines.',
  },
  {
    name: 'VS Code',
    category: 'Tools',
    context: 'Primary IDE with linting, debugging, and integrated Git tooling.',
  },
  {
    name: 'Cisco Packet Tracer',
    category: 'Tools',
    context: 'Network simulation, packet inspection, and multi-subnet lab verification.',
  },
  {
    name: 'Canva',
    category: 'Tools',
    context: 'UI wireframing, academic presentation decks, and visual communication assets.',
  },
  {
    name: 'Microsoft Office',
    category: 'Tools',
    context: 'Technical SRS documentation, data spreadsheets, and university admin reporting.',
  },

  // Soft Skills & Languages
  {
    name: 'Analytical Thinking',
    category: 'Soft Skills',
    context: 'Breaking ambiguous workflows into clean data schemas and actionable metrics.',
  },
  {
    name: 'Problem Solving',
    category: 'Soft Skills',
    context: 'Iterative debugging under the Prototype Development Model using real stakeholder feedback.',
  },
  {
    name: 'Team Collaboration & Communication',
    category: 'Soft Skills',
    context: 'Coordinated across PKKA staff, students, alumni, and corporate partners during UTHM internship.',
  },
  {
    name: 'Time Management & Resilience',
    category: 'Soft Skills',
    context: 'Delivering full-stack FYP milestones alongside SRS, UML, and testing evaluations on schedule.',
  },
  {
    name: 'English & Malay (Fluent)',
    category: 'Soft Skills',
    context: 'Bilingual technical documentation, stakeholder interviews, and system user guides.',
  },
];

export const flagshipProject = {
  id: 'sakt',
  badge: 'Final Year Project • Flagship System',
  title: 'Sistem Pengurusan Akademik Sekolah Agama Kampung Tengah (SAKT)',
  shortTitle: 'SAKT Academic & Analytics Portal',
  role: 'Full Stack Developer & Data Analytics Lead',
  period: 'UTHM Final Year Project',
  githubUrl: 'https://github.com/ikraq/sekolah-agama-tengah-portal',
  methodology: 'Prototype Development Model',
  summary:
    'A full-stack web platform built to digitalize student academic performance monitoring, attendance tracking, Islamic practical assessments, and parent communication—backed by PostgreSQL Row-Level Security (RLS) and automated ranking analytics.',
  tags: ['React', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Row-Level Security (RLS)', 'Data Analytics'],
  highlights: [
    'Architected relational PostgreSQL schemas covering students, exams, attendance logs, Islamic practical assessments, and announcements.',
    'Enforced multi-role authorization for Administrators, Teachers, and Parents via database-level Row-Level Security (RLS).',
    'Built automated ranking calculation and performance analytics modules to surface attendance summaries and early academic risk alerts.',
    'Authored full Software Engineering documentation: SRS, UML diagrams, ERD design, testing reports, and system evaluation.',
  ],
  previewModules: [
    {
      id: 'analytics',
      label: 'Ranking & Risk Analytics',
      title: 'Automated Class Performance & Risk Detection (Preview)',
      description:
        'Illustrative preview of how SAKT aggregates subject exam marks, calculates class standings automatically, and flags students needing early intervention.',
      metrics: [
        { label: 'Automated Ranking Engine', value: 'SQL Window Calc' },
        { label: 'Risk Alert Trigger', value: '< 50% / Attendance Drop' },
        { label: 'Assessment Streams', value: 'Written + Practical' },
      ],
      chartBars: [
        { label: 'Tauhid', score: 84, cohortAvg: 76 },
        { label: 'Feqah', score: 78, cohortAvg: 72 },
        { label: 'Akhlak', score: 91, cohortAvg: 81 },
        { label: 'Sirah', score: 74, cohortAvg: 69 },
        { label: 'Amali', score: 88, cohortAvg: 79 },
      ],
    },
    {
      id: 'attendance',
      label: 'Attendance Tracker',
      title: 'Daily Attendance & Engagement Summary (Preview)',
      description:
        'Replaces paper registers with structured attendance tracking that feeds directly into monthly cohort summaries and parent alerts.',
      metrics: [
        { label: 'Capture Flow', value: 'Teacher One-Tap Log' },
        { label: 'Parent Visibility', value: 'Real-Time Sync' },
        { label: 'Output Format', value: 'Monthly Class Summary' },
      ],
      chartBars: [
        { label: 'Week 1', score: 96, cohortAvg: 90 },
        { label: 'Week 2', score: 94, cohortAvg: 90 },
        { label: 'Week 3', score: 91, cohortAvg: 90 },
        { label: 'Week 4', score: 97, cohortAvg: 90 },
      ],
    },
    {
      id: 'rls',
      label: 'RLS Security Matrix',
      title: 'PostgreSQL Row-Level Security (RLS) Architecture',
      description:
        'Access policies enforced directly inside PostgreSQL so every query automatically scopes records to the authenticated user role.',
      roles: [
        {
          role: 'Administrator',
          scope: 'Full School Cohort',
          permissions: 'Manage users, exam schedules, announcements & cross-class reports',
        },
        {
          role: 'Teacher (Guru)',
          scope: 'Assigned Classes Only',
          permissions: 'Record marks, Islamic practical scores & daily class attendance',
        },
        {
          role: 'Parent / Guardian',
          scope: 'Linked Child Records Only',
          permissions: 'View academic reports, rankings, attendance & risk alerts',
        },
      ],
    },
    {
      id: 'sdlc',
      label: 'SDLC & Docs',
      title: 'Prototype Development Model & Documentation',
      description:
        'Delivered iteratively with school stakeholder feedback and backed by formal UTHM Software Engineering deliverables.',
      deliverables: [
        { code: 'SRS', name: 'Software Requirements Specification', detail: 'Functional & non-functional system rules' },
        { code: 'UML', name: 'Use Case, Sequence & Activity Diagrams', detail: 'End-to-end actor workflows mapped cleanly' },
        { code: 'ERD', name: 'Relational Database & RLS Schema', detail: 'Normalized PostgreSQL tables with strict FK policies' },
        { code: 'UAT', name: 'Testing & System Evaluation Reports', detail: 'Verified feature workflows & stakeholder usability' },
      ],
    },
  ],
};

export const experienceData = [
  {
    id: 'pkka-uthm',
    title: 'Industrial Training / Internship',
    company: 'Pusat Kerjaya dan Alumni (PKKA), UTHM',
    location: 'Batu Pahat, Johor',
    period: 'Sept 2020 – Nov 2020',
    type: 'On-Site Administrative & Database Operations',
    highlights: [
      'Managed and audited database records for student and alumni profiles, improving data accuracy and streamlining information retrieval.',
      'Supported coordination of university career development programs, alumni networking sessions, and career fairs.',
      'Handled frontline inquiries from students, alumni, and corporate partners with clear, structured communication.',
      'Improved daily documentation workflows and operational logistics alongside the PKKA administrative team.',
    ],
    tags: ['Database Records', 'Data Accuracy', 'Documentation', 'Stakeholder Coordination'],
  },
];
