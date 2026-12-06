// Everything the site shows, and everything PriBot is allowed to know.
// Edit this one file to update the portfolio.

export const person = {
  name: 'Priyanka Silveri',
  fullName: 'Priyanka Nagesh Silveri',
  location: 'Philadelphia, PA',
  tagline: 'AI shipper · Business analyst',
  // Each line is [plain, gold] text.
  headline: [['I conceptualize and build', ''], ['', 'the right product'], ['for the right audience,', ''], ['respecting constraints and governance', '']],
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

// Each point is [before, highlighted, after].
export const jobs = [
  {
    co: 'SAP Americas', logo: '/images/sap.png', color: '#5B9BFF', type: 'FULL-TIME',
    role: 'BI Analyst', when: 'Jan 2026 – Present', industry: 'Enterprise software',
    stats: [['99%', 'mapping accuracy'], ['2h → 5m', 'with AI agent']],
    points: [
      ['Reconciled ', '10+ TB of license data', ' and built Tableau dashboards that fed cost decisions.'],
      ['Built an ', 'AI agent with Claude Code and Flexera', ' that cut a 2-hour task to 5 minutes.']
    ],
    tags: ['SQL', 'Power BI', 'Snowflake', 'SAP Analytics Cloud', 'AI Agents', 'Claude Code']
  },
  {
    co: 'Chipotle', logo: '/images/chipotle.png', color: '#FF6B4A', type: 'INTERNSHIP',
    role: 'BI Engineer Intern', when: 'Jan 2025 – Sep 2025', industry: 'Restaurants',
    stats: [['250+', 'locations'], ['15%', 'less drop-off']],
    points: [
      ['Built ', 'AWS to Snowflake pipelines', ' for 250+ restaurant locations.'],
      ['Mapped the ', 'customer journey', ' with funnel analysis and A/B tests.']
    ],
    tags: ['Strategy', 'Operations', 'E-commerce', 'Customer Journey']
  },
  {
    co: 'Teradata', logo: '/images/teradata.png', color: '#B57BFF', type: 'FULL-TIME',
    role: 'Business Analyst', when: 'Aug 2020 – May 2023', industry: 'Consulting',
    stats: [['20 TB', 'reclaimed'], ['60 → 5m', 'query time']],
    points: [
      ['Designed ', 'data models and Power BI dashboards', ' for B2B SaaS clients.'],
      ['Built ', 'WBR, MBR and QBR decks', ' that guided roadmaps.']
    ],
    tags: ['SaaS', 'B2B', 'Roadmapping', 'Data Modeling']
  }
];

export const ships = [
  {
    name: 'BudgetIQ', color: '#3DDC84', image: '/images/budgetiq.png',
    sub: 'Budget grocery cart with real Kroger prices',
    live: 'https://budgetiq-dynamite24.vercel.app', code: 'https://github.com/Priyanka312/budgetiq',
    points: ['Enter a list and a budget; it builds the cheapest cart from real Kroger prices.', 'Keeps to one store, and suggests a second only when that saves $3 or more.', 'Optional n8n workflow automates the run.'],
    tags: ['Next.js', 'Kroger API', 'n8n', 'Vercel']
  },
  {
    name: 'TailorAI', color: '#B57BFF', image: '/images/tailorai.png',
    sub: 'Truthful resume tailoring and job tracker',
    live: 'https://tailorai-dynamite24.vercel.app', code: 'https://github.com/Priyanka312/tailorai',
    points: ['Rewrites resume lines for a job posting without inventing anything.', 'Code checks every AI line for new numbers, names and claims.', 'Tracks applications and writes cover letters on demand.'],
    tags: ['Next.js', 'Groq LLM', 'Truth checks']
  },
  {
    name: 'PriBot', color: '#5B9BFF', image: null,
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
