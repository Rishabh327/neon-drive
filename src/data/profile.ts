/**
 * ─────────────────────────────────────────────────────────────
 *  EDIT ME — everything personal on the site comes from here
 *  (plus projects.ts). No 3D code needs to change.
 * ─────────────────────────────────────────────────────────────
 */

export const PROFILE = {
  name: 'Rishabh Jalori',
  firstName: 'Rishabh',
  role: 'Full-Stack Developer · Information Science & Engineering student',
  tagline: 'Full-Stack Developer · Building things that move',
  location: 'Mysuru, India',

  links: {
    github: 'https://github.com/Rishabh327',
    email: 'rishabh.jalori37@gmail.com' as string | null,
    linkedin: 'https://www.linkedin.com/in/rishabh-jalori' as string | null,
    /** file in /public */
    resume: '/Rishabh_Jalori_Resume.pdf' as string | null,
  },

  /** Formspree form id (formspree.io/f/<id>). The contact form posts here. */
  formspreeId: 'meokbvld' as string | null,

  /** Canonical site URL — set VITE_SITE_URL at build time (see vite.config.ts). */
  siteUrl: import.meta.env.VITE_SITE_URL as string,

  /** Short bio used for SEO description + JSON-LD. */
  summary:
    'Final-year Information Science & Engineering student at NIE Mysuru (graduating 2027) who builds and deploys full-stack and AI-powered web apps using React, Node.js, Flask, MongoDB/MySQL and the Gemini API.',
}

/** The billboards along the road (About beat). Short, punchy — they're read at speed. */
export interface Billboard {
  kicker: string
  title: string
  line: string
  /** neon accent */
  color: 'magenta' | 'cyan' | 'violet' | 'acid'
}

export const BILLBOARDS: Billboard[] = [
  { kicker: 'EDUCATION', title: 'NIE MYSURU', line: 'The National Institute of Engineering', color: 'cyan' },
  { kicker: 'CLASS OF', title: "ISE '27", line: 'B.E. Information Science & Engineering', color: 'magenta' },
  { kicker: 'EXPERIENCE', title: 'SAASKART', line: 'Associate Full Stack Developer · Jul–Aug 2025', color: 'violet' },
  { kicker: 'LEADERSHIP', title: 'GEEKSFORGEEKS', line: 'Campus Ambassador · Jan–Jul 2026', color: 'cyan' },
  { kicker: 'CERTIFIED', title: 'GOOGLE CLOUD', line: '8 Skill Badges · Kubernetes · BigQuery · Cloud Run', color: 'magenta' },
  { kicker: 'NEXT EXIT', title: 'AI · ML · DATA', line: 'Aiming for graduate studies in Germany', color: 'acid' },
]

/**
 * Skills HUD. Tiers, never fake percentages:
 *   3 = Daily driver · 2 = Comfortable · 1 = Exploring
 * Items follow the resume's Technical Skills; tiers are a judgement call — adjust to taste.
 */
export type Tier = 1 | 2 | 3
export const TIER_LABEL: Record<Tier, string> = { 3: 'Daily driver', 2: 'Comfortable', 1: 'Exploring' }

export interface SkillGroup {
  id: string
  label: string
  items: { name: string; tier: Tier }[]
}

export const SKILLS: SkillGroup[] = [
  {
    id: 'languages',
    label: 'Languages',
    items: [
      { name: 'Python', tier: 3 },
      { name: 'JavaScript', tier: 3 },
      { name: 'TypeScript', tier: 2 },
      { name: 'SQL', tier: 3 },
      { name: 'Java', tier: 2 },
      { name: 'C', tier: 2 },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    items: [
      { name: 'React', tier: 3 },
      { name: 'Tailwind CSS', tier: 3 },
      { name: 'HTML / CSS', tier: 3 },
      { name: 'Next.js', tier: 1 },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    items: [
      { name: 'Node.js / Express', tier: 3 },
      { name: 'REST APIs', tier: 3 },
      { name: 'Flask', tier: 2 },
      { name: 'Socket.io', tier: 2 },
      { name: 'JWT / OAuth', tier: 2 },
    ],
  },
  {
    id: 'data',
    label: 'Databases',
    items: [
      { name: 'MongoDB', tier: 3 },
      { name: 'MySQL', tier: 3 },
      { name: 'Firebase Firestore', tier: 1 },
    ],
  },
  {
    id: 'ml',
    label: 'AI · Data',
    items: [
      { name: 'Gemini API', tier: 2 },
      { name: 'scikit-learn', tier: 2 },
      { name: 'pandas / NumPy', tier: 2 },
      { name: 'Streamlit', tier: 2 },
      { name: 'Plotly', tier: 2 },
    ],
  },
  {
    id: 'tools',
    label: 'Cloud · Tools',
    items: [
      { name: 'Git & GitHub', tier: 3 },
      { name: 'Vercel', tier: 2 },
      { name: 'pytest', tier: 2 },
      { name: 'Google Cloud', tier: 1 },
      { name: 'Linux', tier: 1 },
    ],
  },
]

/**
 * Regenerative-braking demo (70–78%). Physics is computed live from these;
 * numbers are illustrative of the method, not results from the project.
 */
export const REGEN = {
  massKg: 1650,
  brakeFromKmh: 80,
  /** fraction of kinetic energy returned to the pack with regen on */
  efficiency: 0.65,
  packKWh: 60,
  startSoC: 0.62,
  repo: 'ev-regen-twin',
}
