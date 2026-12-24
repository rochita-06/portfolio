const gh = 'https://github.com/rochita-06';
export const contact = {
  email: 'rochitagude@gmail.com',
  phone: '+91-8331097889',
  github: gh,
  linkedin: 'https://www.linkedin.com/in/rochita-gude/',
  resume: '/Rochita_Gude_Resume.pdf',
};
export const projects = [
  {
    title: 'Marine Intelligence',
    subtitle: 'AI-powered marine analytics & decision support',
    year: '2026',
    summary: 'An AI-driven marine intelligence platform bringing together oceanographic, meteorological, satellite and geospatial data to surface actionable environmental and maritime safety insights.',
    proof: 'Interactive geospatial dashboards · Risk assessment · Predictive analytics',
    tech: ['Data analytics', 'Artificial intelligence', 'Geospatial visualization', 'Web development'],
    repo: `${gh}/marine-intelligence`,
  },
  {
    title: 'SleepSense',
    subtitle: 'AI productivity & fatigue monitoring',
    year: '2025',
    summary: 'A full-stack productivity platform combining webcam-based fatigue detection with focus tools, activity insights and accessible voice features.',
    proof: '7 integrated features · MediaPipe monitoring · Focus, active & idle-time analytics',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'MediaPipe', 'Node.js', 'PostgreSQL', 'Vite'],
    repo: `${gh}/SleepSense`,
  },
  {
    title: 'Mahishmati Archives',
    subtitle: 'RAG evaluation harness',
    year: '2026',
    summary: 'A retrieval evaluation workbench comparing dense vector search with hybrid BM25 + dense retrieval using Reciprocal Rank Fusion.',
    proof: '20 QA pairs · 4 LLM-as-a-Judge measures · Used by 15+ data analysts weekly',
    tech: ['Python', 'ChromaDB', 'BM25', 'FastAPI', 'Streamlit', 'SQLite', 'Plotly'],
    repo: `${gh}/RAG-Evaluation-Harness`,
  },
];
export const skills = [
  { category: 'Programming languages', items: ['C', 'C++', 'Python', 'Java', 'JavaScript', 'SQL'] },
  { category: 'Web development', items: ['HTML', 'CSS', 'React.js', 'Node.js', 'Express.js', 'REST APIs', 'TypeScript', 'Tailwind CSS', 'Vite'] },
  { category: 'Databases', items: ['MySQL', 'MongoDB', 'PostgreSQL'] },
  { category: 'AI / machine learning', items: ['Agentic AI'] },
  { category: 'Core computer science', items: ['OOP', 'Data Structures & Algorithms', 'DBMS', 'Software Engineering'] },
  { category: 'Tools', items: ['Git', 'GitHub', 'Docker', 'Vercel', 'Figma'] },
];
export const education = [
  {
    institution: 'VNR Vignana Jyothi Institute of Engineering and Technology',
    program: 'B.Tech · Computer Science and Engineering (Data Science)',
    period: '2024 – Present',
    score: '8.64 / 10',
  },
  {
    institution: 'Narayana Junior College',
    program: 'Intermediate',
    period: '2022 – 2024',
    score: '9.73',
  },
  {
    institution: 'Narayana High School',
    program: 'Secondary School',
    period: '2022',
    score: '9.8',
  },
];
export const certifications = [
  {
    name: 'Internship in Generative AI, Prompt Engineering & ChatGPT Interaction Engineering',
    issuer: 'Blackbucks Education',
    period: 'Dec 2025 – Mar 2026',
  },
  {
    name: 'Introduction to Internet of Things',
    issuer: 'NPTEL Elite · 82%',
    period: 'Jul – Oct 2026',
  },
  {
    name: 'The Joy of Computing using Python',
    issuer: 'NPTEL Elite · 86%',
    period: 'Jan – Apr 2026',
  },
];
export const activities = [
  'Active member of Candleves Club, contributing to event planning and on-ground coordination.',
  'Supported Student Orientation 2025, Swagatham Krishna 2025, Miracle of Mind 2025, Sports Fest 2026 and TEDxVNRVJIET',
];
export const achievement = {
  title: '1st Place · Build with RAG',
  detail: 'Recognized by CSI, VNR VJIET for the RAG Evaluation Harness, built as part of Team Titan.',
  year: '2026',
};
