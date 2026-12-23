// All site content lives here. Edit this file to update the portfolio.
export const me = {
  name: 'Mahesh Sharma',
  email: 'maheshsharma14051@gmail.com',
  phone: '+91-8003200269',
  city: 'Mumbai, India',
  github: 'Mahesh3317',
  linkedin: 'https://www.linkedin.com/in/mahesh-sharma-49200628a/',
  resume: '/Mahesh-Sharma-Resume.pdf',
};

export const highlights = [
  { label: 'Experience', title: '2+ Years', text: 'Production web apps since May 2024' },
  { label: 'Current role', title: 'Central Chinmaya Mission', text: 'Full Stack Developer, Mumbai' },
  { label: 'Platforms', title: 'Zoho Creator & CRM', text: 'Deluge scripting, WATI WhatsApp' },
  { label: 'Live product', title: 'AlphaTradeAI.in', text: 'Trading journal & market analytics' },
];

export const stack = [
  ['Frontend', 'JavaScript', 'React.js', 'Next.js', 'Angular (Basics)', 'Tailwind CSS'],
  ['Backend', 'Node.js', 'Express.js', 'Java', 'Spring Boot', 'Python', 'FastAPI'],
  ['Database', 'MySQL', 'Oracle SQL', 'PostgreSQL', 'MongoDB', 'Hibernate', 'JDBC'],
  ['CMS & APIs', 'Strapi', 'Contentful', 'REST APIs', 'JWT', 'RBAC'],
  ['Cloud & Tools', 'Git', 'GitHub Actions', 'Docker (Basics)', 'AWS (Basics)', 'Linux', 'Nginx', 'Vercel', 'Netlify'],
  ['Zoho & AI', 'Zoho Creator', 'Zoho CRM', 'Deluge', 'WATI', 'Prompt Engineering'],
];

export type Project = { title: string; file: string; text: string; tags: string[]; live?: string; shot?: string };
export const projects: Project[] = [
  { title: 'AlphaTradeAI', file: 'AlphaTradeAI.tsx', live: 'https://alphatradeai.in', shot: '/shots/alphatradeai.jpg',
    text: 'Full-stack web app for F&O traders: trade journal, P&L analytics, option chain, heatmaps, IPO tracker and a live index ticker. Self-hosted on an Ubuntu cloud server.',
    tags: ['Next.js', 'FastAPI', 'PostgreSQL', 'Nginx', 'Oracle Cloud'] },
  { title: 'Chinmaya Mission Official Website', file: 'ChinmayaMission.tsx', live: 'https://www.chinmayamission.com', shot: '/shots/chinmaya.jpg',
    text: 'High-traffic, SEO-optimised public website serving global users, with Strapi CMS so admins manage content without developers.',
    tags: ['Next.js', 'React.js', 'Node.js', 'Strapi', 'Vercel'] },
  { title: 'Chinmaya Mission Gurukul', file: 'Gurukul.tsx',
    text: 'Role-based educational platform with event scheduling, e-library, timetable, reminders and real-time chat for students, teachers and senate members.',
    tags: ['Next.js', 'Express.js', 'MongoDB', 'JWT', 'RBAC'] },
  { title: 'POS Sales Tracker', file: 'PosDashboard.js',
    text: 'Centre-wise and book-wise sales tracking across multiple centres, with real-time dashboards, exportable reports and automated stock.',
    tags: ['React.js', 'Node.js', 'Express.js', 'MySQL'] },
  { title: 'Zoho CRM & Automation', file: 'Automation.dg',
    text: 'Zoho Creator apps with Deluge workflow automation, and a WATI WhatsApp chatbot synced with CRM data.',
    tags: ['Zoho Creator', 'Zoho CRM', 'Deluge', 'WATI'] },
];

export const milestones = [
  { when: 'May 2024 - Present', title: 'Full Stack Developer, Central Chinmaya Mission Trust', text: 'Leading the official website, REST APIs with RBAC, CMS integrations, Zoho apps and CI/CD releases. Mentoring junior developers.' },
  { when: '2019 - 2022', title: 'BCA, Jai Narain Vyas University', text: 'Jodhpur, Rajasthan - 67%' },
  { when: '2018 - 2019', title: 'HSC, Apex Public School', text: 'Jodhpur, Rajasthan - 80%' },
  { when: '2016 - 2017', title: 'SSC, Prerana Public School', text: 'Jodhpur, Rajasthan - 82%' },
];

// To show a real certificate scan: put the file in public/certs and set image: '/certs/name.jpg'
export const certificates: { title: string; by: string; text: string; image?: string }[] = [
  { title: 'Full Stack Java Development', by: 'Qspiders, Pune', text: 'Core Java, JDBC, Hibernate, Spring Boot, SQL, HTML, CSS, JavaScript' },
  { title: 'Advanced Prompt Engineering with ChatGPT', by: 'upGrad', text: 'Prompt engineering, AI communication design, NLP for LLMs' },
];

// Add your own photos here (put files in public/shots).
export const gallery = [
  { src: '/shots/alphatradeai.jpg', title: 'AlphaTradeAI Home' },
  { src: '/shots/optionchain.jpg', title: 'Live Option Chain' },
  { src: '/shots/heatmap.jpg', title: 'Market Heatmap' },
  { src: '/shots/ipo.jpg', title: 'IPO Tracker' },
  { src: '/shots/chinmaya.jpg', title: 'Chinmaya Mission Website' },
];
