import { ExperienceItem } from '@/types/project';

export const experiences: ExperienceItem[] = [
  {
    id: 'prodisyn-internship',
    company: 'ProDiSyn Innovations Pvt. Ltd.',
    role: 'Full Stack Intern',
    duration: 'June 2026 – December 2026',
    location: 'India',
    productName: 'AirSensAI Platform',
    summary:
      'Contributing to backend API architecture, authentication, and telemetry persistence for the AirSensAI environmental monitoring platform.',
    responsibilities: [
      'Developed and enhanced RESTful APIs using Django REST Framework for core platform workflows.',
      'Implemented user management, device registration, location tracking, and environmental telemetry endpoints.',
      'Configured JWT-based authentication and role-based API permissions to enforce access boundaries.',
      'Integrated PostgreSQL for persistent relational storage of device state and telemetry records.',
      'Improved telemetry ingestion workflows using transactional database operations.',
      'Strengthened data integrity and prevented duplicate records during concurrent API requests.',
    ],
    technologies: [
      'Python',
      'Django',
      'Django REST Framework',
      'PostgreSQL',
      'JWT',
      'REST APIs',
      'AWS RDS',
    ],
    note: 'AirSensAI engineering work was carried out as part of the ProDiSyn Innovations internship.',
  },
];
