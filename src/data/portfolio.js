import resumePilotImage from '../assets/images/resumecopilot.png';

export const profile = {
  name: 'Akansha Amarkant Jha',
  role: 'Web Developer',
  location: 'Ghansoli, Maharashtra',
  email: 'akanshajhawork@gmail.com',
  phone: '9324779527',
  github: 'https://github.com/AkanshaSpark',
  resume: '/Akansha_Jha_Resume.pdf',
  objective:
    'Web Developer with 8+ months of experience in developing responsive web applications using React.js, Node.js, and RESTful APIs. Skilled in building scalable solutions and writing clean, maintainable code. Immediate joiner.',
};

export const stats = [
  { value: '8+', label: 'Months of experience' },
  { value: '3', label: 'Professional roles' },
  { value: '2', label: 'Featured projects' },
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
    role: 'Junior Software Developer', company: 'PTS System & Solution', period: 'Aug 2026 – Present', accent: 'mint',
    projects: [
      {
        title: 'Almats PPS', stack: 'Flutter Web · Node.js · Express.js · SQL Server · SAP Business One',
        points: [
          'Developed a production-grade Flutter Web PPS application integrated with Node.js, Express.js, SQL Server, and SAP Business One for end-to-end production workflows.',
          'Implemented machine scheduling, rescheduling, machine allocation, production closure, and inventory transfer using REST APIs and SAP Service Layer.',
          'Managed API integration, validation, testing, and deployment to reliably synchronize production data between the web application and SAP B1.',
        ],
      },
      {
        title: 'SAP AI Assistant', stack: 'Flutter / React · Node.js · AI', status: 'In development',
        points: [
          'Developing an AI-powered web assistant integrated with SAP Business One for natural-language interaction with real-time enterprise data.',
          'Building a secure Node.js API layer connecting the AI assistant with SAP APIs, business logic, and real-time data retrieval.',
          'Designing conversational workflows for querying SAP data, generating contextual responses, and simplifying production and business operations.',
        ],
      },
    ],
  },
  {
    role: 'Junior Software Developer Trainee', company: 'CognexiaAI · Safar App', period: 'Feb 2026 – May 2026', accent: 'coral',
    points: [
      'Developed a multi-module Flutter travel booking app with Bus, Hotel, Cab, Holidays, Train, and Flight services.',
      'Built responsive UI and booking workflows for Android and iOS.',
      'Integrated Node.js REST APIs for booking operations, authentication, and real-time travel data management, using PostgreSQL for user, booking, and related data.',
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
    title: 'ResumePilot AI', type: 'AI-powered resume analyzer', featured: 'resumecopilot', image: resumePilotImage, stack: ['React.js', 'TypeScript', 'Node.js', 'Express.js', 'PostgreSQL', 'Gemini AI'],
    description: 'An AI-powered resume analyzer that evaluates ATS compatibility, identifies missing keywords, and generates improvement suggestions.',
    highlights: [
      'Integrated Gemini AI for resume optimization, cover-letter generation, and personalized interview questions.',
      'Added PDF and DOCX parsing with a responsive React interface.',
      'Built secure JWT authentication with PostgreSQL and Prisma ORM.',
    ],
  },
  {
    title: 'Lumikart', type: 'AI-assisted e-commerce application', stack: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Gemini API'],
    description: 'A full-stack MERN e-commerce application with dynamic product listings, category filters, real-time search, and AI-assisted product discovery.',
    highlights: [
      'Built dynamic product listings, category filters, and real-time search.',
      'Integrated the Gemini API chatbot for product discovery, recommendations, and shopping queries.',
      'Implemented secure registration, login, and session management using JWT-based authorization.',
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
