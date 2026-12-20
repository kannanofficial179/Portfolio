export const navLinks = [
  ['about', 'About'], ['experience', 'Experience'], ['projects', 'Projects'], ['ai', 'AI'],
  ['skills', 'Skills'], ['journey', 'Journey'], ['contact', 'Contact']
];

export const facts = [
  ['Current role', 'Software Developer at SKM, since August 2026'],
  ['Before that', 'Two-month internship at SKM'],
  ['Focus', 'Full-stack web development and REST APIs'],
  ['Exploring', 'AI engineering, LLMs and RAG']
];

export const traits = [
  ['Logical thinking', 'Breaking a messy requirement into clear rules, states and steps.'],
  ['Business problem-solving', 'Understanding how the work happens, then choosing the fix that helps the people doing it.'],
  ['Continuous learning', 'Picking up new tools when a problem calls for them.']
];

export const work = [
  ['Internal business applications', 'Developing tools that support day-to-day operational work.', ['JavaScript', 'MongoDB']],
  ['Transport management', 'Working on systems that organise trips and transport records.', ['REST APIs', 'MongoDB']],
  ['Dashboard and UI improvements', 'Making screens clearer and quicker to use.', ['HTML', 'CSS', 'JavaScript']],
  ['API integrations', 'Connecting applications and services through REST APIs.', ['REST APIs', 'Node.js', 'Postman']],
  ['Testing and debugging', 'Reproducing issues, tracing causes and verifying fixes.', ['Postman']],
  ['GPS and vehicle tracking', 'Contributing to location and tracking related features.', ['GPS', 'REST APIs']]
];

export const professional = [
  {
    name: 'SKM Intranet',
    category: 'Web application',
    description: 'An internal business platform supporting operational workflows, transport management, maintenance tracking, dashboards and employee-related processes.',
    involvement: ['Transport management', 'Dashboard and UI improvements', 'API integrations', 'Testing and debugging'],
    tags: ['Web Development', 'MongoDB', 'REST API Integration', 'JavaScript'],
    image: 'assets/project-intranet.svg',
    alt: 'Abstract illustration of a business dashboard'
  },
  {
    name: 'SKM Driver App',
    category: 'Android application',
    description: 'A driver-focused mobile application designed for trip management, GPS tracking, offline data handling and navigation-related workflows.',
    status: 'Demo / Integration Testing',
    involvement: ['GPS and vehicle tracking features', 'API integrations', 'Testing and debugging'],
    tags: ['Kotlin', 'Jetpack Compose', 'Room Database', 'WorkManager', 'Hilt', 'Node.js'],
    image: 'assets/project-driver.svg',
    alt: 'Abstract illustration of phone screens with a route and a trip list'
  }
];

export const personal = [
  {
    name: 'Developer portfolio',
    description: 'This website: a pre-rendered React single page with animated sections, deployed automatically to GitHub Pages.',
    tags: ['React', 'Vite', 'Framer Motion', 'GitHub Actions'],
    code: 'https://github.com/kannanofficial179/Portfolio',
    demo: 'https://kannanofficial179.github.io/Portfolio/'
  }
];

export const ragSteps = [
  ['Question', 'A person asks something in plain language, such as how a process in their company works.'],
  ['Embedding', 'The question is turned into a list of numbers that represents its meaning.'],
  ['Search', 'A vector database finds the document passages whose meaning is closest to the question.'],
  ['Context', 'The best passages are added to the prompt, so the model has relevant facts in front of it.'],
  ['LLM', 'A large language model reads the question and passages together and writes a response.'],
  ['Answer', 'The reply can point back to its source passages, so a person can check it.']
];

/* Skill levels: 'used' = hands-on in my work, 'kit' = also in my toolkit,
   'learn' = learning or exploring. Change a level only to match your real experience. */
const level = (name, items) => items.map((item) => [item, name]);
const used = (...items) => level('used', items);
const kit = (...items) => level('kit', items);
const learn = (...items) => level('learn', items);

export const experiments = [
  ['Personal AI assistant', 'An assistant for everyday notes, reminders and questions.'],
  ['RAG-based document assistant', 'Ask questions about a set of documents and see the source passages.'],
  ['AI-powered business knowledge assistant', 'Find answers in process guides and internal reference material.'],
  ['Intelligent workflow automation', 'Let a model sort and route repetitive requests, with a person approving.'],
  ['Context-aware chatbot', 'A chat that remembers what was said earlier in the conversation.'],
  ['AI-powered data analysis assistant', 'Ask a question about a dataset and get a summary or chart.']
];

