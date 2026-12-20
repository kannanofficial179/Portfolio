export const navLinks = [['work', 'Work'], ['ai', 'AI'], ['journey', 'Journey'], ['certificates', 'Certificates'], ['skills', 'Skills'], ['about', 'About'], ['contact', 'Contact']];

/* The layers of the hero illustration, top to bottom. */
export const layers = [
  { id: 'intelligence', name: 'Intelligence', detail: 'LLMs and RAG, exploring' },
  { id: 'interface', name: 'Interface', detail: 'HTML, CSS, JavaScript' },
  { id: 'services', name: 'Services', detail: 'Node.js, REST APIs' },
  { id: 'data', name: 'Data', detail: 'MongoDB' }
];

export const professional = [
  {
    name: 'SKM Intranet',
    category: 'Internal web platform',
    description: 'A business platform supporting operational workflows, transport management, maintenance tracking, dashboards and employee-related processes.',
    involvement: ['Transport management', 'Dashboard and UI improvements', 'API integrations', 'Testing and debugging'],
    tags: ['Web Development', 'MongoDB', 'REST API Integration', 'JavaScript'],
    art: 'assets/art-intranet.svg',
    alt: 'Abstract artwork of connected business modules around one platform'
  },
  {
    name: 'SKM Driver App',
    category: 'Android application',
    description: 'A driver-focused mobile application for trip management, GPS tracking, offline data handling and navigation-related workflows.',
    status: 'Demo / Integration Testing',
    involvement: ['GPS and vehicle tracking features', 'API integrations', 'Testing and debugging'],
    tags: ['Kotlin', 'Jetpack Compose', 'Room Database', 'WorkManager', 'Hilt', 'Node.js'],
    art: 'assets/art-driver.svg',
    alt: 'Abstract artwork of a route across a map with stored points waiting to sync'
  }
];

export const personal = [
  {
    name: 'This portfolio',
    description: 'A pre-rendered React site with custom canvas, SVG and CSS 3D visuals, deployed automatically to GitHub Pages.',
    tags: ['React', 'Vite', 'Framer Motion', 'GitHub Actions'],
    code: 'https://github.com/kannanofficial179/Portfolio'
  }
];

export const experiments = [
  ['Personal AI assistant', 'An assistant for everyday notes, reminders and questions.'],
  ['RAG document assistant', 'Ask questions about a set of documents and see the source passages.'],
  ['Business knowledge assistant', 'Find answers in process guides and internal reference material.'],
  ['Intelligent workflow automation', 'Let a model sort and route repetitive requests, with a person approving.'],
  ['Context-aware chatbot', 'A chat that remembers what was said earlier in the conversation.'],
  ['Data analysis assistant', 'Ask a question about a dataset and get a summary or chart.']
];

/* AI concepts, placed around the centre of the constellation in this order. */
export const concepts = [
  ['Large Language Models', 'The models behind chat assistants. The key skills are giving them good context and checking what comes back.', ['OpenAI API', 'Ollama', 'Hugging Face']],
  ['Retrieval-Augmented Generation', 'Fetching relevant documents first, so a model answers from real material instead of memory alone.', ['LangChain', 'LangGraph', 'Vector stores']],
  ['Embeddings', 'Numbers that capture the meaning of text, so similar ideas sit close together.', ['Hugging Face', 'OpenAI API']],
  ['Vector Databases', 'Stores for embeddings that quickly find the closest matches to a question.', ['Vector search', 'Cloud AI services']],
  ['Semantic Search', 'Finding results by meaning rather than exact words.', ['Embeddings', 'Vector databases']],
  ['AI Agents', 'A model that plans steps and calls tools to finish a task, within limits you set.', ['LangGraph', 'LangChain']],
  ['Prompt Engineering', 'Writing clear instructions and examples so a model behaves reliably.', ['OpenAI API', 'Ollama']],
  ['AI API Integration', 'Calling a model from an application, much like any other REST API.', ['REST APIs', 'Node.js', 'Python']],
  ['Intelligent Automation', 'Letting a model handle repetitive sorting and drafting, with a person approving the result.', ['AI agents', 'Workflow logic']]
];

export const ragSteps = [
  ['Question', 'A person asks something in plain language, such as how a process in their company works.'],
  ['Embedding', 'The question is turned into a list of numbers that represents its meaning.'],
  ['Search', 'A vector database finds the document passages whose meaning is closest to the question.'],
  ['Context', 'The best passages are added to the prompt, so the model has relevant facts in front of it.'],
  ['LLM', 'A large language model reads the question and passages together and writes a response.'],
  ['Answer', 'The reply can point back to its source passages, so a person can check it.']
];

export const contributions = [
  ['Internal business applications', 'Tools that support day-to-day operational work.'],
  ['Transport management', 'Systems that organise trips and transport records.'],
  ['Dashboard and UI improvements', 'Making screens clearer and quicker to use.'],
  ['API integrations', 'Connecting applications and services through REST APIs.'],
  ['Testing and debugging', 'Reproducing issues, tracing causes and verifying fixes.'],
  ['GPS and vehicle tracking', 'Contributing to location and tracking features.']
];

/* Skills: 'used' = hands-on at work, 'kit' = also in my toolkit, 'learn' = currently learning.
   Move an item only to match your real experience. */
