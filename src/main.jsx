import React from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowUpRight, Mail, Download, MapPin, Sparkles,
  BrainCircuit, ServerCog, Cloud, Database, Layers3, Code2, Cpu, ExternalLink
} from 'lucide-react';
import './styles.css';


const LinkedinIcon = ({ size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    fill="currentColor"
    aria-hidden="true"
    focusable="false"
  >
    <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708C16 15.487 15.474 16 14.825 16H1.175C.526 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H2.542v7.225h2.401zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248-.822 0-1.359.54-1.359 1.248 0 .694.521 1.248 1.327 1.248h.016zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.004h.03V6.169H6.65c.03.678 0 7.225 0 7.225h2.001z" />
  </svg>
);

const GithubIcon = ({ size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    fill="currentColor"
    aria-hidden="true"
    focusable="false"
  >
    <path d="M8 0C3.58 0 0 3.64 0 8.13c0 3.59 2.29 6.64 5.47 7.72.4.08.55-.18.55-.39 0-.19-.01-.83-.01-1.5-2.01.38-2.53-.5-2.69-.96-.09-.23-.48-.96-.82-1.15-.28-.15-.68-.53-.01-.54.63-.01 1.08.59 1.23.83.72 1.23 1.87.88 2.33.67.07-.53.28-.88.51-1.08-1.78-.21-3.64-.91-3.64-4.02 0-.89.31-1.62.82-2.19-.08-.21-.36-1.04.08-2.16 0 0 .67-.22 2.2.84A7.4 7.4 0 0 1 8 3.98a7.5 7.5 0 0 1 2 .28c1.53-1.06 2.2-.84 2.2-.84.44 1.12.16 1.95.08 2.16.51.57.82 1.3.82 2.19 0 3.12-1.87 3.81-3.65 4.02.29.25.54.74.54 1.51 0 1.09-.01 1.97-.01 2.24 0 .22.15.47.55.39A8.02 8.02 0 0 0 16 8.13C16 3.64 12.42 0 8 0z" />
  </svg>
);

const stack = [
  'Python', 'Java', 'Spring Boot', 'Node.js', 'TypeScript', 'React',
  'LLMs', 'RAG', 'Agentic AI', 'Kubernetes', 'AWS', 'Docker',
  'PostgreSQL', 'MongoDB', 'Redis', 'Kafka', 'RabbitMQ'
];

const experience = [
  {
    role: 'Senior Software Engineer',
    company: 'Principal Financial Group',
    period: 'Sep 2025 — Present',
    location: 'Pune, India',
    highlights: [
      'Built production RAG and agentic systems over large internal knowledge bases, with evaluation, observability and guardrails.',
      'Engineered Java and Node.js microservices for high-volume financial and insurance workflows.',
      'Designed AWS-native infrastructure across EKS, S3, RDS, DynamoDB, SQS and IAM.'
    ]
  },
  {
    role: 'Application Development Lead (SDE-2)',
    company: 'Zeblok Computational',
    period: 'Jan 2023 — Sep 2025',
    location: 'Remote',
    highlights: [
      'Led engineering for AI-MicroCloud®, a Kubernetes-native MLOps platform for model deployment and distributed GPU workloads.',
      'Built model orchestration, autoscaling inference endpoints and multi-cloud provisioning across AKS, EKS and GCP.',
      'Implemented agentic AI workflows and distributed microservices with Node.js, TypeScript, React, Redis and RabbitMQ.'
    ]
  },
  {
    role: 'Associate Software Engineer',
    company: 'Think & Learn (BYJU’S)',
    period: 'Jun 2021 — Nov 2022',
    location: 'Bangalore, India',
    highlights: [
      'Migrated backend capabilities toward Spring Boot microservices.',
      'Worked on Kafka and Node.js pipelines processing large volumes of learning events.',
      'Built React component libraries and internal developer tooling.'
    ]
  }
];

const projects = [
  {
    eyebrow: 'Applied GenAI',
    title: 'Hybrid RAG Cybersecurity Assistant',
    description: 'A grounded retrieval system combining vector search and knowledge-graph retrieval with an LLM to answer cybersecurity questions with stronger context and lower hallucination risk.',
    tech: ['Python', 'ChromaDB', 'NetworkX', 'Phi-3', 'RAG'],
    icon: BrainCircuit
  },
  {
    eyebrow: 'NLP / NLU',
    title: 'Banking-Domain NLU Assistant',
    description: 'End-to-end NLU pipeline for banking queries covering intent classification, entity extraction and slot filling across core banking intents.',
    tech: ['Python', 'Transformers', 'Embeddings', 'NLU'],
    icon: Sparkles
  },
  {
    eyebrow: 'AI Platform Engineering',
    title: 'Kubernetes-Native AI/MLOps Platform',
    description: 'Cloud-native model orchestration and serving platform with GPU scheduling, autoscaling endpoints, distributed training and multi-cloud deployment patterns.',
    tech: ['Kubernetes', 'AWS', 'Azure', 'Node.js', 'React'],
    icon: Cpu
  }
];

const capabilities = [
  { icon: BrainCircuit, title: 'AI / GenAI', text: 'LLMs, RAG, agentic workflows, embeddings, vector databases, NLP/NLU, evaluation and model orchestration.' },
  { icon: ServerCog, title: 'Backend Systems', text: 'Java / Spring Boot, Node.js / TypeScript, REST APIs, microservices, async processing and distributed systems.' },
  { icon: Cloud, title: 'Cloud & Platform', text: 'AWS, Azure, Kubernetes, Docker, Helm, CI/CD, GPU scheduling and production platform engineering.' },
  { icon: Database, title: 'Data & Messaging', text: 'PostgreSQL, MongoDB, Redis, Kafka, RabbitMQ, caching, streaming and event-driven architectures.' }
];

function App() {
  return (
    <div className="site-shell">
      <div className="aurora aurora-one" />
      <div className="aurora aurora-two" />
      <header className="nav-wrap">
        <nav className="nav container">
          <a className="brand" href="#top">AB<span>.</span></a>
          <div className="nav-links">
            <a href="#work">Work</a>
            <a href="#experience">Experience</a>
            <a href="#about">About</a>
          </div>
          <a className="nav-cta" href="mailto:itsbhattakshay97@gmail.com">Let’s talk <ArrowUpRight size={15}/></a>
        </nav>
      </header>

      <main id="top">
        <section className="hero container">
          <div className="hero-copy">
            <div className="availability"><span className="pulse"/> Open to high-impact engineering roles</div>
            <p className="kicker">SENIOR SOFTWARE ENGINEER · AI/ML ENGINEER</p>
            <h1>I build <span>intelligent systems</span> that are engineered for production.</h1>
            <p className="hero-text">
              5+ years across AI/ML, backend engineering and cloud-native platforms. I work at the intersection of
              <strong> GenAI, Java, Node.js, distributed systems, AWS and Kubernetes</strong> — from LLM workflows to
              high-scale production services.
            </p>
            <div className="hero-actions">
              <a className="btn primary" href="#work">Explore my work <ArrowUpRight size={18}/></a>
              <a className="btn secondary" href="/Akshay_Bhatt_Resume.pdf" target="_blank">Resume <Download size={17}/></a>
            </div>
            <div className="social-row">
              <a href="https://www.linkedin.com/in/akshay-bhatt-390885157/" target="_blank" rel="noreferrer"><LinkedinIcon size={17}/> LinkedIn</a>
              <a href="https://github.com/akshaybhatt97" target="_blank" rel="noreferrer"><GithubIcon size={17}/> GitHub</a>
              <a href="mailto:itsbhattakshay97@gmail.com"><Mail size={17}/> Email</a>
            </div>
          </div>

          <div className="portrait-column">
            <div className="portrait-frame">
              <img src="/profile.png" alt="Akshay Bhatt" />
              <div className="portrait-fade"/>
              <div className="floating-card bottom-card">
                <MapPin size={18}/><span>Pune, India</span>
              </div>
            </div>
          </div>
        </section>

        <section className="metrics container">
          <div><strong>5+</strong><span>Years engineering</span></div>
          <div><strong>AI + SWE</strong><span>Hybrid profile</span></div>
          <div><strong>Cloud native</strong><span>AWS · Kubernetes</span></div>
          <div><strong>M.Tech AI/ML</strong><span>BITS Pilani</span></div>
        </section>

        <section id="about" className="section container">
          <div className="section-heading split-heading">
            <div>
              <p className="eyebrow">WHAT I BRING</p>
              <h2>Not just models. Not just APIs. <span>End-to-end systems.</span></h2>
            </div>
            <p>I bridge AI engineering and software engineering: model-aware enough to build useful AI systems, and systems-focused enough to make them reliable, observable and scalable.</p>
          </div>
          <div className="capability-grid">
            {capabilities.map(({icon: Icon, title, text}) => (
              <article className="capability-card" key={title}>
                <div className="icon-wrap"><Icon size={21}/></div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="work" className="section container">
          <div className="section-heading">
            <p className="eyebrow">SELECTED WORK</p>
            <h2>Engineering that connects <span>AI to outcomes.</span></h2>
          </div>
          <div className="projects-grid">
            {projects.map(({eyebrow, title, description, tech, icon: Icon}, i) => (
              <article className={`project-card project-${i+1}`} key={title}>
                <div className="project-top">
                  <div className="project-icon"><Icon size={24}/></div>
                  <span className="project-index">0{i+1}</span>
                </div>
                <p className="mini-eyebrow">{eyebrow}</p>
                <h3>{title}</h3>
                <p className="project-description">{description}</p>
                <div className="tags">{tech.map(t => <span key={t}>{t}</span>)}</div>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="section container experience-section">
          <div className="section-heading">
            <p className="eyebrow">EXPERIENCE</p>
            <h2>From product engineering to <span>AI platforms.</span></h2>
          </div>
          <div className="timeline">
            {experience.map((item, idx) => (
              <article className="timeline-item" key={item.company}>
                <div className="timeline-marker"><span>{String(idx+1).padStart(2,'0')}</span></div>
                <div className="timeline-content">
                  <div className="role-header">
                    <div>
                      <h3>{item.role}</h3>
                      <p className="company">{item.company}</p>
                    </div>
                    <div className="role-meta">{item.period}<br/><span>{item.location}</span></div>
                  </div>
                  <ul>{item.highlights.map(h => <li key={h}>{h}</li>)}</ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section container">
          <div className="stack-panel">
            <div className="stack-copy">
              <p className="eyebrow">TOOLKIT</p>
              <h2>Built across the <span>full stack.</span></h2>
              <p>AI, backend, frontend and infrastructure — selected around the problem, not around a single framework.</p>
            </div>
            <div className="stack-cloud">{stack.map(s => <span key={s}>{s}</span>)}</div>
          </div>
        </section>

        <section className="section container education-grid">
          <div className="edu-card">
            <Layers3 size={24}/>
            <p className="eyebrow">EDUCATION</p>
            <h3>M.Tech in Artificial Intelligence & Machine Learning</h3>
            <p>BITS Pilani · 2025 — 2027</p>
          </div>
          <div className="edu-card">
            <Code2 size={24}/>
            <p className="eyebrow">FOUNDATION</p>
            <h3>B.Tech in Electronics & Communication Engineering</h3>
            <p>GBPIET · 2015 — 2019</p>
          </div>
        </section>

        <section className="cta-section container">
          <div className="cta-card">
            <p className="eyebrow">NEXT CHAPTER</p>
            <h2>Building something ambitious in AI or software?</h2>
            <p>I’m interested in senior engineering roles where AI, backend systems and platform engineering come together to solve meaningful problems at scale.</p>
            <div className="cta-actions">
              <a className="btn primary" href="mailto:itsbhattakshay97@gmail.com">Start a conversation <Mail size={17}/></a>
              <a className="btn secondary" href="https://github.com/akshaybhatt97" target="_blank" rel="noreferrer">View GitHub <GithubIcon size={17}/></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer container">
        <div><strong>Akshay Bhatt</strong><span>AI Engineer · Senior Software Engineer</span></div>
        <p>© 2026 · Built for the next high-impact opportunity.</p>
      </footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
