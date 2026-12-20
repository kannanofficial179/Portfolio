export const navLinks = [['about', 'About'], ['work', 'Work'], ['ai', 'AI'], ['journey', 'Journey'], ['skills', 'Skills'], ['credentials', 'Credentials'], ['contact', 'Contact']];

/* Areas of work at SKM, described generally. Do not name internal projects or add company data. */
export const areas = [
  { id: 'apps', title: 'Internal business applications', need: 'Everyday operational work needs tools that match how people actually do it.', part: 'I help develop features for internal applications.', tech: ['JavaScript', 'MongoDB'] },
  { id: 'transport', title: 'Transport management', need: 'Trips and transport records have to be organised and easy to find.', part: 'I work on transport management features.', tech: ['REST APIs', 'MongoDB'] },
  { id: 'interface', title: 'Dashboards and interfaces', need: 'A screen should answer a question quickly, without training.', part: 'I improve dashboards and user interfaces.', tech: ['HTML', 'CSS', 'JavaScript'] },
  { id: 'api', title: 'API integrations', need: 'Separate applications and services have to share information reliably.', part: 'I connect them through REST APIs.', tech: ['REST APIs', 'Node.js', 'Postman'] },
  { id: 'testing', title: 'Testing and debugging', need: 'A fix only counts once the problem can no longer be reproduced.', part: 'I test, trace causes and verify fixes.', tech: ['Postman'] },
  { id: 'gps', title: 'GPS and vehicle tracking', need: 'Location information is only useful when it is timely and clear.', part: 'I contribute to location and tracking features.', tech: ['GPS', 'REST APIs'] }
];

export const personal = {
  name: 'This portfolio',
  status: 'Live',
  problem: 'A résumé lists skills but does not show them, or say which ones are still being learned.',
  solution: 'A fast static site that shows my work, training and credentials, with learning clearly marked.',
  part: 'I set the brief and content and publish it. The code was built with an AI coding assistant.',
  tech: ['React', 'Vite', 'Framer Motion', 'GitHub Actions'],
  code: 'https://github.com/kannanofficial179/Portfolio'
};

export const plannedIdeas = ['Personal AI assistant', 'RAG document assistant', 'Business knowledge assistant', 'Intelligent workflow automation', 'Context-aware chatbot', 'Data analysis assistant'];

/* The path a question takes through a retrieval-augmented system. */
export const flow = [
  { name: 'User question', text: 'Someone asks in plain language.', sample: '“How do I report a damaged delivery?”' },
  { name: 'Embeddings', text: 'The question becomes a list of numbers that captures its meaning.', sample: '[0.12, −0.48, 0.91, 0.07, …]' },
  { name: 'Vector search', text: 'A vector database finds the stored passages closest in meaning.', sample: 'Nearest matches: 3 passages' },
  { name: 'Retrieved context', text: 'Those passages are placed in the prompt as facts to work from.', sample: 'Context + question' },
  { name: 'LLM', text: 'A large language model reads both and writes a response.', sample: 'Generating…' },
  { name: 'Answer', text: 'The reply points back to its sources so a person can check it.', sample: '“Log it the same day. Source: handling guide.”' }
];

export const concepts = [
  ['LLMs', 'Models behind chat assistants. Good context and checking their output matter most.'],
  ['RAG', 'Fetching relevant documents first, so a model answers from real material.'],
  ['Embeddings', 'Numbers that capture meaning, so similar ideas sit close together.'],
  ['Vector databases', 'Stores for embeddings that find the closest matches quickly.'],
  ['Semantic search', 'Finding results by meaning rather than exact words.'],
  ['AI agents', 'A model that plans steps and calls tools, within limits you set.'],
  ['Prompt engineering', 'Clear instructions and examples so a model behaves reliably.'],
  ['AI API integration', 'Calling a model from an application, much like any other API.'],
  ['Intelligent automation', 'A model drafts or sorts repetitive work, and a person approves it.']
];

/* Skills: 'used' = hands-on at work, 'kit' = also in my toolkit, 'learn' = currently learning. */
export const skillCategories = ['Frontend', 'Backend', 'Database', 'Android', 'AI', 'Tools', 'Business'];
const group = (category, level, ...names) => names.map((name) => ({ name, category, level }));
export const skills = [
  ...group('Frontend', 'used', 'JavaScript', 'HTML', 'CSS'), ...group('Frontend', 'kit', 'React'),
  ...group('Backend', 'used', 'Node.js', 'REST APIs'), ...group('Backend', 'kit', 'Python'),
  ...group('Database', 'used', 'MongoDB'),
  ...group('Android', 'learn', 'Kotlin', 'Jetpack Compose'),
  ...group('AI', 'learn', 'LLMs', 'RAG', 'AI Agents', 'Embeddings'),
  ...group('Tools', 'used', 'Postman'), ...group('Tools', 'kit', 'Git', 'GitHub'),
  ...group('Business', 'used', 'Business Logic', 'Logical Thinking', 'Problem-Solving'), ...group('Business', 'kit', 'Requirement Analysis')
];

