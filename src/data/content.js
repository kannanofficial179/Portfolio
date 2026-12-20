export const navLinks = [
  ['about', 'About'], ['experience', 'Experience'], ['projects', 'Projects'], ['ai', 'AI'],
  ['skills', 'Skills'], ['education', 'Education'], ['contact', 'Contact']
];

export const headline = ['Full-Stack Developer', 'AI & RAG Enthusiast', 'Business-Minded Problem Solver'];

export const traits = [
  ['Logical thinking', 'Breaking a messy requirement into clear rules, states and steps.'],
  ['Practical problem-solving', 'Choosing the fix that works for the people using it.'],
  ['Application development', 'Building web and Android features from interface to database.'],
  ['Continuous learning', 'Picking up new tools when a problem calls for them.'],
  ['AI and game development', 'Two areas I’m actively curious about and exploring.']
];

export const work = [
  ['Internal business applications', 'Developing tools that support day-to-day operational work.'],
  ['Transport management', 'Working on systems that organise trips and transport records.'],
  ['Dashboard and UI improvements', 'Making screens clearer and quicker to use.'],
  ['API integrations', 'Connecting applications and services through REST APIs.'],
  ['Testing and debugging', 'Reproducing issues, tracing causes and verifying fixes.'],
  ['GPS and vehicle tracking', 'Contributing to location and tracking related features.']
];

export const projects = [
  {
    name: 'SKM Intranet',
    category: 'Web application',
    description: 'An internal business platform supporting operational workflows, transport management, maintenance tracking, dashboards and employee-related processes.',
    tags: ['Web Development', 'MongoDB', 'REST API Integration', 'JavaScript'],
    covers: ['Operational workflows', 'Transport management', 'Maintenance tracking', 'Dashboards', 'Employee-related processes'],
    image: 'assets/project-intranet.svg',
    alt: 'Illustration of a business dashboard with a sidebar, summary tiles, a chart and a task list'
  },
  {
    name: 'SKM Driver App',
    category: 'Android application',
    description: 'A driver-focused mobile application designed for trip management, GPS tracking, offline data handling and navigation-related workflows.',
    status: 'Demo / Integration Testing',
    tags: ['Kotlin', 'Jetpack Compose', 'Room Database', 'WorkManager', 'Hilt', 'Node.js'],
    covers: ['Trip management', 'GPS tracking', 'Offline data handling', 'Navigation-related workflows'],
    image: 'assets/project-driver.svg',
    alt: 'Illustration of two phone screens showing a navigation route and a list of trips'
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

/* Skill levels: 'used' = hands-on in work or projects, 'kit' = also in my toolkit,
   'learn' = learning or exploring. Change a level only to match your real experience. */
const level = (name, items) => items.map((item) => [item, name]);
const used = (...items) => level('used', items);
const kit = (...items) => level('kit', items);
const learn = (...items) => level('learn', items);

export const aiGroups = [
  { title: 'AI development and integration', icon: 'spark', skills: learn('Generative AI application development', 'Large language models (LLMs)', 'AI API integration', 'Prompt engineering', 'AI-powered application development', 'AI agents and agentic AI concepts', 'AI workflow automation', 'Conversational AI and chatbots') },
  { title: 'RAG and knowledge-based systems', icon: 'search', skills: learn('Retrieval-augmented generation (RAG)', 'Document-based question answering', 'Semantic search', 'Vector database concepts', 'Embeddings', 'Knowledge base integration', 'Context-aware AI applications', 'LLM-powered information retrieval') },
  { title: 'Machine learning and Python', icon: 'net', skills: [...kit('Python programming'), ...learn('Machine learning fundamentals', 'Data processing', 'AI model integration', 'AI libraries and frameworks', 'Model inference and APIs')] },
  { title: 'Technologies to explore', icon: 'flow', skills: learn('LangChain', 'LangGraph', 'Hugging Face', 'Ollama', 'OpenAI API', 'Vector databases', 'Cloud AI services') }
];

export const experiments = [
  ['Personal AI assistant', 'An assistant for everyday notes, reminders and questions.'],
  ['RAG-based document assistant', 'Ask questions about a set of documents and see the source passages.'],
  ['AI-powered business knowledge assistant', 'Find answers in process guides and internal reference material.'],
  ['Intelligent workflow automation', 'Let a model sort and route repetitive requests, with a person approving.'],
  ['Context-aware chatbot', 'A chat that remembers what was said earlier in the conversation.'],
  ['AI-powered data analysis assistant', 'Ask a question about a dataset and get a summary or chart.']
];

export const filters = [['all', 'All'], ['web', 'Web'], ['data', 'Backend and data'], ['mobile', 'Mobile'], ['practice', 'Tools and business']];

export const skillGroups = [
  { cat: 'web', title: 'Frontend', icon: 'front', skills: [...used('HTML5', 'CSS3', 'JavaScript'), ...kit('React.js'), ...used('Responsive web design', 'Modern UI/UX development')] },
  { cat: 'data', title: 'Backend and integration', icon: 'back', skills: [...used('Node.js'), ...kit('Python'), ...used('REST API development and integration', 'Backend logic'), ...kit('Application architecture fundamentals')] },
  { cat: 'data', title: 'Database', icon: 'db', skills: [...used('MongoDB'), ...kit('Database design fundamentals'), ...used('CRUD operations', 'Data management')] },
  { cat: 'mobile', title: 'Android development', icon: 'phone', skills: used('Kotlin', 'Jetpack Compose', 'Room Database', 'WorkManager', 'Hilt') },
  { cat: 'practice', title: 'Development tools', icon: 'tool', skills: [...kit('Git and GitHub'), ...used('Postman'), ...kit('VS Code'), ...used('Android Studio')] },
  { cat: 'practice', title: 'Business and technical knowledge', icon: 'flow', skills: [...used('Business process understanding', 'Business logic analysis', 'Workflow automation'), ...kit('Requirement analysis'), ...used('Problem identification'), ...kit('System design thinking'), ...used('Technical problem-solving', 'Understanding real-world business requirements', 'Connecting technology with business needs')] }
];

export const strengths = ['Logical thinking', 'Analytical thinking', 'Critical thinking', 'Problem-solving', 'Creative thinking', 'Quick learning', 'Adaptability', 'Decision-making', 'Attention to detail', 'Continuous learning', 'Team collaboration', 'Technical research'];

export const interests = ['Artificial intelligence', 'Game development', 'UI/UX design', 'Emerging technologies', 'Software architecture', 'Automation and productivity tools'];
