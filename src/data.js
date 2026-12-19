// All site content lives here — edit this file to update the portfolio.

export const profile = {
  name: 'Mostafa Ramy',
  fullName: 'Mostafa Ramy ElTahan',
  role: 'Front-End Developer',
  location: 'Damietta, Egypt',
  email: 'mostafa.ramy2024@gmail.com',
  phone: '+20 102 866 9736',
  whatsapp: 'https://wa.me/201028669736',
  github: 'https://github.com/mostafaramy1',
  linkedin: 'https://www.linkedin.com/in/mostafa-ramy',
  cv: './Mostafa-Ramy-CV.pdf',
  photo: './mostafa.webp',
}

export const projects = [
  {
    id: 'maharti',
    title: 'Maharti',
    subtitle: 'Home-services marketplace for Egypt',
    year: '2026',
    context: 'DEPI graduation project · team of 6',
    summary:
      'A customer posts what they need, verified providers send offers, and the customer picks one by price, warranty, visit time and rating.',
    points: [
      'Separate interfaces for customers, providers and admins: requests with photos, video, budget and a map-picked address; offer comparison, booking, tracking, reviews, and disputes with evidence.',
      'Admin dashboard with 7/30/90-day stats, provider ID approval, account suspension and dispute rulings (refund, release or split).',
      'One shared fetch helper and a reusable data hook, so every screen handles loading, error and empty states the same way.',
      'Arabic right-to-left UI with dark mode. Sessions use JWT in HttpOnly cookies with role checks on the server.',
    ],
    stack: ['React', 'React Router', 'Tailwind CSS', 'Vite', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Leaflet'],
    links: [{ label: 'Live site', href: 'https://maharty-self.vercel.app' }],
    image: './projects/maharti.webp',
  },
  {
    id: 'lifeflow',
    title: 'LifeFlow',
    subtitle: 'Blood bank system with AI shortage forecasting',
    year: '2026',
    context: 'Software Engineering project · team of 5',
    summary:
      'A blood bank system for seven roles (donor, patient, hospital, emergency requester, lab technician, staff and admin), plus a model that predicts which blood groups are about to run short.',
    points: [
      'Emergency flow: automatic stock check, a live coordinator queue sorted by severity, popup and sound alerts, and broadcasts to compatible donors when stock is short.',
      'Lab screening that approves or rejects units, reservations with no double allocation, donor booking with 56-day eligibility, waitlists, audit logs and CSV reports.',
      'A Random Forest model served by a FastAPI microservice. It turns the last 30 days of inventory into a shortage risk per blood group and suggests how many donors to alert.',
      'Started from the analysis: 28 requirements, 21 fully dressed use cases, UML diagrams and Figma wireframes for every role.',
    ],
    stack: ['React', 'Vite', 'Context API', 'Python', 'FastAPI', 'scikit-learn', 'Figma', 'Jira', 'UML'],
    links: [
      { label: 'Live site', href: 'https://mostafaramy1.github.io/blood-bank-management-system/' },
      { label: 'Code', href: 'https://github.com/mostafaramy1/blood-bank-management-system' },
    ],
    image: './projects/lifeflow.webp',
  },
  {
    id: 'mens-store',
    title: "Men's Store",
    subtitle: 'Arabic storefront with WhatsApp checkout',
    year: '2026',
    context: 'Online store for a shop in Damietta',
    summary:
      'An Arabic, right-to-left store for watches, wallets, belts and bags. Customers browse, fill a cart, and send the whole order to the shop on WhatsApp in one tap.',
    points: [
      'Category filters, live search, a quick-view modal for each product, and a favorites list.',
      'Cart and favorites are saved in localStorage, so they survive a refresh.',
      'Checkout builds a ready-to-send WhatsApp message with every item, quantity and the total.',
      'Each product has its own static page, so a shared link shows the product photo in WhatsApp.',
    ],
    stack: ['React', 'Vite', 'Context API', 'CSS', 'RTL'],
    links: [
      { label: 'Live site', href: 'https://men-s-store.github.io/' },
      { label: 'Code', href: 'https://github.com/mostafaramy1/mens-store' },
    ],
    image: './projects/store.webp',
  },
]

// Smaller projects, shown as compact cards under the main ones.
export const moreProjects = [
  {
    id: 'task-portfolio',
    title: 'Task Portfolio',
    summary:
      'A responsive portfolio template with animated sections, a color switcher, a filterable project gallery, testimonials and a contact area.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    links: [
      { label: 'Live site', href: 'https://mostafaramy1.github.io/task-portfolio/' },
      { label: 'Code', href: 'https://github.com/mostafaramy1/task-portfolio' },
    ],
    image: './projects/task-portfolio.jpg',
  },
  {
    id: 'elitehomes',
    title: 'EliteHomes',
    summary:
      'A real estate landing page with a full property search form, featured listings, tabbed services, a testimonial slider and an FAQ.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    links: [
      { label: 'Live site', href: 'https://mostafaramy1.github.io/EliteHomes/' },
      { label: 'Code', href: 'https://github.com/mostafaramy1/EliteHomes' },
    ],
    image: './projects/elitehomes.webp',
  },
  {
    id: 'uxreview',
    title: 'The UX Review',
    summary:
      'A magazine-style blog landing page with a loud, brutalist look: article cards, trending list, categories, author bios and a newsletter signup.',
    stack: ['HTML', 'CSS'],
    links: [
      { label: 'Live site', href: 'https://mostafaramy1.github.io/UX-Review-Blog/' },
      { label: 'Code', href: 'https://github.com/mostafaramy1/UX-Review-Blog' },
    ],
    image: './projects/uxreview.webp',
  },
  {
    id: 'dji-mavic-4-pro',
    title: 'DJI Mavic 4 Pro',
    summary:
      'A product landing page for the DJI Mavic 4 Pro with a comparison table, specifications, customer ratings, related products and a responsive design.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    links: [
      { label: 'Live site', href: 'https://mostafaramy1.github.io/DJI-Mavic-4-Pro/' },
      { label: 'Code', href: 'https://github.com/mostafaramy1/DJI-Mavic-4-Pro' },
    ],
    image: './projects/dji-mavic-4-pro.png',
  },
]

export const timeline = [
  {
    when: '2025 — 2026',
    what: 'Digital Egypt Pioneers Initiative (DEPI)',
    role: 'Front-End Development, React track · Graduate',
    note: 'A track run by the Ministry of Communications and IT. Covered React, TypeScript, Tailwind, Bootstrap and REST APIs, plus freelancing and teamwork. It ended with Maharti, which I built and presented with a team of six.',
  },
  {
    when: '2024 — 2025',
    what: 'Route Academy',
    role: 'React Front-End Development · Trainee',
    note: 'Covered HTML, CSS, modern JavaScript, responsive layouts, the DOM, events, working with APIs, and React.',
  },
  {
    when: '2024 — 2028',
    what: 'Damietta University',
    role: 'B.Sc. Computers & AI, Information Systems · Level 3',
    note: 'Coursework in data structures, algorithms, OOP, databases, and systems analysis (SDLC, UML).',
  },
]

export const skills = [
  {
    group: 'What I use every day',
    items: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'TypeScript', 'React', 'React Router', 'Tailwind CSS', 'Vite', 'Git & GitHub'],
  },
  {
    group: 'Comfortable with',
    items: ['Bootstrap', 'REST APIs', 'Chart.js', 'Responsive design', 'Figma', 'Jira', 'Vercel'],
  },
  {
    group: 'Back-end, getting there',
    items: ['Node.js', 'Express', 'MongoDB', 'JWT auth', 'SQL / MySQL', 'Python'],
  },
]
