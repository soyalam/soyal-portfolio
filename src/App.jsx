import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, MapPin, Download,
  Code2, Database, BrainCircuit, TestTube2, Layers3, BriefcaseBusiness,
  Menu, X, ExternalLink, Terminal, Server, BarChart3, GraduationCap
} from 'lucide-react'

const profile = {
  name: 'Soyal Abraham Mathew',
  headline: 'Software Engineer · Python Developer · IT Professional',
  location: 'Kerala, India',
  email: 'soyalam750@gmail.com',
  linkedin: 'https://www.linkedin.com/in/soyal750/',
  github: 'https://github.com/soyalam',
}

const projects = [
  {
    number: '01',
    name: 'StayPulse AI',
    type: 'Full-stack · Analytics',
    description: 'A hospitality analytics application combining a React dashboard with a Python API and structured data storage to surface operational insights.',
    stack: ['React', 'Vite', 'FastAPI', 'SQLite', 'SQLAlchemy', 'Recharts'],
    href: 'https://github.com/soyalam/StayPulse-AI',
    icon: BarChart3,
    visual: 'chart',
  },
  {
    number: '02',
    name: 'EduLedger Sentinel',
    type: 'Python · Data quality',
    description: 'A Streamlit reconciliation tool that compares records, identifies matched entries and highlights exceptions for review. Includes automated tests.',
    stack: ['Python', 'Streamlit', 'Pandas', 'Pytest'],
    href: 'https://github.com/soyalam/EduLedger-Sentinel',
    icon: Database,
    visual: 'ledger',
  },
]

const skillGroups = [
  { icon: Code2, title: 'Programming', items: ['Python', 'Java', 'C / C++', 'JavaScript', 'SQL'] },
  { icon: Server, title: 'Backend & APIs', items: ['Django', 'Flask', 'FastAPI', 'REST APIs', 'SQLAlchemy'] },
  { icon: Layers3, title: 'Frontend', items: ['React', 'HTML', 'CSS', 'Vite', 'Axios'] },
  { icon: TestTube2, title: 'QA & Testing', items: ['Manual Testing', 'Regression Testing', 'API Testing', 'Test Cases', 'Defect Tracking'] },
  { icon: Database, title: 'Data & Analytics', items: ['MySQL', 'SQLite', 'Pandas', 'NumPy', 'Power BI', 'Excel'] },
  { icon: BrainCircuit, title: 'Tools & Practices', items: ['Git / GitHub', 'Pytest', 'Google Sheets', 'Agile collaboration', 'Basic RCA'] },
]

const experience = [
  {
    role: 'Online Operations — Application Support & QA Involvement',
    company: 'Indian Institute of Commerce Lakshya',
    period: 'Apr 2025 — Oct 2026',
    location: 'Bengaluru, India',
    points: [
      'Supported LMS and web applications used by 600+ users, helping maintain reliable day-to-day operations.',
      'Created and executed manual test cases and regression checks; tracked defects through resolution.',
      'Validated application and operational data using Excel, Google Sheets and SQL.',
      'Contributed to basic root-cause analysis, SLA-focused issue resolution and Power BI reporting.',
      'Worked with web-based tools and Apps Script solutions, including a personalized grade-viewing application.'
    ]
  },
  {
    role: 'Python Developer Intern',
    company: 'FuturaLabs',
    period: 'May 2024 — Aug 2024',
    location: 'Calicut, India',
    points: [
      'Worked with Python and web frameworks including Django and Flask.',
      'Used Pandas, NumPy and Scikit-learn in data processing and machine-learning workflows.',
      'Collaborated on development tasks, code reviews and technical knowledge-sharing sessions.'
    ]
  }
]

const education = [
  { degree: 'Master of Computer Applications (MCA)', school: 'Lovely Professional University', period: '2022 — 2024', score: 'CGPA: 6.63 / 10' },
  { degree: 'Bachelor of Computer Applications (BCA)', school: 'Saintgits College of Applied Sciences', period: '2019 — 2022', score: 'CGPA: 6.24 / 10' },
]

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } }
}

function SectionHeading({ eyebrow, title, description }) {
  return <motion.div className="section-heading" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }}>
    <span className="eyebrow">{eyebrow}</span>
    <h2>{title}</h2>
    {description && <p>{description}</p>}
  </motion.div>
}

function Header() {
  const [open, setOpen] = useState(false)
  const links = [['About', '#about'], ['Skills', '#skills'], ['Experience', '#experience'], ['Projects', '#projects'], ['Contact', '#contact']]
  return <header className="site-header">
    <a className="brand" href="#home"><span className="brand-mark">S.</span><span>SOYAL<span className="brand-dot">/</span>DEV</span></a>
    <button className="mobile-menu" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    <nav className={open ? 'nav open' : 'nav'}>
      {links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}
      <a className="nav-cta" href="/Soyal_Abraham_Mathew_Resume.pdf" download><Download size={15} /> Resume</a>
    </nav>
  </header>
}

