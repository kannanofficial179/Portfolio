import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';

const container = document.getElementById('root');
const app = <StrictMode><App /></StrictMode>;

// The production build is pre-rendered; the dev server starts empty.
if (container.firstElementChild) hydrateRoot(container, app);
else createRoot(container).render(app);