export const concepts = [
  { id: 'genai', name: 'Generative AI', x: 13, y: 22, text: 'Models that produce text, code or images from instructions. I’m learning how to build them into applications.' },
  { id: 'llm', name: 'Large Language Models', x: 38, y: 48, text: 'The models behind chat assistants. The key skills are giving them good context and checking what comes back.' },
  { id: 'rag', name: 'Retrieval-Augmented Generation', x: 62, y: 24, text: 'Fetching relevant documents first, so a model answers from real material instead of memory alone.' },
  { id: 'search', name: 'Semantic Search', x: 86, y: 12, text: 'Finding results by meaning rather than exact words, using embeddings.' },
  { id: 'vector', name: 'Vector Databases', x: 85, y: 55, text: 'Stores for embeddings that can quickly find the closest matches to a question.' },
  { id: 'agents', name: 'AI Agents', x: 44, y: 84, text: 'A model that plans steps and calls tools to finish a task, within limits you set.' },
  { id: 'api', name: 'AI API Integration', x: 14, y: 74, text: 'Calling a hosted model from an application, much like any other REST API.' },
  { id: 'flow', name: 'Workflow Automation', x: 76, y: 86, text: 'Letting a model handle repetitive sorting and drafting, with a person approving the result.' }
];

export const links = [['genai', 'llm'], ['llm', 'rag'], ['rag', 'search'], ['search', 'vector'], ['rag', 'vector'], ['llm', 'agents'], ['llm', 'api'], ['api', 'agents'], ['agents', 'flow']];

export const learningList = ['LangChain', 'LangGraph', 'Hugging Face', 'Ollama', 'OpenAI API', 'Cloud AI services', 'Machine learning fundamentals', 'Data processing', 'Model inference', 'Document question answering', 'Knowledge base integration', 'Conversational AI and chatbots'];

export const filters = [['all', 'All'], ['frontend', 'Frontend'], ['backend', 'Backend'], ['database', 'Database'], ['mobile', 'Mobile'], ['ai', 'AI'], ['tools', 'Tools'], ['business', 'Business']];

export const skillGroups = [
  { cat: 'frontend', title: 'Frontend', icon: 'front', skills: [...used('JavaScript', 'HTML', 'CSS'), ...kit('React'), ...used('Responsive web design', 'UI/UX development')] },
  { cat: 'backend', title: 'Backend', icon: 'back', skills: [...used('Node.js', 'REST APIs', 'Backend logic'), ...kit('Python', 'Application architecture fundamentals')] },
  { cat: 'database', title: 'Database', icon: 'db', skills: [...used('MongoDB', 'CRUD operations', 'Data management'), ...kit('Database design fundamentals')] },
  { cat: 'ai', title: 'AI', icon: 'spark', skills: learn('LLMs', 'RAG', 'Embeddings', 'Vector databases', 'AI agents', 'Prompt engineering') },
  { cat: 'mobile', title: 'Mobile', icon: 'phone', skills: learn('Kotlin', 'Jetpack Compose', 'Room Database', 'WorkManager', 'Hilt', 'Android Studio') },
  { cat: 'tools', title: 'Tools', icon: 'tool', skills: [...used('Postman'), ...kit('Git', 'GitHub', 'VS Code')] },
  { cat: 'business', title: 'Business and technical knowledge', icon: 'flow', skills: [...used('Business process understanding', 'Business logic analysis', 'Workflow automation', 'Problem identification', 'Technical problem-solving', 'Real-world business requirements', 'Connecting technology with business needs'), ...kit('Requirement analysis', 'System design thinking')] }
];

export const strengths = ['Logical thinking', 'Analytical thinking', 'Critical thinking', 'Problem-solving', 'Creative thinking', 'Quick learning', 'Adaptability', 'Decision-making', 'Attention to detail', 'Continuous learning', 'Team collaboration', 'Technical research'];

export const interests = ['Artificial intelligence', 'Game development', 'UI/UX design', 'Emerging technologies', 'Software architecture', 'Automation and productivity tools'];
