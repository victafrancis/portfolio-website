export interface Experience {
  role: string
  company: string
  location: string
  period: string
  description: string
  // achievements, shown as + lines in the lab's git log
  highlights?: string[]
  companyUrl?: string
  tech: string[]
}

export const experiences: Experience[] = [
  {
    role: 'Software Developer III',
    company: 'Entegra Solutions (NDT Global)',
    location: 'Vaughan, ON',
    period: '2026-Current',
    description:
      'Software developer on the company\'s main internal application, built in C#, .NET and WPF.',
    highlights: [
      'Led the database centralization: moved the main application from a local, single-user SQLite database to a central SQL Server. It now runs online through RD Web with true multi-user support, in line with company and industry standards.',
      'Reworked the app for shared data with optimistic concurrency (first writer wins): every record carries a last-modified timestamp, a save is refused if someone changed the record since it was opened, and large operations run under locks.',
      'Made a key business function 196x faster: a job that used to take about three weeks now finishes in about three hours.'
    ],
    companyUrl: `https://entegrasolutions.com/`,
    tech: ['C#', '.NET', 'WPF', 'SQL Server', 'SQLite', 'RD Web', 'Syncfusion']
  },
  {
    role: 'Fullstack Developer (Data and Back-end Focus)',
    company: 'LabX Media Group',
    location: 'Midland, ON',
    period: '2021-2025',
    description:
      'Full-stack developer focused on the back end, working across several media brands.',
    highlights: [
      'Designed data models and API endpoints and shipped features for internal tools across multiple brands.',
      'Built cloud-native tools on AWS, such as a serverless sitemap generator, and AI workflows that automate SEO tasks for the editorial team.',
      'Engineered automated ETL pipelines for complex data migrations and stakeholder reporting.'
    ],
    companyUrl: 'https://www.labxmediagroup.com/',
    tech: ['Node','C#','Javascript','ReactJS','NextJS','Data', 'ETL', 'SQL', 'API Development', 'UI']
  },
  {
    role: 'Fullstack Developer / Project Lead',
    company: 'Backr.ai',
    location: 'Kingston, ON',
    period: '2020-2021',
    description:
      'Led development of Backr\'s Shopify app.',
    highlights: [
      'Built the integration that brings a store\'s Shopify data into Backr\'s platform to power analytics for customers.',
      'Learned the Shopify APIs from scratch and kept adopting new tools as the product grew.'
    ],
    companyUrl: 'https://www.backr.ai/',
    tech: ['Shopify', 'APIs', 'Fullstack', 'Analytics']
  },
  {
    role: 'Fullstack Engineer / Tech Lead',
    company: 'Tender Plant and Care Inc',
    location: 'Toronto, ON',
    period: '2020-2021',
    description:
      'Tech lead for the inventory system of a plant accessory business.',
    highlights: [
      'Led a small freelance team that shipped the first working release in a single three-week sprint: UI, database design, backend architecture and cloud deployment.',
      'Kept improving the product from user feedback after launch.'
    ],
    tech: ['Leadership', 'UI Design', 'Backend Architecture', 'Cloud Deployment']
  },
  {
    role: 'Project Manager / Database Support (Marketing)',
    company: 'George Brown College',
    location: 'Toronto, ON',
    period: '2019-2020',
    description:
      'Built the marketing department\'s database, dashboard and UI from scratch in MS Access, a tool I had not used before.',
    highlights: [
      'Acted as project manager, database architect and developer, iterating with the director\'s team until it fit their needs.',
      'Wrote maintenance documentation so the team could keep it running.'
    ],
    companyUrl: 'https://www.georgebrown.ca/',
    tech: ['MS Access', 'Dashboards', 'Project Management', 'Documentation']
  },
  {
    role: 'Project Analyst / Tier-1 Technical Support (Virtual Agent / Chatbots)',
    company: '[24]7.ai',
    location: 'Toronto, ON',
    period: '2015-2017',
    description:
      'Managed virtual agent (chatbot) products and knowledge bases for clients in banking (RBC, CIBC, BMO), healthcare, hospitality and education.',
    highlights: [
      'Learned to design self-serve experiences around real users.',
      'Co-built a new client-facing reporting dashboard that made reports more useful and cut the team\'s report-building time.'
    ],
    companyUrl: 'https://www.247.ai/company/contact-us',
    tech: ['Chatbots', 'Knowledge Base', 'Client Reporting', 'Support']
  },
  {
    role: 'Production Operator / Production Specialist',
    company: 'Woodbridge Foam Corporation',
    location: 'Woodbridge, Vaughan',
    period: '2013-2015',
    description:
      'Started on the production line.',
    highlights: [
      'Designed a system in Excel and macros that improved internal processes and raised production numbers.'
    ],
    companyUrl: 'https://www.woodbridgegroup.com/',
    tech: ['Process Improvement', 'Excel', 'Automation']
  }
]
