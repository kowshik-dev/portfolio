import erpc1 from '../assets/images/projects/erp-system/erp-01.png';
import erpc2 from '../assets/images/projects/erp-system/erp-02.png';
import erpc3 from '../assets/images/projects/erp-system/erp-03.png';
import erpc4 from '../assets/images/projects/erp-system/erp-04.png';
import erpc5 from '../assets/images/projects/erp-system/erp-05.png';
import erpc6 from '../assets/images/projects/erp-system/erp-06.png';
import erpc7 from '../assets/images/projects/erp-system/erp-07.png';
import toolkit1 from '../assets/images/projects/student-toolkit/student-toolkit-01.png';
import toolkit2 from '../assets/images/projects/student-toolkit/student-toolkit-02.png';
import toolkit3 from '../assets/images/projects/student-toolkit/student-toolkit-03.png';
import toolkit4 from '../assets/images/projects/student-toolkit/student-toolkit-04.png';

const profileImage = '/assets/images/profile/kowshik-profile.png';

export const person = {
  name: 'Kowshik', handle: 'kowshik-dev', role: 'Software Engineer',
  email: 'contact@kowshik.dev', location: 'Bangladesh', image: profileImage,
  availability: 'Available for selected projects',
};

export const navigation = [
  { label: 'About', href: '#about' }, { label: 'Journey', href: '#journey' },
  { label: 'Work', href: '#work' }, { label: 'Stack', href: '#stack' },
  { label: 'GitHub', href: '#github' }, { label: 'Contact', href: '#contact' },
];

export const heroRoles = ['full-stack products', 'secure REST APIs', 'developer-first experiences'];
export const skills = ['MongoDB', 'Express', 'React', 'Node.js', 'JavaScript', 'C / C++', 'Java', 'Linux'];

export const expertise = [
  { icon: 'layers', number: '01', title: 'Product Engineering', text: 'Turning requirements into clear, maintainable products with thoughtful user flows.' },
  { icon: 'code', number: '02', title: 'Frontend Systems', text: 'Responsive interfaces built around reusable components, accessibility, and polish.' },
  { icon: 'server', number: '03', title: 'Backend Logic', text: 'Reliable application logic, structured data, secure workflows, and practical APIs.' },
  { icon: 'terminal', number: '04', title: 'Systems Thinking', text: 'Understanding how the pieces connect—from low-level code to complete experiences.' },
];

export const journey = [
  { phase: 'Foundation', title: 'Learning how to think in code.', description: 'Programming fundamentals taught me to deconstruct hard problems, reason clearly, and build solutions one reliable step at a time.', skills: ['Problem solving', 'C / C++', 'Algorithms'], footnote: 'First principles' },
  { phase: 'Expansion', title: 'Connecting the full stack.', description: 'I moved from isolated concepts to understanding how interfaces, servers, databases, and product decisions work together.', skills: ['React', 'Node.js', 'MongoDB'], footnote: 'Systems thinking' },
  { phase: 'Building now', title: 'Turning knowledge into products.', description: 'Today I learn through shipping: full-stack applications, systems tools, open-source work, and increasingly deliberate engineering.', skills: ['Real projects', 'Open source', 'Iteration'], footnote: 'Keep shipping', current: true },
];

export const projects = [
  {
    id: 'erp', index: '01', title: 'ERP Management Architecture', shortTitle: 'ERP System',
    type: 'Systems engineering', category: 'Systems', language: 'C',
    description: 'A terminal-first enterprise management environment with secure roles, employee workflows, payroll calculations, and reliable local persistence.',
    impact: 'Designed as a complete operational workflow—not a collection of disconnected terminal screens.',
    technologies: ['C', 'File I/O', 'Role Access', 'Data Persistence'], repository: 'https://github.com/kowshik-dev/erp-c', cover: erpc2,
    gallery: [
      { src: erpc1, title: 'Secure terminal login' }, { src: erpc2, title: 'Admin control center' },
      { src: erpc3, title: 'Employee verification' }, { src: erpc4, title: 'Active employee session' },
      { src: erpc5, title: 'Administration directory' }, { src: erpc6, title: 'Privilege management' },
      { src: erpc7, title: 'Success verification' },
    ],
  },
  {
    id: 'toolkit', index: '02', title: 'Academic Assistant Application', shortTitle: 'StudentToolkit',
    type: 'Desktop productivity', category: 'Desktop', language: 'Java',
    description: 'A focused academic workspace for cover-page generation, CGPA tracking, grade analysis, and structured semester planning.',
    impact: 'Combines recurring student tasks into one practical, locally persisted application.',
    technologies: ['Java', 'Desktop UI', 'Local Storage', 'Academic Tools'], repository: 'https://github.com/kowshik-dev/StudentToolkit', cover: toolkit1,
    gallery: [
      { src: toolkit1, title: 'Cover page generator' }, { src: toolkit2, title: 'CGPA optimization matrix' },
      { src: toolkit3, title: 'Mark allocation report' }, { src: toolkit4, title: 'Semester grade planner' },
    ],
  },
];

export const socials = [
  { label: 'GitHub', href: 'https://github.com/kowshik-dev', icon: 'github' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/kowshik-dev/', icon: 'linkedin' },
  { label: 'Dev.to', href: 'https://dev.to/kowshik-dev', icon: 'code' },
  { label: 'Instagram', href: 'https://www.instagram.com/bykowshik/', icon: 'instagram' },
];
