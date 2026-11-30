import type {
  Certificate,
  NavItem,
  PersonalProfile,
  Project,
  SkillCategory,
} from '../types/portfolio';

export const NAV_ITEMS: NavItem[] = [
  { id: 'inicio', label: 'Inicio', href: '#inicio' },
  { id: 'sobre-mi', label: 'Sobre mí', href: '#sobre-mi' },
  { id: 'tecnologias', label: 'Tecnologías', href: '#tecnologias' },
  { id: 'proyectos', label: 'Proyectos', href: '#proyectos' },
  { id: 'certificaciones', label: 'Certificaciones', href: '#certificaciones' },
  { id: 'contacto', label: 'Contacto', href: '#contacto' },
];

export const PERSONAL_PROFILE: PersonalProfile = {
  name: 'Alejo Brites',
  fullName: 'Alejo Gastón Brites',
  brand: 'AB',
  role: 'Software Developer',
  secondaryRole: 'Full Stack Developer',
  academicStatus: 'Estudiante de Licenciatura en Sistemas',
  heroSummary:
    'Desarrollo aplicaciones web completas y soluciones backend orientadas a objetos con foco en arquitectura limpia, mantenibilidad y buenas prácticas de ingeniería de software.',
  aboutParagraphs: [
    'Soy estudiante de la carrera de Licenciatura en Sistemas, apasionado por el desarrollo de software y motivado por crear herramientas que simplifiquen y mejoren procesos reales de la vida cotidiana.',
    'A través de mi formación universitaria y proyectos prácticos colaborativos, consolidé bases sólidas en programación orientada a objetos, diseño de bases de datos, construcción de servicios backend con Java y Spring Boot, y desarrollo de interfaces modernas con React.',
    'Me caracterizo por ser una persona proactiva, adaptable y responsable en cada etapa de trabajo. Mi objetivo es integrarme a un equipo de desarrollo donde pueda aportar compromiso, criterio técnico y soluciones de valor mientras continúo creciendo profesionalmente.',
  ],
  aboutHighlights: [
    {
      id: 'education',
      title: 'Licenciatura en Sistemas',
      description:
        'Formación académica en ingeniería de software, programación orientada a objetos, estructuras de datos y arquitectura de sistemas.',
      icon: 'graduation',
    },
    {
      id: 'stack',
      title: 'Perfil Full Stack & Backend',
      description:
        'Construcción de lógica de negocio y persistencia con Java, Spring Boot y SQL/NoSQL, junto a interfaces reactivas modernas.',
      icon: 'code',
    },
    {
      id: 'teamwork',
      title: 'Trabajo Colaborativo',
      description:
        'Práctica en equipos de desarrollo aplicando flujos de trabajo con Git, GitHub y organización iterativa de tareas.',
      icon: 'users',
    },
  ],
  email: 'alejobrites456@gmail.com',
  githubUrl: 'https://github.com/AlejoBrites',
  githubHandle: 'github.com/AlejoBrites',
  linkedinUrl: 'https://www.linkedin.com/in/alejobrites/',
  linkedinHandle: 'linkedin.com/in/alejobrites',
  cvUrl: '/curriculum-vitae/cv-alejo-brites-full-stack.pdf',
  cvFileName: 'cv-alejo-brites-full-stack.pdf',
  profileImage: '/imgs/profile-photo.jpg',
  profileImageAlt: 'Retrato profesional de Alejo Gastón Brites, Software Developer',
  formSubmitEndpoint: 'https://formsubmit.co/alejobrites456@gmail.com',
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'backend',
    title: 'Backend',
    description:
      'Desarrollo orientado a objetos, APIs, seguridad, autenticación y capa de persistencia de datos.',
    icon: 'server',
    skills: [
      { name: 'Java', logo: '/logos/java.webp' },
      { name: 'Spring Boot', logo: '/logos/spring-boot.svg' },
      { name: 'Spring Security', logo: '/logos/spring-security.svg' },
      { name: 'Spring Data JPA', logo: '/logos/spring-data.svg' },
      { name: 'Hibernate', logo: '/logos/hibernate.webp' },
      { name: 'PHP', logo: '/logos/php.svg' },
      { name: 'C', logo: '/logos/c.svg' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    description:
      'Construcción de interfaces web semánticas, accesibles, responsivas y basadas en componentes.',
    icon: 'layout',
    skills: [
      { name: 'React', logo: '/logos/react.svg' },
      { name: 'JavaScript', logo: '/logos/javascript.webp' },
      { name: 'HTML5', logo: '/logos/html.webp' },
      { name: 'CSS3', logo: '/logos/css.webp' },
      { name: 'Tailwind CSS', logo: '/logos/tailwind.svg' },
    ],
  },
  {
    id: 'databases',
    title: 'Bases de Datos',
    description:
      'Modelado relacional SQL y gestión documental NoSQL para almacenamiento estructurado y flexible.',
    icon: 'database',
    skills: [
      { name: 'MySQL', logo: '/logos/mysql.webp' },
      { name: 'MongoDB', logo: '/logos/mongodb.webp' },
    ],
  },
  {
    id: 'tools',
    title: 'Herramientas & Flujo',
    description:
      'Control de versiones colaborativo, pruebas de endpoints HTTP, diseño de interfaz y gestión de proyectos.',
    icon: 'wrench',
    skills: [
      { name: 'Git', logo: '/logos/git.webp' },
      { name: 'GitHub', logo: '/logos/git-hub.webp' },
      { name: 'Postman', logo: '/logos/postman.webp' },
      { name: 'Figma', logo: '/logos/figma.webp' },
      { name: 'Trello', logo: '/logos/trello.webp' },
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'rentar',
    name: 'Rentar',
    subtitle: 'Sistema Distribuido de Alquiler de Vehículos',
    context: 'Proyecto Académico Colaborativo · Sistemas Distribuidos',
    description:
      'Plataforma web distribuida para la administración integral de alquiler de vehículos. Permite gestionar la flota y los clientes, consultar disponibilidad por fechas, crear o cancelar reservas validando superposiciones y revisar el historial de alquileres, articulando un API Gateway en Spring Boot con microservicios gRPC, consultas REST/GraphQL y mensajería asíncrona.',
    highlights: [
      'API Gateway en Spring Boot con seguridad JWT, control de roles (Admin/Cliente) y REST/GraphQL',
      'Comunicación interna mediante gRPC (Protocol Buffers) y eventos asíncronos con RabbitMQ',
      'Desarrollo de ABM de vehículos, lógica de alta/cancelación de reservas y autenticación',
    ],
    technologies: [
      'Java',
      'Spring Boot',
      'Spring Security',
      'gRPC',
      'GraphQL',
      'RabbitMQ',
      'React',
      'TypeScript',
      'MySQL',
      'Docker',
    ],
    image: '/imgs/proyectos/proyecto-rentar.jpg',
    imageAlt: 'Proyecto Rentar - Panel de gestión de vehículos en sistema distribuido',
    repoUrl: 'https://github.com/facudaddese/TP-SistDistribuidos-GrupoL',
  },
  {
    id: 'hastock',
    name: 'Hastock',
    subtitle: 'Sistema de Gestión de Stock e Inventario',
    context: 'Proyecto Académico Colaborativo · Orientación a Objetos II',
    description:
      'Sistema completo de gestión de stock e inventario desarrollado como proyecto colaborativo para el trabajo práctico cuatrimestral de la materia Orientación a Objetos II. Incluye autenticación, gestión de usuarios, control de inventario y dashboard administrativo.',
    highlights: [
      'Autenticación y control de usuarios con Spring Security',
      'Persistencia relacional mediante Spring Data JPA',
      'Panel administrativo para seguimiento y control de stock',
    ],
    technologies: ['Java', 'Spring Boot', 'Spring Security', 'Spring Data JPA'],
    image: '/imgs/proyectos/proyecto-hastock.webp',
    imageAlt: 'Proyecto Hastock - Sistema de Gestión de Stock',
    repoUrl: 'https://github.com/leandroblandi/grupo-21-OO2-2024',
  },
  {
    id: 'ukoly',
    name: 'Ukoly',
    subtitle: 'Aplicación Web de Gestión de Tareas',
    context: 'Aplicación Web Interactiva',
    description:
      'Aplicación web interactiva para gestionar tareas diarias. Permite crear, editar, marcar como completadas y eliminar tareas con una interfaz moderna y responsive. Incluye persistencia de datos local y animaciones suaves para una mejor experiencia de usuario.',
    highlights: [
      'Creación, edición, filtrado y completado de tareas diarias',
      'Persistencia de datos local en el navegador',
      'Interfaz adaptable a móvil y escritorio con transiciones fluidas',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Tailwind CSS'],
    image: '/imgs/proyectos/ukoly.webp',
    imageAlt: 'Proyecto Ukoly - Lista de Tareas',
    repoUrl: 'https://github.com/AlejoBrites/lista-de-tareas',
    demoUrl: 'https://ukolyy.netlify.app/',
  },
];

export const CERTIFICATES: Certificate[] = [
  {
    id: 'react-educacionit',
    title: 'React.JS Developer',
    institution: 'EducaciónIT',
    image: '/certificaciones/Certificado-React.JS-Developer-EducaciónIT.webp',
    imageAlt: 'Certificado React.JS Developer - EducaciónIT',
    credentialUrl: 'https://www.educacionit.com/perfil/alejo-brites-1060980/certificado/84305',
    category: 'frontend',
  },
  {
    id: 'js-avanzado-educacionit',
    title: 'JavaScript Desarrollador Avanzado',
    institution: 'EducaciónIT',
    image: '/certificaciones/Certificado-Javascript-Desarrollador-Avanzado-EducaciónIT.webp',
    imageAlt: 'Certificado JavaScript Desarrollador Avanzado - EducaciónIT',
    credentialUrl: 'https://www.educacionit.com/perfil/alejo-brites-1060980/certificado/84302',
    category: 'frontend',
  },
  {
    id: 'mongodb-educacionit',
    title: 'Introducción a MongoDB',
    institution: 'EducaciónIT',
    image: '/certificaciones/Certificado-Introducción-a-MongoDB-EducaciónIT.webp',
    imageAlt: 'Certificado Introducción a MongoDB - EducaciónIT',
    credentialUrl: 'https://www.educacionit.com/perfil/alejo-brites-1060980/certificado/84306',
    category: 'backend-data',
  },
  {
    id: 'poo-ia-educacionit',
    title: 'Programación Orientada a Objetos con IA',
    institution: 'EducaciónIT',
    image: '/certificaciones/Certificado-Programación-orientada-a-objetos-con-IA-EducaciónIT.webp',
    imageAlt: 'Certificado Programación Orientada a Objetos con IA - EducaciónIT',
    credentialUrl: 'https://www.educacionit.com/perfil/alejo-brites-1060980/certificado/84299',
    category: 'backend-data',
  },
  {
    id: 'git-colaborativo-educacionit',
    title: 'Git: Desarrollo Colaborativo',
    institution: 'EducaciónIT',
    image: '/certificaciones/Certificado-Git_-Desarrollo-Colaborativo-EducaciónIT.webp',
    imageAlt: 'Certificado Git: Desarrollo Colaborativo - EducaciónIT',
    credentialUrl: 'https://www.educacionit.com/perfil/alejo-brites-1060980/certificado/84301',
    category: 'tools-ai',
  },
  {
    id: 'github-fundamentals-udemy',
    title: 'GitHub Fundamentals',
    institution: 'Udemy',
    image: '/certificaciones/CertificadoGitHub.webp',
    imageAlt: 'Certificado GitHub Fundamentals - Udemy',
    credentialUrl: 'https://www.udemy.com/certificate/UC-bff6dadf-d21e-49fa-8bd4-0397badb9298/',
    category: 'tools-ai',
  },
  {
    id: 'maquetador-avanzado-educacionit',
    title: 'Maquetador Web Avanzado',
    institution: 'EducaciónIT',
    image: '/certificaciones/Certificado-Maquetador-Web-Avanzado-EducaciónIT.webp',
    imageAlt: 'Certificado Maquetador Web Avanzado - EducaciónIT',
    credentialUrl: 'https://www.educacionit.com/perfil/alejo-brites-1060980/certificado/84300',
    category: 'frontend',
  },
  {
    id: 'js-desde-cero-educacionit',
    title: 'JavaScript desde cero',
    institution: 'EducaciónIT',
    image: '/certificaciones/Certificado-Javascript-desde-cero-EducaciónIT.webp',
    imageAlt: 'Certificado JavaScript desde cero - EducaciónIT',
    credentialUrl: 'https://www.educacionit.com/perfil/alejo-brites-1060980/certificado/84298',
    category: 'frontend',
  },
  {
    id: 'html-educacionit',
    title: 'Desarrollo Web con HTML',
    institution: 'EducaciónIT',
    image: '/certificaciones/Certificado-Desarrollo-Web-con-HTML-EducaciónIT.webp',
    imageAlt: 'Certificado Desarrollo Web con HTML - EducaciónIT',
    credentialUrl: 'https://www.educacionit.com/perfil/alejo-brites-1060980/certificado/84297',
    category: 'frontend',
  },
  {
    id: 'ia-programadores-educacionit',
    title: 'IA para Programadores',
    institution: 'EducaciónIT',
    image: '/certificaciones/Certificado-IA-para-programadores-EducaciónIT.webp',
    imageAlt: 'Certificado IA para Programadores - EducaciónIT',
    credentialUrl: 'https://www.educacionit.com/perfil/alejo-brites-1060980',
    category: 'tools-ai',
  },
];
