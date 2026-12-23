/**
 * Single source of truth for Nandani Khandelwal's portfolio.
 * Verified against https://github.com/Nandani126 public repositories.
 *
 * Asset paths use relative './...' URLs so the app works identically on
 * localhost, GitHub Pages (/Portfolio/), and custom domains.
 */

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Credentials', href: '#credentials' },
  { label: 'Contact', href: '#contact' },
];

export const profile = {
  name: 'Nandani Khandelwal',
  firstName: 'Nandani',
  initials: 'NK',
  roleTitle: 'Data Analyst | Business Intelligence Enthusiast',
  heroGreeting: "Hello, I'm Nandani Khandelwal",
  heroHeadline: 'Turning Data Into Meaningful Insights.',
  heroSubtitle: 'Data Analyst | Power BI | SQL | Python | Tableau',
  heroDescription:
    'Passionate about transforming raw data into meaningful insights through data analytics, interactive dashboards and business intelligence.',
  availabilityLabel: 'Available for Opportunities',
  targetFocus: 'Open to Data Analyst & BI Roles',
  location: 'Jaipur, Rajasthan, India',
  email: 'nandanikhandelwal26@gmail.com',
  phone: '+91-8107319142',
  phoneHref: 'tel:+918107319142',
  linkedin: 'https://linkedin.com/in/nandani-khandelwal',
  linkedinLabel: 'linkedin.com/in/nandani-khandelwal',
  github: 'https://github.com/Nandani126',
  githubLabel: 'github.com/Nandani126',
  // Verified profile photo pulled from https://github.com/Nandani126
  photoUrl: './images/profile.jpg',
  resumeUrl: './resume/Nandani_Khandelwal_Resume.pdf',
  resumeFileName: 'Nandani_Khandelwal_Resume.pdf',
};

export const about = {
  lead: 'An analytical thinker bridging raw data, structured modeling, and clear business storytelling.',
  paragraphs: [
    'I am an MCA student with a BCA background and hands-on experience in dashboard development, data analysis and backend development.',
    'I have worked with Power BI, Tableau, SQL, Python and Excel to analyze datasets, build interactive dashboards and generate meaningful business insights.',
    'I also completed a four-month Laravel traineeship at APPNWEB Technologies, where I gained practical exposure to backend development, database handling and debugging.',
    'I enjoy solving problems through data and continuously improving my technical skills.',
  ],
  highlights: [
    {
      label: 'Current Program',
      value: 'MCA (2025–2027)',
      detail: 'JECRC University · 8.03 CGPA',
    },
    {
      label: 'Academic Honor',
      value: '1st Position',
      detail: 'BCA Third Year · 75.3%',
    },
    {
      label: 'Industry Exposure',
      value: '4 Months',
      detail: 'Laravel Trainee · APPNWEB',
    },
    {
      label: 'Core Focus',
      value: 'BI & Analytics',
      detail: 'Power BI · Tableau · SQL · Python',
    },
  ],
  workflowPillars: [
    {
      step: '01',
      title: 'Clean & Model',
      description:
        'Preparing raw datasets, handling inconsistencies, and shaping structured tables using Power Query, Excel, and SQL.',
    },
    {
      step: '02',
      title: 'Analyze & Measure',
      description:
        'Writing analytical SQL queries, pivot-table validations, and reusable DAX measures to uncover meaningful trends.',
    },
    {
      step: '03',
      title: 'Visualize & Report',
      description:
        'Designing interactive Power BI and Tableau dashboards focused on KPI clarity, comparisons, and decision support.',
    },
  ],
};

