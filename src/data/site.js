/* Your personal details. Edit these to fill in the placeholders.
   Leave a value as '' until you have it: the site then shows "Not added yet". */
export const site = {
  email: 'kannanofficial179@gmail.com',
  github: 'https://github.com/kannanofficial179',
  linkedin: 'https://www.linkedin.com/in/kannan-c-developer/',

  photo: '',        // e.g. 'assets/profile.jpg' (file in public/assets). Empty keeps the KC monogram.
  institution: 'Mahendra Arts & Science College (Autonomous)',
  graduation: '',   // e.g. '2023 – 2026'
  resume: ''        // e.g. 'assets/resume.pdf' (put the file in public/assets). Empty hides the button.
};

/* Resolves a file in public/ against the GitHub Pages base path. */
export const asset = (path) => import.meta.env.BASE_URL + path;