function ProjectVisual({ type }) {
  if (type === 'chart') return <div className="project-visual chart-visual">
    <div className="visual-top"><span>OVERVIEW / LIVE DATA</span><span className="live-dot">● ACTIVE</span></div>
    <div className="chart-stat"><strong>Insights</strong><span>Operational analytics</span></div>
    <div className="bars">{[34, 54, 43, 75, 60, 88, 68, 96, 72, 84, 58, 76].map((h, i) => <i key={i} style={{ height: `${h}%`, animationDelay: `${i * 45}ms` }} />)}</div>
    <div className="chart-foot"><span>DATA PIPELINE</span><span>REACT × FASTAPI</span></div>
  </div>
  return <div className="project-visual ledger-visual">
    <div className="visual-top"><span>RECONCILIATION / REPORT</span><span className="live-dot">● VERIFIED</span></div>
    <div className="ledger-title">Record validation</div>
    <div className="ledger-row"><span>Reference</span><span>Status</span></div>
    {['TXN-2048', 'TXN-2051', 'TXN-2056', 'TXN-2062'].map((v, i) => <div className="ledger-row" key={v}><span>{v}</span><b className={i === 2 ? 'exception' : 'matched'}>{i === 2 ? 'EXCEPTION' : 'MATCHED'}</b></div>)}
    <div className="chart-foot"><span>PYTHON / STREAMLIT</span><span>PYTEST</span></div>
  </div>
}

