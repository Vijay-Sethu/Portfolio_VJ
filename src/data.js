import waterpandaDashboard from './images/waterpanda/dashboard.png';
import chitbookDashboard from './images/chitbook/chitbook.png';
import inventoryDashboard from './images/Inventory Management/inventory.png';
import shopIqDashboard from './images/shopIQ/Home.png';
import resume from './files/VIJAY_S_FullStack_Developer_resume.pdf';

export const profile = {
  name: 'Vijay',
  role: 'Software Developer',
  email: 'vijayd292@gmail.com',
  github: 'https://github.com/Vijay-Sethu',
  linkedin: 'https://www.linkedin.com/in/vijay-s-938b1a134',
  resume,
};

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Work', href: '#work' },
  { label: 'Contact', href: '#contact' },
];

export const experiences = [
  { period: '2025 - Present', role: 'Technical Lead', company: 'HCL', location: 'India', description: 'Working on the HP E-Commerce platform using the WCS framework, JSP, React.js, SQL and JavaScript to drive feature delivery and scalable front-end development.', tech: ['JavaScript','React.js', 'React Native', 'SQL', 'Node.js', 'Next.js', 'Nest.js'], current: true },
  { period: '2022 - 2025', role: 'Software Developer', company: 'Deeplore Technology', location: 'Chennai', description: 'Developing data-driven web applications with a strong focus on front-end architecture, API integration, user experience and scalable application development.', tech: ['JavaScript', 'React.js', 'Node.js', 'REST APIs', 'Springboot', 'MongoDB'] },
  { period: '2021 - 2022', role: 'UI Developer', company: 'BugTreat Technologies', location: 'Madurai', description: 'Built responsive and user-focused websites while transforming design concepts into reusable and maintainable front-end interfaces.', tech: ['HTML5', 'CSS3', 'SASS', 'jQuery', 'Bootstrap'] },
  { period: '2019 - 2021', role: 'Service Delivery Executive', company: 'Neeyamo Enterprise Solutions', location: 'Madurai', description: 'Managed client-facing operations, daily workflows and service delivery while developing strong communication, problem-solving and process-management skills.', tech: [] },
];

export const skills = {
  Frontend: ['React', 'React Native', 'Next', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap', 'Responsive Design'],
  Backend: ['Node.js', 'Nest', 'Spring Boot', 'REST API'],
  Database: ['MongoDB', 'SQL'],
  Tools: ['Git', 'GitHub', 'VS Code', 'Figma'],
};

export const projects = [
  {
    id: 'shopiq',
    name: 'ShopIQ',
    category: 'E-Commerce',
    type: 'AI shopping platform',
    status: 'Live',
    year: '2026',
    featured: true,
    image: shopIqDashboard,
    website: 'https://shopiq-frontend-sga0.onrender.com/',
    description: 'An AI shopping experience for product discovery, live deals, price tracking and smarter purchase comparisons.',
    tech: ['React', 'JavaScript', 'REST API', 'Responsive UI'],
    metrics: ['Live Deals', 'Price Tracking', 'Product Comparison'],
    accent: 'violet',
    github: '',
    details: {
      problem: 'Shoppers needed a clearer way to find relevant products and compare deals.',
      approach: 'Built a focused shopping experience around search, live offers, price tracking and product comparison.',
      solution: 'A responsive AI shopping interface that brings product discovery and deal information into one flow.',
      platforms: 'Responsive web experience for product search, deals, price history and shopping recommendations.',
      contribution: 'Front-end implementation, responsive interface design and API-driven shopping views.',
      results: 'A streamlined experience that helps users evaluate products and discover better deals.',
    },
  },
  {
    id: 'waterpanda',
    name: 'WaterPanda',
    category: 'Full-Stack',
    type: 'Operations platform',
    status: 'Live',
    year: '2026',
    featured: true,
    image: waterpandaDashboard,
    website: 'https://www.waterpanda.in/',
    description: 'Modern water delivery management for customers, orders, inventory, riders, trips and delivery operations.',
    tech: ['React', 'Node.js', 'Mysql', 'React Native', 'Tailwind CSS'],
    metrics: ['Real-time Dispatch', 'Multi-role Auth', '40% Faster Ops'],
    accent: 'cyan',
    github: '',
    details: {
      problem: 'A delivery operation needed one clear source of truth.',
      approach: 'Mapped the team workflow into focused, role-aware screens.',
      solution: 'A responsive platform that keeps orders moving from purchase to doorstep.',
      platforms: 'We developed a Customer Mobile App, Rider Mobile App and Admin Dashboard. Both mobile apps support Android and iOS.',
      contribution: 'Product thinking, front-end architecture, API integration and interface implementation.',
      results: 'Less context switching and a clearer daily operating rhythm.',
    },
  },
  {
    id: 'chitbook-app',
    name: 'Impon ChitBook App',
    category: 'Business Management',
    type: 'Customer and payment management',
    status: 'Live',
    year: '2025',
    featured: true,
    image: chitbookDashboard,
    website: 'https://vbchit.panchalohamsilverjewellery.com/home',
    description: 'A customer and payment management app for tracking chit subscriptions, dues, payment history and collection activity.',
    tech: ['React', 'JavaScript', 'REST API', 'Charts'],
    metrics: ['Dynamic Aggregations', 'Interactive Charts', 'Sub-second Querying'],
    accent: 'violet',
    github: '',
    details: {
      problem: 'Customer records and payment activity needed a clearer operational view.',
      approach: 'Organized customer details, due tracking and payment history into focused workflows.',
      solution: 'A responsive management app for monitoring customers, collections and payment status.',
      contribution: 'UI systems, responsive data views and API-driven states.',
      results: 'A faster way to manage customer accounts and stay on top of due payments.',
    },
  },
  {
    id: 'inventory-management',
    name: 'Inventory Management',
    category: 'Business Management',
    type: 'Inventory management app',
    status: 'GitHub Only',
    year: '2025',
    featured: false,
    image: inventoryDashboard,
    website: '',
    description: 'A streamlined inventory management app for tracking products, stock levels, orders and fulfillment activity.',
    tech: ['HTML5', 'SASS', 'JavaScript', 'Bootstrap'],
    metrics: ['Stock Tracking', 'Order Management', 'Fulfillment Visibility'],
    accent: 'orange',
    github: 'https://github.com/Vijay-Sethu/Print-on-Demand-Order.git',
    details: {
      problem: 'Stock and order information needed a single, reliable workspace.',
      approach: 'Organized inventory, orders and fulfillment into focused operational views.',
      solution: 'A responsive app for monitoring stock levels and managing print-on-demand orders.',
      contribution: 'UI systems, responsive data views and workflow implementation.',
      results: 'Clearer inventory visibility and smoother order fulfillment.',
    },
  },
];

export const thinking = [
  ['01', 'Understand', 'Understand the problem before writing the solution.'],
  ['02', 'Build', 'Create interfaces that feel as good as they function.'],
  ['03', 'Improve', 'Measure, learn, refine and keep moving.'],
];
