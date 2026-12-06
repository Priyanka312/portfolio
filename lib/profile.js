// Everything the site shows, and everything PriBot is allowed to know.
// Edit this one file to update the portfolio.

export const person = {
  name: 'Priyanka Silveri',
  fullName: 'Priyanka Nagesh Silveri',
  location: 'Philadelphia, PA',
  tagline: 'AI shipper · Business analyst',
  // Each line is [plain, gold] text.
  headline: [['I conceptualize and build', ''], ['', 'the right product'], ['for the right audience', ''], ['respecting constraints.', '']],
  intro: 'Working at the intersection of tech, finance, ops and strategy that drive business growth.',
  keywords: ['4+ years of experience', 'Agentic AI', 'Automation', 'Data-driven', 'User obsession'],
  email: 'Priyankasilverims@gmail.com',
  linkedin: 'https://www.linkedin.com/in/priyanka312/',
  github: 'https://github.com/Priyanka312',
  resume: '/resume.pdf'
};

export const skillDomains = [
  { id: 'ai', name: 'AI & Automation', color: '#fb923c', bg: 'rgba(251,146,60,0.09)', skills: ['Agentic AI', 'AI Agents', 'Claude Code', 'LLM Pipelines', 'Prompt Engineering', 'GenAI', 'Workflow Automation', 'n8n', 'Next.js'] },
  { id: 'data', name: 'Data & Engineering', color: '#60a5fa', bg: 'rgba(96,165,250,0.09)', skills: ['SQL', 'NoSQL', 'Python', 'R', 'Snowflake', 'dbt', 'Databricks', 'ETL', 'AWS', 'GCP', 'Azure', 'SAP BDC', 'Git'] },
  { id: 'bi', name: 'BI & Analytics', color: '#4ade80', bg: 'rgba(74,222,128,0.09)', skills: ['Tableau', 'Power BI', 'SAP Analytics Cloud', 'Excel', 'BI Dashboards', 'KPI Definition', 'A/B Testing', 'Funnel Analysis'] },
  { id: 'biz', name: 'Business & Strategy', color: '#facc15', bg: 'rgba(250,204,21,0.09)', skills: ['Requirements', 'Data Modeling', 'Data Governance', 'Roadmapping', 'Stakeholder Mgmt', 'Executive Reporting', 'Customer Journey', 'JIRA'] }
];

export const education = {
  school: 'Drexel University',
  logo: '/images/drexel.png', logoBg: '#07294E',
  degree: 'MS · Computer Engineering, minor in Business Analytics',
  when: '2023 – 2025',
  gpa: 'GPA 3.8',
  where: 'Philadelphia, PA',
  tags: ['Agentic AI', 'Research', 'Business Analytics']
};

// Work cards. In `points`, text between ** ** is highlighted.
export const jobs = [
  {
    co: 'SAP Americas', href: 'https://www.sap.com/', logo: '/images/sap.png', color: '#5B9BFF', type: 'Full-time',
    focus: 'Enterprise software · Software license & spend analytics',
    role: 'Business Intelligence Analyst', start: '2026-01', end: null, when: 'Jan 2026 – Present',
    stats: [['$25M', 'contract value saved'], ['10+ TB', 'license data reconciled'], ['99%', 'mapping accuracy'], ['2h → 5m', 'with my AI agent']],
    points: [
      'Reconciled **10+ TB of software purchase data across 2K+ licenses** with SQL, Python and Excel, reaching 99% mapping accuracy with portfolio managers and Flexera consultants',
      'Built **Tableau dashboards tracking total contract value** across the top 10 publishers for renewal planning, contributing to **$25M in contract value savings**',
      'Shipped an **AI agent with Claude Code, Python and Flexera** that validates software licenses and investigates data-quality issues, cutting analysis from **2 hours to 5 minutes**',
      'Automated KPI reporting in **SAP Analytics Cloud and Power BI**, reducing manual reporting effort by **30%**, and led an SAP Fiori app from requirements to UAT'
    ],
    tags: ['SQL', 'Python', 'Tableau', 'SAP Analytics Cloud', 'Power BI', 'Claude Code', 'AI Agents']
  },
  {
    co: 'Chipotle Mexican Grill', href: 'https://www.chipotle.com/', logo: '/images/chipotle.png', color: '#FF6B4A', type: 'Internship',
    focus: 'Restaurants · Digital ordering & e-commerce',
    role: 'BI Engineer Intern, Strategy & Operations', start: '2025-01', end: '2025-09', when: 'Jan 2025 – Sep 2025',
    stats: [['250+', 'U.S. locations'], ['15%', 'less funnel drop-off'], ['$480K', 'cost avoided']],
    points: [
      'Engineered **AWS (S3, Glue, Lambda) to Snowflake pipelines** for POS, refund and fulfillment data, powering Power BI reporting across **250+ U.S. locations**',
      'Analyzed the **digital ordering funnel**: cart abandonment, refunds and order profitability. Recommended a Family Meals strategy that helped cut drop-off by **15%** and avoid **$480K** in costs',
      'Ran **A/B and hypothesis tests** on promotions across customer segments to guide targeting and marketing budget'
    ],
    tags: ['Strategy', 'Operations', 'E-commerce', 'Customer Journey', 'Snowflake', 'AWS']
  },
  {
    co: 'Teradata', href: 'https://www.teradata.com/', logo: '/images/teradata.png', color: '#FF8A3D', type: 'Full-time',
    focus: 'B2B SaaS · Enterprise data platforms',
    role: 'Business Analyst', start: '2020-08', end: '2023-05', when: 'Aug 2020 – May 2023',
    stats: [['$1.2B', 'client project value'], ['$80M', 'renewal supported'], ['20 TB', 'storage reclaimed'], ['60 → 5m', 'query time']],
    points: [
      'Advised **B2B enterprise clients** on feasibility, data warehouse requirements and pricing for engagements worth **$1.2B** in project value',
      'Optimized a **100+ TB data warehouse**, reclaiming 20 TB of storage and contributing to an **$80M contract renewal**',
      'Designed **fact and dimension data models** and Power BI dashboards that benchmarked customer segments and surfaced upsell opportunities',
      'Delivered **WBR, MBR and QBR** reviews on capacity and KPIs that guided roadmaps and resource planning'
    ],
    tags: ['SaaS', 'B2B', 'Roadmapping', 'Data Modeling', 'Power BI', 'SQL']
  }
];

