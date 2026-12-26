import { track } from "../analytics"
import { OrganizationLogo } from './OrganizationLogo'

const roles = [
  {
    title: 'Software Engineer, AI & Systems',
    logo: 'spiralyze' as const,
    place: 'Spiralyze · Jun 2023 – Aug 2026',
    items: [
      ['A/B outcome prediction', 'Combined screenshot features, OCR text embeddings, and page metadata in a Siamese network. The system reached 65% accuracy against a 46% human benchmark.'],
      ['Enterprise search', 'Replaced intranet search with a retrieval-augmented generation pipeline that grounded answers in internal documents, articles, and videos.'],
      ['Visual search', 'Embedded 50,000+ webpage screenshots so designers could find references by visual similarity.'],
      ['SpiralFolio', 'Turned meeting transcripts and Slack messages into a searchable record of goals, concerns, deliverables, and action items for 50+ clients.'],
      ['SpiralStudio', 'Built a browser extension that generated and injected A/B variants into live pages from templates, reference images, and prompts, saving days of design correspondence.'],
      ['LLM applications', 'Generated copy from brand guidelines and historical examples, curated testimonials, and audited designs for conversion and guideline compliance.'],
    ],
  },
  {
    title: 'Software Development Intern',
    logo: 'spiralyze' as const,
    place: 'Spiralyze · Jul – Dec 2022',
    items: [
      ['Experiment setup', 'Connected roadmap data to Figma, Asana, and Google Slides to generate files, tasks, and decks. Adoption reached 98–100%, saving about five hours per A/B test.'],
      ['Design handoff', 'Built a Figma plugin that uploaded assets to Cloudinary and posted links on the corresponding design nodes, saving about three hours per experiment.'],
      ['Cloud backups', 'Built a multithreaded Python pipeline on EC2 that backed up 2 TB+ of Google Drive files to S3 every month.'],
    ],
  },
  {
    title: 'Summer Intern',
    logo: 'kite' as const,
    place: 'Kerala Infrastructure and Technology for Education · Jun – Jul 2021',
    items: [
      ['Language-learning chatbot', 'Built intent classification, entity extraction, and dialogue management in Rasa. Analyzed 1,000+ conversation logs to refine personalization and integrated text and speech interfaces.'],
    ],
  },
]

const projects = [
  ['Mentify', 'Co-founder · Jan – Apr 2022', 'I co-founded Mentify to connect students with mentors for exam preparation and college admissions. I built the responsive web interface and backend services that let students book and pay for sessions in real time. As more mentors and students joined, I worked on scaling those booking workflows.'],
  ['Kaizen', 'Mar – Jun 2026', 'A cross-platform habit tracker built with React Native, Expo, TypeScript, and Supabase. Users set habits, verify completion with photos, and earn points in friend leagues with leaderboards and activity feeds.'],
  ['Remaining useful life of wind turbine gearboxes', 'Jan 2022 – Jul 2022', 'Processed 13.5 GB of accelerometer data to identify vibration patterns associated with wear. Used principal component analysis and a similarity-based model to estimate remaining life with limited labeled failures.'],
]

const skills = [
  ['Languages', 'JavaScript, TypeScript, Python, Java, C++, C, SQL, HTML, CSS'],
  ['Application development', 'React, React Native, Node.js, Svelte, Spring Boot, GraphQL, Expo, REST APIs'],
  ['Machine learning', 'PyTorch, TensorFlow, Keras, scikit-learn, supervised learning, regression, tree-based models, CNNs, Transformers, Vision Transformers, Siamese networks'],
  ['AI systems', 'NLP, LLM applications, multimodal learning and fusion, RAG, embeddings, semantic retrieval, information retrieval'],
  ['Data & infrastructure', 'NumPy, Pandas, PostgreSQL, MongoDB, SQLite, Firebase, Supabase, Elasticsearch, Qdrant, Pinecone, AWS S3 and EC2, Docker'],
  ['Engineering practice', 'Git, Jenkins, GitHub Actions, Husky, Mocha, Jest, CI/CD, automated testing'],
]

export function ResumeIndex() {
  return <section id="experience" className="project archive">
    <div><small>Résumé</small><h2>Experience<br/><em>& background.</em></h2>
      <div className="downloads"><a onClick={() => track("resume_pdf_click")} href={import.meta.env.BASE_URL + 'swe-resume.pdf'} target="_blank" rel="noopener noreferrer">Résumé (PDF)</a></div>
    </div>
    <div className="entries">
      <details className="work-history" onToggle={e => { if (e.currentTarget.open) track("expand_work_history"); }}><summary>Work experience</summary>{roles.map(role => <article key={role.title}><h3>{role.title}</h3><small className="org-line"><OrganizationLogo organization={role.logo} />{role.place}</small><dl>{role.items.map(([name, detail]) => <div key={name}><dt>{name}</dt><dd>{detail}</dd></div>)}</dl></article>)}</details>
      <details onToggle={e => { if (e.currentTarget.open) track("expand_more_projects"); }}><summary>More projects</summary>{projects.map(([name, date, detail]) => <article key={name}><h3>{name}</h3>{date && <small>{date}</small>}{detail && <p>{detail}</p>}</article>)}</details>
      <details onToggle={e => { if (e.currentTarget.open) track("expand_education"); }}><summary>Education</summary><article><h3 className="org-line"><OrganizationLogo organization="nyu" />NYU Courant</h3><small>Sep 2026 – May 2028 (expected)</small><p>M.S. in Computer Science</p></article><article><h3 className="org-line"><OrganizationLogo organization="bits" />BITS Pilani, Hyderabad Campus</h3><small>Aug 2019 – May 2023</small><p>B.E. in Mechanical Engineering, minor in Robotics. CGPA 8.62/10.</p></article></details>
      <details onToggle={e => { if (e.currentTarget.open) track("expand_skills"); }}><summary>Technical skills</summary><dl>{skills.map(([name, list]) => <div key={name}><dt>{name}</dt><dd>{list}</dd></div>)}</dl></details>
    </div>
  </section>
}
