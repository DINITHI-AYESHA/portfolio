export const profiles = {
  linkedin: 'https://www.linkedin.com/in/dinithi-fernando-df',
  github: 'https://github.com/DINITHI-AYESHA',
  medium: 'https://medium.com/@dinithifernando',
};

export const roles = [
  'a Business Analyst',
  'a Project Manager',
  'a Software Engineer',
  'a Web Developer',
];

export const projects = [
  {
    name: 'Emora',
    category: 'Mobile app · Music discovery',
    motif: 'wave',
    mark: 'E',
    accent: '#ACADFF',
    panel: '#212044',
    logo: 'https://raw.githubusercontent.com/niruban-codes/Emora/HEAD/frontend/assets/images/logo.png',
    description:
      'Emora recommends music based on the emotion detected in a photo. I worked on connecting facial emotion detection with the recommendation flow, so a listener can move from a photo to a playlist.',
    stack: ['Flutter', 'Flask', 'DeepFace', 'Firebase'],
    github: 'https://github.com/niruban-codes/Emora',
  },
  {
    name: 'Veloce',
    category: 'Business intelligence · Logistics',
    motif: 'route',
    mark: 'V›',
    accent: '#84B7FF',
    panel: '#122747',
    description:
      'A Power BI project exploring delivery performance in the Olist marketplace. The dashboard brings order value, freight costs and late deliveries together so an analyst can investigate where service breaks down.',
    stack: ['Power BI', 'Power Query', 'DAX'],
    github:
      'https://github.com/DINITHI-AYESHA/Veloce-Olist-Operations-SLA-Intelligence-Platform',
  },
  {
    name: 'AcaScope',
    category: 'Education · Student analytics',
    motif: 'bars',
    mark: 'A',
    accent: '#91D7FF',
    panel: '#102B40',
    logo: 'https://raw.githubusercontent.com/DINITHI-AYESHA/AcaScope/HEAD/assets/acascope-logo.png',
    description:
      'My individual student performance analytics project. I’m building a way for educators to explore grades, follow performance patterns and identify students who may benefit from earlier support.',
    stack: ['Python', 'Flask', 'Pandas', 'Plotly'],
    github: 'https://github.com/DINITHI-AYESHA/AcaScope',
  },
  {
    name: 'Jay Fit Zone',
    category: 'Web platform · Fitness',
    motif: 'pulse',
    mark: 'JF',
    accent: '#A4AEFF',
    panel: '#202744',
    description:
      'A gym management platform for memberships, payments and fitness support. I integrated the visitor chatbot so prospective members can ask about packages, facilities and opening hours.',
    stack: ['React', 'FastAPI', 'PostgreSQL', 'Cloudflare Workers'],
    github: 'https://github.com/Geethma85/Jay-Fit-Zone',
  },
];

// Once you have copied a certificate photo into assets,
// replace its image: null with require('./assets/your-file.jpg').
export const certificates = [
  {
    title: 'Data Analytics Essentials',
    issuer: 'Cisco',
    image: null,
    credentialUrl: '/certificates/cisco-data-analytics.pdf',
  },
  {
    title: 'Python for Beginners',
    issuer: 'University of Moratuwa',
    image: null,
    credentialUrl: '',
  },
  {
    title: 'Emerging Technologies',
    issuer: 'IBM SkillsBuild',
    image: null,
    credentialUrl: '',
  },
  {
    title: 'Agile Project Management Professional Certificate',
    issuer: 'LinkedIn Learning',
    image: null,
    credentialUrl: '',
  },
];

export const volunteering = [
  {
    title: 'Rotaract Club',
    role: 'Clean Water and Sanitation · SDG 6',
    description:
      'I contributed to community activities and awareness programmes on water conservation and hygiene.',
    image: require('./assets/water.jpeg'),
  },
  {
    title: 'PearlHack',
    role: 'Secretary team',
    description:
      'I helped the hackathon organizing team coordinate activities, communicate with participants and keep event-day work moving.',
    image: require('./assets/writting.jpg'),
  },
];