// "11 months", "2 yrs 10 mos" — worked out from the dates so "Present" stays current.
export function duration(start, end) {
  const [y1, m1] = start.split('-').map(Number);
  const now = new Date();
  const [y2, m2] = end ? end.split('-').map(Number) : [now.getFullYear(), now.getMonth() + 1];
  const months = (y2 - y1) * 12 + (m2 - m1) + (end ? 1 : 0);
  const y = Math.floor(months / 12), m = months % 12;
  if (!y) return `${m} month${m === 1 ? '' : 's'}`;
  return `${y} yr${y > 1 ? 's' : ''}${m ? ` ${m} mo${m > 1 ? 's' : ''}` : ''}`;
}

export const ships = [
  {
    slug: 'budgetiq', name: 'BudgetIQ', color: '#3DDC84', image: '/images/budgetiq.jpg',
    sub: 'Budget grocery cart with real Kroger prices',
    live: 'https://budgetiq-dynamite24.vercel.app', code: 'https://github.com/Priyanka312/budgetiq',
    points: ['Enter a list and a budget; it builds the cheapest cart from real Kroger prices.', 'Keeps to one store, and suggests a second only when that saves $3 or more.', 'Optional n8n workflow automates the run.'],
    tags: ['Next.js', 'Kroger API', 'n8n', 'Vercel']
  },
  {
    slug: 'tailorai', name: 'TailorAI', color: '#B57BFF', image: '/images/tailorai.jpg',
    sub: 'Truthful resume tailoring and job tracker',
    live: 'https://tailorai-dynamite24.vercel.app', code: 'https://github.com/Priyanka312/tailorai',
    points: ['Rewrites resume lines for a job posting without inventing anything.', 'Code checks every AI line for new numbers, names and claims.', 'Tracks applications and writes cover letters on demand.'],
    tags: ['Next.js', 'Groq LLM', 'Truth checks']
  },
  {
    slug: 'homewatch-ai', name: 'HomeWatch AI', color: '#2DD4BF', image: '/images/homewatch.jpg',
    sub: 'Talk to your home camera footage',
    live: 'https://homewatch-ai.vercel.app', code: 'https://github.com/Priyanka312/homewatch-ai',
    points: ['Ask what happened by voice or typing: “Did anyone take the package?”', 'Plain-English alert rules fire live, like “tell me if someone takes a package”.', 'Three agents: one watches, one answers, one double-checks the frames.'],
    tags: ['Agentic AI', 'Vision LLM', 'Voice', 'Next.js']
  },
  {
    slug: 'pribot', name: 'PriBot', color: '#5B9BFF', image: '/images/pribot.jpg',
    sub: 'AI assistant that talks in my voice',
    live: '#pribot', code: 'https://github.com/Priyanka312/pribot',
    points: ['Chat with me, or tap Call and talk to me in my own cloned voice.', 'Answers only from my resume and project facts.', 'Says so when it doesn’t know.'],
    tags: ['ElevenLabs Agents', 'Groq LLM', 'Voice cloning']
  }
];

// The only facts PriBot may use. Keep it true; PriBot will not go beyond it.
export function factSheet() {
  const lines = [
    `Name: ${person.fullName} (goes by ${person.name}). Based in ${person.location}.`,
    `Focus: ${person.tagline}. ${person.intro} ${person.keywords.join(', ')}. Experience at SAP, Chipotle and Teradata.`,
    `Contact: email ${person.email}, LinkedIn ${person.linkedin}, GitHub ${person.github}.`,
    `Education: ${education.degree}, ${education.school}, ${education.when}, ${education.gpa}.`,
    'Experience:'
  ];
  for (const j of jobs) {
    lines.push(`- ${j.role} at ${j.co} (${j.industry}), ${j.when}. ` + j.points.map((p) => p.join('')).join(' ') +
      ` Metrics: ${j.stats.map(([n, l]) => `${n} ${l}`).join(', ')}. Areas: ${j.tags.join(', ')}.`);
  }
  lines.push(
    '- More resume detail: at SAP, reconciled 10+ TB of license data with 99% mapping accuracy, Tableau total-contract-value dashboards contributed to $25M in savings, automated KPI reporting in SAC and Power BI (30% less manual effort), gathered SAP Fiori app requirements, and published on SAP Community.',
    '- At Chipotle: AWS S3, Glue and Lambda to Snowflake ETL for 250+ locations; funnel analysis cut drop-off 15% and avoided $480K in cost; KPI standardization; A/B testing.',
    '- At Teradata: advised on $1.2B in client engagements; reclaimed 20 TB supporting an $80M renewal; cut query time from 60 to 5 minutes; built WBR, MBR and QBR decks.',
    'Shipped projects:'
  );
  for (const s of ships) lines.push(`- ${s.name}: ${s.sub}. ${s.points.join(' ')} Built with ${s.tags.join(', ')}.${s.live.startsWith('http') ? ` Live: ${s.live}` : ''}`);
  for (const d of skillDomains) lines.push(`Skills, ${d.name}: ${d.skills.join(', ')}.`);
  return lines.join('\n');
}
