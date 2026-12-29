export const EMAIL = 'amanualewunetu15@gmail.com'
export const GITHUB = 'https://github.com/Amanual-ew'
export const LINKEDIN = 'https://www.linkedin.com/in/amanual-ewunetu-0b0676285?utm_source=share_via&utm_content=profile&utm_medium=member_android'
export const PHONE = '+251969096452'
export const PHONE_DISPLAY = '+251 969 096 452'
export const TELEGRAM = 'https://t.me/amanu_ew2'
export const TELEGRAM_USERNAME = '@amanu_ew2'
export const CV = '/Amanual_Ewunetu_CV.pdf'

export const FACTS = [
  ['Location', 'Addis Ababa, Ethiopia'],
  ['Education', 'BSc Computer Science, Debre Tabor University'],
  ['Currently', 'Full Stack Development at IBT College'],
  ['Main stack', '.NET/C#, Node.js, Next.js, TypeScript, PostgreSQL'],
]

export const EDUCATION = [
  ['BSc in Computer Science', 'Debre Tabor University'],
  ['Full Stack Development (in progress)', 'IBT College, Addis Ababa'],
]

export const PROJECTS = [
  {
    name: 'Sheger Wheels',
    tone: 'light', featured: true,
    summary: 'Car owners in Addis Ababa list vehicles and renters book them by the day, with owner approval and admin review.', kind: 'Peer-to-peer car rental marketplace', 
    category: 'Full-Stack',
    title: 'Rent a car from local owners', url: 'sheger-wheels-next-amanual-ewunetu.vercel.app',
    live: 'https://sheger-wheels-next-amanual-ewunetu.vercel.app/', src: 'https://github.com/Amanual-ew/sheger-wheels',
    image: '/images/sheger-wheels.png',
    fallback: 'https://sheger-wheels-next-amanual-ewunetu.vercel.app/sheger-wheels-og.png',
    overview: 'A marketplace where car owners in Addis Ababa list their vehicles and renters book them by the day. Owners approve every request, and an admin reviews each listing before it appears in search. Payments are simulated, so no real money moves.',
    features: [
      'Search and filter cars by neighbourhood, price, transmission and seats',
      'Booking requests that owners confirm or decline',
      'Owner dashboard for listings, availability, earnings and reviews',
      'Renter dashboard to track trips and leave reviews, with owner replies',
      'Admin review of new listings and a dispute process',
      'Simulated TeleBirr checkout',
    ],
    chips: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'NextAuth'],
  },
  {
    name: 'TradeEthiopia Smart Task Manager',
    tone: 'dark', featured: true,
    summary: 'Tasks, subtasks and calendar views, with email reminders 24 hours before each deadline.',
    kind: 'Full-Stack Task Management Platform',
    
    category: 'Full-Stack',
    title: 'Plan tasks, manage deadlines, and stay productive',
    url: 'smart-task-manager-dun-kappa.vercel.app',
    live: 'https://smart-task-manager-dun-kappa.vercel.app/',
    overview: 'A full-stack productivity platform designed to help individuals organize tasks, manage deadlines, and track their progress. Users can create tasks and subtasks, organize work with custom categories, and plan activities using daily, weekly, and yearly calendar views. The platform also provides automated email reminders 24 hours before deadlines, even when users are logged out.',
    features: [
      'Secure authentication with OTP verification',
      'Google authentication integration',
      'Task creation, editing, and deletion',
      'Subtask management with live completion progress',
      'Task priorities and status tracking',
      'Custom personal task categories',
      'Daily, weekly, and yearly calendar views',
      'Automated 24-hour deadline email reminders',
      'Background reminder scheduling',
      'Timezone-aware scheduling for Africa/Addis_Ababa',
      'Responsive productivity dashboard',
    ],
    chips: [
      'React',
      'TypeScript',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
      'JWT',
      'Google OAuth',
      'Vercel',
      'Railway',
    ],
  },
  {
    name: 'Social Media Analysis System',
    tone: 'teal', featured: true,
    summary: 'A dashboard for comparing customer activity and managing posts over any date range.',
    kind: 'Social Media Analytics Platform',
    category: 'Data Analytics',
    title: 'Turn social media data into meaningful insights',
    url: 'github.com/Amanual-ew/socialmedia-analysis',
    src: 'https://github.com/Amanual-ew/socialmedia-analysis',
    image: '/images/social-media-analysis.png',
    overview: 'A full-stack social media analytics application built with C# and React. It provides an interactive dashboard for analyzing customer activity, comparing performance, managing posts, and visualizing social media data over customizable date ranges.',
    features: [
      'Interactive analytics dashboard',
      'Customer activity tracking and comparison',
      'Social media post management',
      'Data upload and analysis',
      'Interactive charts and data visualization',
      'Custom date-range filtering',
    ],
    chips: ['C#', 'React'],
  },

  {
    name: 'Addis Eats',
    tone: 'rust',
    summary: 'Order Ethiopian dishes online, with a live order board for kitchen staff.', kind: 'Food ordering web app', 
    title: 'Delicious Ethiopian food, delivered to you',
    category: 'Frontend', url: 'addis-eats-next-jowh.vercel.app',
    live: 'https://addis-eats-next-jowh.vercel.app/', src: 'https://github.com/Amanual-ew/addis-eats',
    image: '/images/addis-eats.png',
    fallback: 'https://addis-eats-next-jowh.vercel.app/opengraph-image.png',
    overview: 'A responsive web app for ordering Ethiopian dishes such as Doro Wat, Tibs and Kitfo. Customers browse the menu, fill a cart and place an order, while the kitchen sees incoming orders on a staff board.',
    features: [
      'Menu browsing',
      'Shopping cart management',
      'Order placement and order tracking',
      'Kitchen board for staff',
    ],
    chips: ['React', 'Next.js'],
  },
 
  {
    name: 'Debre Tabor City Food Delivery',
    tone: 'light',
    summary: 'My final-year project: food ordering and delivery management for Debre Tabor City.', kind: 'University graduation project', 
    category: 'Full-Stack',
    title: 'Food delivery for Debre Tabor City', url: 'github.com/Amanual-ew',
    src: 'https://github.com/Amanual-ew/Food_delivery_system_for_Debretabor_city',
    overview: 'My final-year Computer Science project: a web-based food ordering and delivery management system built for Debre Tabor City.',
    features: [
      'Food ordering for customers',
      'Delivery management',
      'Relational database design with MySQL',
    ],
    chips: ['PHP', 'MySQL'],
  },

  {
    name: 'Amanu AI',
    tone: 'dark',
    summary: 'A Telegram chatbot that handles text and images and remembers the conversation.',
    kind: 'AI-Powered Telegram Bot',
    category:'AI & Automation',
    
    title: 'Your personal AI assistant on Telegram',
    url: 't.me/amanu_ai_bot',
    live: 'https://t.me/amanu_ai_bot',
    src: 'https://github.com/Amanual-ew/telegram-ai-bot',
    overview: 'An AI-powered Telegram chatbot built to provide conversational assistance through text and image interactions. It uses Cloudflare Workers for serverless processing and Cloudflare KV for maintaining conversation history.',
    features: [
      'AI-powered text conversations',
      'Image understanding integration',
      'Conversation history and memory',
      'User commands: /start, /help and /clear',
      'Telegram Bot API integration',
      'Serverless deployment with Cloudflare Workers',
    ],
    chips: [
      'JavaScript',
      'Telegram Bot API',
      'Cloudflare Workers',
      'Cloudflare KV',
      'Groq API',
    ],
   },
    {
    name: 'Fyda Health',
    tone: 'teal',
    summary: 'A modular healthcare management backend built with ASP.NET Core.',
    kind: 'Healthcare management platform',
    
    category: 'Backend',
    title: 'Building a modular healthcare management system',
    url: '',
    live: '',
    src: 'https://github.com/Amanual-ew/Fayda_health',
    image: '/images/fyda-health.png',
    fallback: '',
    overview: 'A healthcare management platform built with ASP.NET Core and C#. The backend follows a modular architecture, organizing healthcare-related functionality into independent modules with shared services, centralized configuration, authentication, and API documentation. Designed to provide a maintainable foundation for healthcare application workflows.',
    features: [
      'Modular architecture for organizing healthcare-related functionality',
      'RESTful API development using ASP.NET Core',
      'JWT-based authentication support',
      'Centralized configuration and dependency injection',
      'Input validation using FluentValidation',
      'API documentation with Swagger and OpenAPI',
      'Dedicated test project for application quality',
    ],
    chips: ['C#', '.NET 10', 'ASP.NET Core', 'JWT', 'FluentValidation', 'Swagger'],
  },

]

export const SKILLS = [
  ['Frontend', ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Tailwind CSS']],
  ['Backend', ['.NET/C#', 'Node.js', 'Express.js', 'PHP', 'Python', 'Prisma', 'NextAuth', 'REST APIs']],
  ['Databases', ['PostgreSQL', 'MySQL', 'MongoDB']],
  ['Tools', ['Git', 'GitHub', 'VS Code', 'Vercel', 'Railway', 'Responsive design']],
]