export const skillCategories = [
  {
    id: 'analytics',
    title: 'Data Analytics',
    subtitle: 'Querying, analysis, and core analytical tooling',
    accent: 'electric',
    icon: 'BarChart3',
    skills: [
      { name: 'Power BI', tag: 'BI Platform' },
      { name: 'Tableau', tag: 'Visual Analytics' },
      { name: 'Python', tag: 'Data Analysis' },
      { name: 'Excel', tag: 'Pivot & Validation' },
      { name: 'SQL', tag: 'Relational Querying' },
    ],
  },
  {
    id: 'modeling',
    title: 'Data Preparation & Modelling',
    subtitle: 'Shaping raw inputs into analytics-ready models',
    accent: 'violet',
    icon: 'Layers',
    skills: [
      { name: 'Power Query', tag: 'ETL & Shaping' },
      { name: 'DAX', tag: 'Measures & KPIs' },
    ],
  },
  {
    id: 'visualization',
    title: 'Data Visualization',
    subtitle: 'Translating findings into executive-ready visuals',
    accent: 'cyan',
    icon: 'PieChart',
    skills: [
      { name: 'Interactive Dashboards', tag: 'Self-Service BI' },
      { name: 'KPI Reporting', tag: 'Performance Tracking' },
      { name: 'Trend Analysis', tag: 'Pattern Discovery' },
      { name: 'Canva', tag: 'Visual Presentation' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    subtitle: 'Application logic and relational database grounding',
    accent: 'indigo',
    icon: 'Code2',
    skills: [{ name: 'Laravel', tag: 'PHP Framework' }],
  },
  {
    id: 'soft',
    title: 'Soft Skills',
    subtitle: 'Collaborative habits for analytical problem solving',
    accent: 'mixed',
    icon: 'Sparkles',
    skills: [
      { name: 'Analytical Thinking', tag: 'Core Strength' },
      { name: 'Problem Solving', tag: 'Core Strength' },
      { name: 'Team Collaboration', tag: 'Workstyle' },
      { name: 'Communication', tag: 'Storytelling' },
      { name: 'Time Management', tag: 'Execution' },
    ],
  },
];

export const projects = [
  {
    id: 'restaurant-ratings',
    number: '01',
    title: 'Restaurant Ratings Analysis',
    category: 'Power BI · SQL · Excel',
    previewType: 'restaurant',
    technologies: ['Power BI', 'SQL', 'Excel', 'Power Query', 'DAX'],
    overview:
      'Built a 5-page interactive Power BI dashboard analyzing 130 restaurants, 23 cuisines, and 138 consumer profiles across 4 cities and 3 states in Mexico.',
    problemStatement:
      'Raw restaurant datasets spanning consumers, preferred cuisines, ratings, and restaurant attributes needed structured cleaning, relational modeling, and validation before comparing food, service, and overall satisfaction trends.',
    keyFeatures: [
      'Cleaned raw data using Power Query and created calculated DAX columns (AgeGroup, Food/Service/Overall Rating Categories).',
      'Modeled relational tables (Consumers, Consumer Preferences, Ratings, Restaurants, Cuisines) and queried pricing and rating trends with SQL.',
      'Built 5 interactive report pages: Home, Dining, Hospitality, Behavior, and Review, highlighting top restaurants and cuisine demand.',
      'Validated data and performed pivot-table analysis in Excel; key insights include Mexican as top cuisine and 61% public-transport usage.',
    ],
    githubUrl: 'https://github.com/Nandani126/Restaurant-Ratings-Analysis',
    githubLabel: 'View GitHub Repo',
    isRepoVerified: true,
    liveUrl: null,
    // Real screenshots fetched directly from github.com/Nandani126/Restaurant-Ratings-Analysis
    screenshotUrl: './images/projects/restaurant-1.png',
    isRealScreenshot: true,
    gallery: [
      { src: './images/projects/restaurant-1.png', label: 'Home Overview' },
      { src: './images/projects/restaurant-2.png', label: 'Dining Insights' },
      { src: './images/projects/restaurant-3.png', label: 'Hospitality' },
      { src: './images/projects/restaurant-4.png', label: 'Consumer Behavior' },
      { src: './images/projects/restaurant-5.png', label: 'Ratings & Review' },
      { src: './images/projects/restaurant-er.png', label: 'ER Diagram' },
    ],
  },
  {
    id: 'hr-analytics',
    number: '02',
    title: 'HR Analytics Dashboard',
    category: 'Tableau · Excel',
    previewType: 'hr',
    technologies: ['Tableau', 'Excel'],
    overview:
      'Developed an interactive Tableau dashboard (HR Analytics Dashboard Project.twb) with KPI visuals for employee attrition, workforce demographics, job satisfaction, and departmental comparisons.',
    problemStatement:
      'HR teams need a unified view of attrition across departments, age groups, gender, and education fields rather than reviewing disconnected spreadsheets manually.',
    keyFeatures: [
      'Built dedicated Tableau views: KPI Overview, Department-wise Attrition, Attrition by Gender, and Education Field-wise Attrition.',
      'Visualized Attrition Rate by Gender across Age Groups, Employee Count by Age Group, and Job Satisfaction Ratings.',
      'Tracked attrition rate, average tenure, and headcount to support workforce planning and HR decision-making.',
      'Cleaned HR datasets and used Excel pivot tables for validation and trend analysis.',
    ],
    githubUrl: 'https://github.com/Nandani126/HR-Analytics-DashBoard',
    githubLabel: 'View GitHub Repo',
    isRepoVerified: true,
    liveUrl: null,
    screenshotUrl: './images/projects/hr-analytics-preview.png',
    isRealScreenshot: false,
    gallery: [
      { src: './images/projects/hr-analytics-preview.png', label: 'Dashboard Layout' },
    ],
  },
  {
    id: 'superstore-sales',
    number: '03',
    title: 'Superstore Sales Dashboard',
    category: 'Power BI · DAX · Power Query',
    previewType: 'superstore',
    technologies: ['Power BI', 'Excel', 'Power Query', 'DAX'],
    overview:
      'Developed a 2-page Power BI dashboard and 15-Day Sales Forecast (SUPER STORE SALES DASHBOARD.pbit) to analyze sales, profit, orders, customer segments, and regional performance.',
    problemStatement:
      'Sales, order, and customer data spanned multiple dimensions, making it difficult to track revenue growth, profit ratio, payment modes, and short-term sales forecasts in one view.',
    keyFeatures: [
      'Merged sales, order, and customer data using Power Query and created DAX measures for Sales, Profit, Orders, Quantity, revenue growth, and profit ratio.',
      'Built Page 1 visuals covering Monthly Sales & Profit YoY, Category & Sub-Category breakdowns, Customer Segments, Ship Category, and Payment Mode.',
      'Added Page 2 featuring a 15-Day Sales Forecast alongside State-wise interactive map analysis.',
      'Designed clear filters for executive-level exploration of regional and product trends.',
    ],
    githubUrl: 'https://github.com/Nandani126/SUPER-STORE-SALES-DASHBOARD',
    githubLabel: 'View GitHub Repo',
    isRepoVerified: true,
    liveUrl: null,
    screenshotUrl: './images/projects/superstore-sales-p1.png',
    isRealScreenshot: false,
    gallery: [
      { src: './images/projects/superstore-sales-p1.png', label: 'Page 1 · Overview' },
      { src: './images/projects/superstore-sales-p2.png', label: 'Page 2 · 15-Day Forecast' },
    ],
  },
];

export const experience = [
  {
    id: 'appnweb',
    company: 'APPNWEB Technologies',
    role: 'Laravel Trainee',
    duration: 'October 2024 – January 2025',
    length: '4 Months',
    location: 'India',
    type: 'Traineeship',
    responsibilities: [
      'Assisted in developing web applications using Laravel.',
      'Worked on backend logic and database handling.',
      'Debugged development issues and improved problem-solving skills.',
    ],
    technologies: ['Laravel', 'Backend Logic', 'Database Handling', 'Debugging'],
  },
];

export const education = [
  {
    id: 'mca',
    degree: 'Master of Computer Applications (MCA)',
    shortDegree: 'MCA',
    institution: 'JECRC University, Jaipur',
    duration: '2025–2027',
    scoreLabel: 'Current CGPA',
    scoreValue: '8.03',
    scoreNote: 'up to 2nd semester',
    status: 'Pursuing',
  },
  {
    id: 'bca',
    degree: 'Bachelor of Computer Applications (BCA)',
    shortDegree: 'BCA',
    institution: 'S.S. Jain Subodh College, Jaipur',
    duration: '2022–2025',
    scoreLabel: 'Percentage',
    scoreValue: '75.3%',
    scoreNote: '1st position in BCA Third Year',
    status: 'Completed',
  },
];

export const certifications = [
  {
    id: 'infosys-da',
    title: 'Data Analytics',
    issuer: 'Infosys Springboard',
    date: 'April 2026',
    description:
      'Completed the Data Analytics certification through Infosys Springboard, strengthening foundational analytics workflows and reporting concepts.',
    fileUrl: null,
    fileType: 'pdf',
  },
];

export const achievements = [
  {
    id: 'bca-first',
    title: '1st Position in BCA Third Year',
    institution: 'S.S. Jain Subodh College, Jaipur',
    period: '2024–2025 Academic Year',
    description:
      'Secured the first position in the third year of the Bachelor of Computer Applications program.',
  },
];

export const activities = [
  {
    id: 'doit-2023',
    title: 'DOIT Job Fair',
    year: '2023',
    role: 'Event Coordination & Operations',
    description: 'Supported event coordination and operations.',
  },
  {
    id: 'jewellery-2024',
    title: 'Jewellery Exhibition',
    year: '2024',
    role: 'Registrations & Record Management',
    description: 'Managed registrations and maintained participant records.',
  },
];

export const contactConfig = {
  web3FormsKey: import.meta.env.VITE_WEB3FORMS_KEY || '',
  formspreeEndpoint: import.meta.env.VITE_FORMSPREE_ENDPOINT || '',
};