function App() {
  return <div className="app-shell">
    <div className="noise" />
    <Header />
    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <motion.div className="availability" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .2 }}><span /> OPEN TO OPPORTUNITIES <span className="availability-line" /></motion.div>
          <motion.p className="hero-intro" initial="hidden" animate="visible" variants={reveal}>Hello, I'm</motion.p>
          <motion.h1 initial="hidden" animate="visible" variants={reveal} transition={{ delay: .08 }}><span>Soyal Abraham</span><br /><em>Mathew.</em></motion.h1>
          <motion.h2 initial="hidden" animate="visible" variants={reveal} transition={{ delay: .16 }}>{profile.headline}</motion.h2>
          <motion.p className="hero-description" initial="hidden" animate="visible" variants={reveal} transition={{ delay: .24 }}>I build practical software, support reliable applications and turn data into useful insights. Explore my work across development, quality engineering and IT operations.</motion.p>
          <motion.div className="hero-actions" initial="hidden" animate="visible" variants={reveal} transition={{ delay: .32 }}>
            <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
            <a className="button button-ghost" href="/Soyal_Abraham_Mathew_Resume.pdf" download><Download size={16} /> Download CV</a>
          </motion.div>
          <motion.div className="hero-meta" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .5 }}><span><MapPin size={14} /> {profile.location}</span><span className="meta-separator">/</span><span>MCA · 1.5+ years experience</span></motion.div>
        </div>
        <motion.div className="hero-art" initial={{ opacity: 0, scale: .92, rotate: 2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: .8, delay: .2 }}>
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="code-window">
            <div className="window-bar"><div><i /><i /><i /></div><span>soyal.py</span><span className="window-lock">●</span></div>
            <div className="code-body">
              <div className="code-line"><span>01</span><code><b>class</b> <em>SoftwareEngineer</em>:</code></div>
              <div className="code-line"><span>02</span><code>&nbsp;&nbsp;<b>def</b> <em>build</em>(self):</code></div>
              <div className="code-line"><span>03</span><code>&nbsp;&nbsp;&nbsp;&nbsp;skills = [</code></div>
              <div className="code-line"><span>04</span><code>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<i>"Python"</i>, <i>"SQL"</i>,</code></div>
              <div className="code-line"><span>05</span><code>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<i>"React"</i>, <i>"QA"</i>,</code></div>
              <div className="code-line"><span>06</span><code>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<i>"Problem Solving"</i></code></div>
              <div className="code-line"><span>07</span><code>&nbsp;&nbsp;&nbsp;&nbsp;]</code></div>
              <div className="code-line"><span>08</span><code>&nbsp;&nbsp;&nbsp;&nbsp;<b>return</b> <em>impact</em>(skills)</code></div>
              <div className="code-cursor">▍</div>
            </div>
            <div className="window-footer"><span><span className="tiny-green" /> READY TO BUILD</span><span>UTF-8 · PYTHON</span></div>
          </div>
          <div className="floating-chip chip-python"><span>Py</span> Python</div>
          <div className="floating-chip chip-api"><Terminal size={15} /> API / Backend</div>
          <div className="hero-index">PORTFOLIO — 2026</div>
        </motion.div>
        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
      </section>

      <section className="about section-wrap section-pad" id="about">
        <SectionHeading eyebrow="01 / ABOUT" title="Curious by nature. Practical by design." description="A cross-functional IT professional who enjoys solving problems from the code layer to the user experience." />
        <div className="about-grid">
          <motion.div className="about-main" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <p className="lead">I’m an MCA graduate with <strong>1.5 years of professional experience</strong> spanning application support, software testing, data validation and web application operations.</p>
            <p>My experience includes supporting LMS and web platforms, validating data, executing functional and regression tests, and collaborating on practical software solutions. I also bring hands-on Python development exposure through my internship and personal projects.</p>
            <p>I’m interested in opportunities across software engineering, Python/backend development, QA, application support, data and IT operations—where I can keep learning and contribute to dependable products.</p>
            <a className="text-link" href={profile.linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn <ArrowUpRight size={15} /></a>
          </motion.div>
          <motion.div className="stats-grid" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <div className="stat-card"><strong>1.5+</strong><span>Years professional experience</span></div>
            <div className="stat-card"><strong>600+</strong><span>Users supported across platforms</span></div>
            <div className="stat-card"><strong>02</strong><span>Featured personal projects</span></div>
            <div className="stat-card"><strong>MCA</strong><span>Computer Applications</span></div>
          </motion.div>
        </div>
      </section>

      <section className="skills section-wrap section-pad" id="skills">
        <SectionHeading eyebrow="02 / TOOLKIT" title="Skills & capabilities" description="A versatile toolkit across development, testing, data and application operations." />
        <div className="skills-grid">
          {skillGroups.map((group, i) => <motion.div className="skill-card" key={group.title} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: i * .05 }}>
            <div className="skill-icon"><group.icon size={19} /></div><h3>{group.title}</h3>
            <div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div>
          </motion.div>)}
        </div>
      </section>

      <section className="experience section-wrap section-pad" id="experience">
        <SectionHeading eyebrow="03 / EXPERIENCE" title="Where I’ve made a difference" description="Professional experience across application operations and Python development." />
        <div className="timeline">
          {experience.map((job, i) => <motion.article className="timeline-item" key={job.company} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <div className="timeline-marker">{i === 0 ? <BriefcaseBusiness size={17} /> : <Code2 size={17} />}</div>
            <div className="timeline-content">
              <div className="job-top"><div><span className="eyebrow">{job.period}</span><h3>{job.role}</h3><h4>{job.company}</h4></div><span className="job-location"><MapPin size={13} />{job.location}</span></div>
              <ul>{job.points.map(point => <li key={point}>{point}</li>)}</ul>
            </div>
          </motion.article>)}
        </div>
      </section>

      <section className="projects section-wrap section-pad" id="projects">
        <SectionHeading eyebrow="04 / SELECTED WORK" title="Projects with a purpose." description="A closer look at practical applications built around analytics, automation and data quality." />
        <div className="projects-grid">
          {projects.map((project, i) => <motion.article className="project-card" key={project.name} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: i * .12 }}>
            <div className="project-card-top"><span className="project-number">{project.number} / FEATURED PROJECT</span><a href={project.href} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} on GitHub`}><Github size={19} /></a></div>
            <ProjectVisual type={project.visual} />
            <div className="project-info"><span className="eyebrow">{project.type}</span><h3>{project.name}</h3><p>{project.description}</p>
              <div className="project-stack">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
              <a className="project-link" href={project.href} target="_blank" rel="noreferrer">View source on GitHub <ArrowUpRight size={16} /></a>
            </div>
          </motion.article>)}
        </div>
        <div className="github-more"><span>More code and experiments</span><a className="text-link" href={profile.github} target="_blank" rel="noreferrer">Explore GitHub <ExternalLink size={14} /></a></div>
      </section>

      <section className="education section-wrap section-pad">
        <SectionHeading eyebrow="05 / EDUCATION" title="Learning is part of the process." />
        <div className="education-list">
          {education.map((item, i) => <motion.div className="education-item" key={item.degree} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <div className="education-icon"><GraduationCap size={20} /></div><div className="education-details"><h3>{item.degree}</h3><p>{item.school}</p></div><div className="education-meta"><span>{item.period}</span><strong>{item.score}</strong></div>
          </motion.div>)}
        </div>
        <p className="training-note"><span className="note-dot" /> Currently pursuing SAP S/4HANA FICO training — ongoing.</p>
      </section>

      <section className="contact section-wrap section-pad" id="contact">
        <motion.div className="contact-panel" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <span className="eyebrow">06 / LET’S CONNECT</span>
          <h2>Have a role or project<br /><em>in mind?</em></h2>
          <p>I’m open to exploring opportunities across software development, QA, application support, data and IT operations. Let’s talk.</p>
          <a className="button button-primary contact-button" href={`mailto:${profile.email}?subject=Opportunity%20for%20Soyal`}>Say hello <Mail size={17} /></a>
          <div className="contact-links">
            <a href={`mailto:${profile.email}`}><Mail size={17} /><span>{profile.email}</span><ArrowUpRight size={14} /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /><span>LinkedIn profile</span><ArrowUpRight size={14} /></a>
            <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17} /><span>GitHub repositories</span><ArrowUpRight size={14} /></a>
          </div>
        </motion.div>
      </section>
    </main>
    <footer className="footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">S.</span><span>SOYAL<span className="brand-dot">/</span>DEV</span></a><span>Designed & built with purpose · © {new Date().getFullYear()} Soyal Abraham Mathew</span><a href="#home" className="back-top">BACK TO TOP ↑</a></footer>
  </div>
}

export default App
