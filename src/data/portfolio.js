export const profile = {
  name: 'Akansha Amarkant Jha',
  role: 'Web Developer',
  location: 'Ghansoli, Maharashtra',
  email: 'akanshajhawork@gmail.com',
  phone: '9324779527',
  github: 'https://github.com/AkanshaSpark',
  resume: '/Akansha_Jha_Resume.pdf',
  objective:
    'Web Developer with 6 months of experience in developing responsive web applications using React.js, Node.js, and RESTful APIs. Skilled in building scalable solutions and writing clean, maintainable code.',
};

export const stats = [
  { value: '6', label: 'Months of experience' },
  { value: '3', label: 'Professional roles' },
  { value: '3', label: 'Featured projects' },
  { value: '8.32', label: 'MCA grade' },
];

export const skills = [
  { group: 'Languages', items: ['JavaScript', 'Dart', 'SQL', 'C#'] },
  { group: 'Frameworks & Libraries', items: ['React.js', 'Node.js', 'Express.js', 'Flutter', 'ASP.NET MVC', '.NET Framework'] },
  { group: 'Web Technologies', items: ['HTML5', 'CSS3', 'Bootstrap', 'Tailwind CSS', 'RESTful APIs'] },
  { group: 'Databases, Tools & IDEs', items: ['MongoDB', 'PostgreSQL', 'SQL Server (SSMS)', 'VS Code', 'Git', 'GitHub', 'Postman', 'Visual Studio'] },
  { group: 'Professional Skills', items: ['Adaptability', 'Time Optimization', 'Decision Making', 'Stakeholder Communication'] },
];

export const experience = [
  {
    role: 'Web Development Intern', company: 'Cognifyz Technologies (Remote)', period: 'Jun 2026 – Jul 2026', accent: 'mint',
    points: [
      'Built responsive web pages and interactive JavaScript components, including a calculator, dynamic UI elements, and navigation systems.',
      'Used HTML, CSS, Bootstrap, and vanilla JavaScript to deliver responsive interfaces.',
      'Implemented CSS media queries and mobile-first navigation patterns.',
    ],
  },
  {
    role: 'Software Developer (Trainee)', company: 'CognexiaAI LLP Pvt Ltd', period: 'Feb 2026 – May 2026', accent: 'coral',
    points: [
      'Developed a multi-module Flutter travel booking app with Bus, Hotel, Cab, Holidays, Train, and Flight services.',
      'Built responsive UI and booking workflows for Android and iOS.',
      'Integrated Node.js REST APIs for booking, authentication, and travel data, using PostgreSQL for user and booking data.',
    ],
  },
  {
    role: 'WordPress Developer Intern', company: 'MCM Pvt Ltd', period: 'Jan 2026 – Feb 2026', accent: 'mint',
    points: [
      'Developed and maintained responsive WordPress websites with smooth desktop and mobile performance.',
      'Customized themes and plugins based on client requirements to enhance website functionality and user experience.',
      'Worked on website updates, content management, bug fixing, and performance optimization.',
    ],
  },
];

export const projects = [
  {
    title: 'ResumeCoPilot', type: 'AI-powered resume analyzer', featured: 'resumecopilot', stack: ['React.js', 'TypeScript', 'Node.js', 'Express.js', 'PostgreSQL', 'Gemini AI'],
    description: 'An AI-powered resume analyzer that evaluates ATS compatibility, identifies missing keywords, and generates improvement suggestions.',
    highlights: [
      'Integrated Gemini AI for resume optimization, cover-letter generation, and personalized interview questions.',
      'Added PDF and DOCX parsing with a responsive React interface.',
      'Built secure JWT authentication with PostgreSQL and Prisma ORM.',
    ],
  },
  {
    title: 'Placement Cell Management System', type: 'Campus recruitment platform', stack: ['ASP.NET MVC', 'Entity Framework', 'SQL Server', 'SSMS', 'Bootstrap'],
    description: 'A web-based system that automates campus recruitment and student placement processes.',
    highlights: [
      'Built modules for student profiles, company registration, job postings, application tracking, and placement reporting.',
      'Used ASP.NET MVC, Entity Framework, and SQL Server for secure, scalable backend functionality.',
    ],
  },
  {
    title: 'Lumikart', type: 'AI-assisted e-commerce application', stack: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Gemini API'],
    description: 'A full-stack MERN e-commerce application with product discovery, search, cart, and checkout functionality.',
    highlights: [
      'Built dynamic product listings, category filters, and real-time search.',
      'Integrated the Gemini API chatbot for product discovery, recommendations, and shopping queries.',
      'Implemented JWT authentication, cart quantity management, order summaries, and checkout.',
    ],
  },
];

export const certifications = [
  'Swayam NPTEL — IoT (Internet of Things)',
  'Burlington Advanced English',
  'Academic Rank Holder — Graduation',
];

export const education = [
  { degree: 'MCA (Master of Computer Applications)', school: "NCRD's Sterling Institute of Management Studies, Nerul", detail: '2024 – 2026 | Grade: 8.32' },
  { degree: 'BSc IT', school: 'Tilak College of Arts, Commerce and Science, Mumbai University', detail: '2021 – 2024 | CGPA: 9.60' },
];
