/* Your personal details. Edit these to fill in the placeholders.
   Leave a value as '' until you have it: the site then shows "Not added yet". */
export const site = {
  email: '',        // e.g. 'you@example.com'
  github: '',       // e.g. 'https://github.com/your-username'
  linkedin: '',     // e.g. 'https://www.linkedin.com/in/your-profile'

  photo: '',        // e.g. 'assets/profile.jpg' (file in public/assets). Empty keeps the KC monogram.
  institution: '',  // college or university for your BCA
  graduation: ''    // e.g. '2023 – 2026'
};

/* Resolves a file in public/ against the GitHub Pages base path. */
export const asset = (path) => import.meta.env.BASE_URL + path;