export const capabilities = [
  { name: 'Frontend Engineering', used: ['HTML', 'CSS', 'JavaScript', 'Responsive web design', 'UI/UX development'], kit: ['React'] },
  { name: 'Backend Development', used: ['Node.js', 'REST API development', 'API integration', 'Backend logic'], kit: ['Python', 'Application architecture fundamentals'] },
  { name: 'Database Technologies', used: ['MongoDB', 'CRUD operations', 'Data management'], kit: ['Database design fundamentals'] },
  { name: 'Android Development', learn: ['Kotlin', 'Jetpack Compose', 'Room Database', 'WorkManager', 'Hilt', 'Android Studio'] },
  { name: 'AI & Intelligent Systems', learn: ['Large language models', 'RAG', 'Embeddings', 'Vector databases', 'Semantic search', 'AI agents', 'Prompt engineering', 'AI API integration', 'Generative AI applications', 'Conversational AI', 'Machine learning fundamentals', 'Data processing', 'Model inference', 'LangChain', 'LangGraph', 'Hugging Face', 'Ollama', 'OpenAI API', 'Cloud AI services'] },
  { name: 'Developer Tools', used: ['Postman'], kit: ['Git', 'GitHub', 'VS Code', 'Microsoft Excel', 'WordPress', 'Canva'] },
  { name: 'Business & Analytical Thinking', used: ['Business process understanding', 'Business logic analysis', 'Workflow automation', 'Problem identification', 'Technical problem-solving', 'Connecting technology with business needs'], kit: ['Requirement analysis', 'System design thinking'] }
];

export const principles = [
  ['Logical thinking', 'I break a messy requirement into clear rules, states and steps before writing code.'],
  ['Analytical problem-solving', 'I trace a problem to its cause, then fix that rather than the symptom.'],
  ['Understanding the business', 'I learn how the work actually happens and who is affected by it.'],
  ['From problem to software', 'I turn that understanding into screens, logic and data that people can use.'],
  ['Continuous learning', 'I pick up new tools when a problem calls for them.'],
  ['Curiosity for AI and games', 'Artificial intelligence and game development are what I explore next.']
];

export const strengths = ['Critical thinking', 'Creative thinking', 'Quick learning', 'Adaptability', 'Decision-making', 'Attention to detail', 'Team collaboration', 'Technical research'];
export const interests = ['artificial intelligence', 'game development', 'UI/UX design', 'emerging technologies', 'software architecture', 'automation and productivity tools'];

/* Checked against the certificate files. Certificate numbers, verification links, register numbers
   and signatures are deliberately left out.
   Categories: 'Internships', 'Workshops', 'Technical Training', 'Certifications'.
   A filter appears only when at least one certificate uses it. */
export const certificateCategories = ['Internships', 'Workshops', 'Technical Training', 'Certifications'];

export const certificates = [
  { name: 'Internship Training in Cyber Security', issuer: 'Training Trains Software Technologies & Institute, Erode', date: '2025-06-13', category: 'Internships', skills: ['Cyber security fundamentals'], duration: '15 days (27 May – 13 June 2025)' },
  { name: 'Collaborating with G Suite Apps', issuer: 'Coursera', date: '2025-11-15', category: 'Certifications', skills: ['Google Workspace', 'Collaboration'] },
  { name: 'MongoDB Basics for Students', issuer: 'MongoDB, Inc.', date: '2025-06-12', category: 'Technical Training', skills: ['MongoDB'] },
  { name: 'Build a free website with WordPress', issuer: 'Coursera Project Network', date: '2025-04-04', category: 'Technical Training', skills: ['WordPress'] },
  { name: 'Business Analysis & Process Management', issuer: 'Coursera Project Network', date: '2025-04-04', category: 'Certifications', skills: ['Business analysis', 'Process management'] },
  { name: 'Design Online Course Printables using Canva', issuer: 'Coursera Project Network', date: '2025-04-04', category: 'Certifications', skills: ['Canva', 'Design'] },
  { name: 'Use Canva to Design Digital Course Collateral', issuer: 'Coursera Project Network', date: '2025-04-04', category: 'Certifications', skills: ['Canva', 'Design'] },
  { name: 'Business Email', issuer: 'HP LIFE, HP Foundation', date: '2025-04-03', category: 'Certifications', skills: ['Business communication', 'Professional email'] },
  { name: 'Create Charts and Dashboards Using Microsoft Excel', issuer: 'Coursera Project Network', date: '2025-03-31', category: 'Technical Training', skills: ['Microsoft Excel', 'Charts', 'Dashboards'] },
  { name: 'Create a Project Management Tracker using Microsoft Excel', issuer: 'Coursera Project Network', date: '2025-03-31', category: 'Technical Training', skills: ['Microsoft Excel', 'Project tracking'], duration: 'About 1 hour' },
  { name: 'Introduction to Data Analysis using Microsoft Excel', issuer: 'Coursera Project Network', date: '2025-03-31', category: 'Technical Training', skills: ['Microsoft Excel', 'Data analysis'] },
  { name: 'Getting Started with Microsoft Excel', issuer: 'Coursera Project Network', date: '2025-03-30', category: 'Technical Training', skills: ['Microsoft Excel'] }
];