/* Career and learning milestones, oldest first. The workshop's subject, organiser and date
   are not yet verified, so none are shown. */
export const milestones = [
  { kind: 'study', when: 'BCA', label: 'Degree', title: 'Bachelor of Computer Applications', place: 'Mahendra Arts & Science College (Autonomous)', text: 'Degree studies in computer applications.' },
  { kind: 'training', when: 'Training', label: 'Cyber security', title: 'Internship Training in Cyber Security', place: 'Training Trains Software Technologies & Institute, Erode', text: 'Fundamental concepts of cyber security.', certificate: 'assets/certs/cyber-security.webp' },
  { kind: 'workshop', when: 'Workshop', label: 'Technical', title: 'Technical workshop', place: '', text: 'A technical workshop.' },
  { kind: 'work', when: 'Internship', label: 'Software', title: 'Software internship', place: 'SKM Egg Products Export (India) Ltd.', text: 'An internship, before joining full time.' },
  { kind: 'now', when: 'Now', label: 'Since August 2026', title: 'Software Developer', place: 'SKM Egg Products Export (India) Ltd.', text: 'Full-time role working on internal business software, APIs and testing.' }
];

export const strengths = ['Logical thinking', 'Analytical thinking', 'Critical thinking', 'Creative thinking', 'Problem-solving', 'Quick learning', 'Adaptability', 'Decision-making', 'Attention to detail', 'Continuous learning', 'Team collaboration', 'Technical research'];
export const interests = ['artificial intelligence', 'game development', 'UI/UX design', 'software architecture', 'automation tools'];

/* Checked against the certificate files. Certificate numbers, verification links, register numbers
   and signatures are deliberately left out.
   Categories: 'Internships', 'Workshops', 'Technical Training', 'Certifications'.
   A filter appears only when at least one certificate uses it. */
export const certificateCategories = ['Internships', 'Workshops', 'Technical Training', 'Certifications'];

export const certificates = [
  { name: 'Internship Training in Cyber Security', image: 'assets/certs/cyber-security.webp', issuer: 'Training Trains Software Technologies & Institute, Erode', date: '2025-06-13', category: 'Internships', skills: ['Cyber security fundamentals'] },
  { name: 'Collaborating with G Suite Apps', image: 'assets/certs/g-suite.webp', issuer: 'Coursera', date: '2025-11-15', category: 'Certifications', skills: ['Google Workspace', 'Collaboration'] },
  { name: 'MongoDB Basics for Students', image: 'assets/certs/mongodb.webp', issuer: 'MongoDB, Inc.', date: '2025-06-12', category: 'Technical Training', skills: ['MongoDB'] },
  { name: 'Build a free website with WordPress', image: 'assets/certs/wordpress.webp', issuer: 'Coursera Project Network', date: '2025-04-04', category: 'Technical Training', skills: ['WordPress'] },
  { name: 'Business Analysis & Process Management', image: 'assets/certs/business-analysis.webp', issuer: 'Coursera Project Network', date: '2025-04-04', category: 'Certifications', skills: ['Business analysis', 'Process management'] },
  { name: 'Design Online Course Printables using Canva', image: 'assets/certs/canva-printables.webp', issuer: 'Coursera Project Network', date: '2025-04-04', category: 'Certifications', skills: ['Canva', 'Design'] },
  { name: 'Use Canva to Design Digital Course Collateral', image: 'assets/certs/canva-collateral.webp', issuer: 'Coursera Project Network', date: '2025-04-04', category: 'Certifications', skills: ['Canva', 'Design'] },
  { name: 'Business Email', image: 'assets/certs/business-email.webp', issuer: 'HP LIFE, HP Foundation', date: '2025-04-03', category: 'Certifications', skills: ['Business communication', 'Professional email'] },
  { name: 'Create Charts and Dashboards Using Microsoft Excel', image: 'assets/certs/excel-charts.webp', issuer: 'Coursera Project Network', date: '2025-03-31', category: 'Technical Training', skills: ['Microsoft Excel', 'Charts', 'Dashboards'] },
  { name: 'Create a Project Management Tracker using Microsoft Excel', image: 'assets/certs/excel-tracker.webp', issuer: 'Coursera Project Network', date: '2025-03-31', category: 'Technical Training', skills: ['Microsoft Excel', 'Project tracking'] },
  { name: 'Introduction to Data Analysis using Microsoft Excel', image: 'assets/certs/excel-analysis.webp', issuer: 'Coursera Project Network', date: '2025-03-31', category: 'Technical Training', skills: ['Microsoft Excel', 'Data analysis'] },
  { name: 'Getting Started with Microsoft Excel', image: 'assets/certs/excel-start.webp', issuer: 'Coursera Project Network', date: '2025-03-30', category: 'Technical Training', skills: ['Microsoft Excel'] }
];
