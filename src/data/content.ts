interface ProjectMetric {
  label: string;
  value: string;
  live?: "pypi_version" | "github_stars";
}

interface ProjectItem {
  title: string;
  category: string;
  description: string;
  metrics: ProjectMetric[];
  stack: string[];
  liveStats?: {
    pypi?: string;
    github?: string;
  };
}

interface FocusArea {
  title: string;
  description: string;
}

interface ExperienceRole {
  title: string;
  company: string;
  period: string;
  description: string[];
  tools: string[];
}

interface TechStackCategory {
  name: string;
  items: string[];
}

interface EducationItem {
  degree: string;
  institution: string;
}

export interface Content {
  [key: string]: unknown;
  seo: {
    title: string;
    description: string;
    keywords: string;
    author: string;
    ogTitle: string;
    ogDescription: string;
  };
  nav: {
    home: string;
    focus: string;
    projects: string;
    personal: string;
    stack: string;
    experience: string;
    contact: string;
    menu: string;
  };
  hero: {
    badge: string;
    eyebrow: string;
    name: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    card: {
      title: string;
      statusLabel: string;
      statusValue: string;
      roleLabel: string;
      roleValue: string;
      locationLabel: string;
      locationValue: string;
      emailLabel: string;
      downloadCv: string;
    };
    availability: string;
    location: string;
    cta1: string;
    cta2: string;
    cta3: string;
    stats: {
      years: string;
      projects: string;
      industries: string;
    };
    commandLabel: string;
    terminalHint: string;
  };
  sectionLabels: {
    focus: string;
    projects: string;
    personalProjects: string;
    techStack: string;
    experience: string;
    contact: string;
  };
  focus: {
    title: string;
    intro: string;
    areas: FocusArea[];
  };
  projects: {
    title: string;
    intro: string;
    items: ProjectItem[];
  };
  personalProjects: {
    title: string;
    intro: string;
    items: ProjectItem[];
  };
  techStack: {
    title: string;
    intro: string;
    categories: TechStackCategory[];
  };
  experience: {
    title: string;
    intro: string;
    roles: ExperienceRole[];
  };
  education: {
    title: string;
    items: EducationItem[];
  };
  contact: {
    title: string;
    intro: string;
    sideTitle: string;
    sideDescription: string;
    sideAvailability: string;
    sideEmailLabel: string;
    sideLocationLabel: string;
    nameLabel: string;
    emailLabel: string;
    typeLabel: string;
    subjectLabel: string;
    messageLabel: string;
    sendButton: string;
    sending: string;
    success: string;
    error: string;
    selectPlaceholder: string;
    subjectPlaceholder: string;
    messagePlaceholder: string;
    types: {
      project: string;
      job: string;
      consultancy: string;
      other: string;
    };
  };
  footer: {
    contact: string;
    description: string;
    navigation: string;
    signature: string;
    illustratedCv: string;
    email: string;
    github: string;
    linkedin: string;
    portfolio: string;
    rights: string;
  };
}

interface LocalizedContent {
  en: Content;
  es: Content;
}

export const content: LocalizedContent = {
  en: {
    seo: {
      title: "Zozimo Fernández | Senior Software Engineer",
      description:
        "Senior Software Engineer specializing in distributed systems, Python, .NET, cloud architecture, and product-minded delivery for international teams.",
      keywords:
        "Software Engineer, Full-Stack Developer, Python, Django, FastAPI, .NET, C#, AWS, Cloud Architecture, React, TypeScript",
      author: "Zozimo Fernández",
      ogTitle: "Zozimo Fernández, Senior Software Engineer",
      ogDescription:
        "I design resilient systems, data-heavy platforms, and cloud architecture that teams can actually scale.",
    },
    nav: {
      home: "Home",
      focus: "Focus",
      projects: "Projects",
      personal: "Labs",
      stack: "Stack",
      experience: "Experience",
      contact: "Contact",
      menu: "Menu",
    },
    hero: {
      badge: "Open to senior backend roles",
      eyebrow: "Portfolio / Senior software engineering",
      name: "Zozimo Fernández",
      title: "Backend systems engineered to survive production.",
      titleAccent: "survive production",
      card: {
        title: "Availability",
        statusLabel: "Status",
        statusValue: "Available",
        roleLabel: "Role",
        roleValue: "Senior Software Engineer",
        locationLabel: "Location",
        locationValue: "Villahermosa, MX · Remote",
        emailLabel: "Email",
        downloadCv: "Download CV (PDF)",
      },
      subtitle:
        "Senior Software Engineer focused on distributed, event-driven systems, Python, .NET, data engineering, and cloud architecture. I ship production-grade systems with strong fundamentals and clean boundaries.",
      availability: "Available for senior engineering, backend architecture, and high-leverage consulting.",
      location: "Based in Villahermosa, Mexico, collaborating with international teams.",
      cta1: "Explore selected work",
      cta2: "GitHub",
      cta3: "Download CV",
      stats: {
        years: "Years building",
        projects: "Shipped engagements",
        industries: "Industries",
      },
      commandLabel: "terminal shortcuts",
      terminalHint: "Press Ctrl/Cmd + K to open the terminal mode",
    },
    sectionLabels: {
      focus: "Where I create leverage",
      projects: "Client work",
      personalProjects: "Open source",
      techStack: "Tech stack",
      experience: "Career timeline",
      contact: "Start a conversation",
    },
    focus: {
      title: "Systems, data, and delivery with engineering taste.",
      intro:
        "I usually sit where architecture, execution, and performance all matter at the same time. The sweet spot is turning messy requirements into stable systems that teams can extend without fear.",
      areas: [
        {
          title: "Distributed Systems & Architecture",
          description:
            "Service boundaries, fault tolerance, long-term maintainability, and backend design that survives real traffic instead of just passing the demo.",
        },
        {
          title: "Data Engineering",
          description:
            "Batch and pipeline design with Python, PySpark, and AWS Glue for high-volume ingestion, transformation, and operational reporting.",
        },
        {
          title: "Cloud Delivery",
          description:
            "AWS infrastructure, Dockerized deployments, and pragmatic operational choices that improve reliability without turning the stack into theater.",
        },
      ],
    },
    projects: {
      title: "Selected client work",
      intro:
        "A few examples of the kind of systems I enjoy building: operationally heavy, business-critical, and meant to hold up after the first release.",
      items: [
        {
          title: "Advanta Health Platform",
          category: ".NET / Healthcare Platform",
          description:
            "Enterprise healthcare platform composed of multiple C# and ASP.NET services, with modern Blazor interfaces and Windows-based infrastructure backed by SQL Server.",
          metrics: [
            { label: "Microservices", value: "12+" },
            { label: "Core stack", value: ".NET/C#" },
            { label: "Infra", value: "Windows" },
          ],
          stack: [
            "C#",
            "ASP.NET Core",
            "Blazor",
            "SQL Server",
            "Windows Server",
          ],
        },
        {
          title: "Wag Hotels Backend",
          category: "Python / Platform Backend",
          description:
            "Scalable Django services for hospitality operations, paired with AWS infrastructure, MySQL data management, and Docker-based delivery across environments.",
          metrics: [
            { label: "Framework", value: "Django" },
            { label: "Data", value: "MySQL" },
            { label: "Cloud", value: "AWS" },
          ],
          stack: ["Python", "Django", "MySQL", "Docker", "AWS"],
        },
        {
          title: "Bob Finance Data Pipeline",
          category: "Data Engineering / ETL",
          description:
            "High-volume ETL pipelines on AWS Glue using Python and PySpark to process parquet and CSV sources with optimized transforms and better operational throughput.",
          metrics: [
            { label: "Platform", value: "AWS Glue" },
            { label: "Engine", value: "PySpark" },
            { label: "Formats", value: "Parquet/CSV" },
          ],
          stack: ["Python", "PySpark", "AWS Glue", "Parquet", "ETL"],
        },
      ],
    },
    personalProjects: {
      title: "Open source and personal bets",
      intro:
        "I also like building small, sharp tools. Usually backend-first, security-conscious, and designed to be pleasant to use by other engineers.",
      items: [
        {
          title: "hash-forge",
          category: "Open Source Python Library",
          description:
            "A lightweight Python hashing toolkit with more than ten secure algorithms, async support, builder patterns, batch operations, and clean configuration ergonomics.",
          metrics: [
            { label: "Algorithms", value: "10+" },
            { label: "Version", value: "—", live: "pypi_version" },
            { label: "Stars", value: "—", live: "github_stars" },
          ],
          stack: ["Python", "asyncio", "bcrypt", "Argon2", "PBKDF2"],
          liveStats: { pypi: "hash-forge", github: "Zozi96/hash-forge" },
        },
      ],
    },
    techStack: {
      title: "Tools I trust in production",
      intro:
        "The tools I reach for when delivery quality, runtime behavior, and maintainability matter.",
      categories: [
        {
          name: "Languages",
          items: ["Python", "C#", "TypeScript", "JavaScript", "SQL"],
        },
        {
          name: "Frameworks",
          items: [
            "Django",
            "Django REST Framework",
            "FastAPI",
            "Litestar",
            "Flask",
            "SQLAlchemy",
            "ASP.NET Core",
            "Express",
            "Blazor",
            "Next.js",
            "Angular",
          ],
        },
        {
          name: "Databases (SQL & NoSQL)",
          items: [
            "PostgreSQL",
            "MySQL",
            "SQL Server",
            "MongoDB",
            "PostGIS",
            "Redis",
          ],
        },
        {
          name: "Cloud & DevOps",
          items: [
            "AWS (Glue, EKS, ECS, S3, Cognito, EC2, RDS, CloudWatch)",
            "Kubernetes",
            "Docker / docker-compose",
            "Git",
            "Bitbucket",
            "DigitalOcean",
            "Windows Server",
          ],
        },
        {
          name: "Identity & Observability",
          items: [
            "Identity management — OAuth 2.0 / OIDC / JWT",
            "AWS Cognito",
            "Seq",
            "DataDog",
            "LangSmith",
            "Cloud-native patterns",
          ],
        },
      ],
    },
    experience: {
      title: "A track record across platform, product, and data work.",
      intro:
        "Most of my work sits behind products people depend on. That means architecture decisions need to be practical, measurable, and maintainable by the next engineer who touches them.",
      roles: [
        {
          title: "Senior Software Engineer",
          company: "ArkusNexus",
          period: "March 2023 – Present",
          description: [
            "Lead architecture of distributed services for a multi-tenant health platform (ASP.NET Core + async FastAPI): designed a YARP API gateway with provider-agnostic JWT authorization — multi-audience validation, tenant/realm claims, and M2M client-credentials — unifying authentication across member-facing APIs.",
            "Built event-driven microservices consuming segment and geofence event streams, with PostgreSQL row-level security and SQL Server enforcing tenant isolation in a hybrid multi-tenant data model.",
            "Modernized a hospitality platform's legacy infrastructure in a year-long engagement: containerized Django/MySQL services with Docker and migrated workloads to AWS EKS (Kubernetes) for a scalable, self-healing deployment model.",
            "Designed high-volume ETL pipelines for a finance platform with AWS Glue and PySpark, processing parquet/CSV sources on S3 and improving operational throughput across heterogeneous inputs.",
            "Improved production observability with structured logging (Seq), end-to-end correlation IDs at the gateway, and CloudWatch/DataDog monitoring — cutting diagnosis time on cross-service incidents.",
          ],
          tools: [
            "ASP.NET Core",
            "FastAPI",
            "YARP",
            "JWT",
            "PostgreSQL",
            "SQL Server",
            "Django",
            "MySQL",
            "Docker",
            "AWS EKS",
            "Kubernetes",
            "AWS Glue",
            "PySpark",
            "S3",
            "Seq",
            "CloudWatch",
            "DataDog",
          ],
        },
        {
          title: "Backend Tech Lead (Freelance)",
          company: "FlowSiti",
          period: "December 2024 – December 2025",
          description: [
            "Led a distributed team building async FastAPI microservices (Salesforce integration, notifications, schema validation) with clean REST design, dependency-injection wiring, and pytest coverage — all shipped as Docker containers.",
            "Implemented OAuth 2.0/OIDC + JWT authentication, provider-agnostic by design: openid-client discovery against AWS Cognito with jose-based claims verification, authorizing purely off JWT claims.",
            "Designed NoSQL persistence with MongoDB (async Motor and Mongoose) plus Redis for caching and rate limiting.",
            "Integrated AWS S3 presigned URLs for document ingestion and Celery/Redis queues for event-driven notification processing; added LangSmith tracing and structured logging for AI-workflow observability.",
          ],
          tools: [
            "FastAPI",
            "Salesforce",
            "pytest",
            "Docker",
            "OAuth 2.0",
            "OIDC",
            "JWT",
            "AWS Cognito",
            "openid-client",
            "jose",
            "MongoDB",
            "Motor",
            "Mongoose",
            "Redis",
            "AWS S3",
            "Celery",
            "LangSmith",
          ],
        },
        {
          title: "Python Developer",
          company: "Adinfi",
          period: "April 2022 - March 2023",
          description: [
            "Built the core backend for ADContent with Django REST Framework — REST API design with JWT authentication and a maintainable service structure, consumed by an Angular frontend.",
            "Designed a dedicated relational database architecture for invoice processing on MySQL and SQL Server, separating concerns to preserve long-term scalability.",
            "Improved system responsiveness through indexing strategy and query tuning on high-traffic environments.",
            "Drove Docker and docker-compose adoption and deployed containerized workloads on AWS ECS with S3 for object storage, standardizing local environments and deployment flows.",
          ],
          tools: [
            "Django REST Framework",
            "JWT",
            "Angular",
            "MySQL",
            "SQL Server",
            "Docker",
            "docker-compose",
            "AWS ECS",
            "AWS S3",
          ],
        },
        {
          title: "Python Engineer (Tech Lead)",
          company: "mediQó",
          period: "December 2021 - May 2023",
          description: [
            "Led technical direction for a HealthTech product on Django and Django REST Framework, balancing roadmap delivery with platform quality.",
            "Implemented geospatial provider matching and location-aware features with PostGIS on PostgreSQL and Google Maps.",
            "Architected scalable REST APIs with JWT and OAuth for a Next.js frontend and third-party integrations.",
            "Ran the product on AWS (EC2, S3) with quality gates on Bitbucket, plus code reviews and performance profiling to remove bottlenecks before they became product pain.",
          ],
          tools: [
            "Django",
            "Django REST Framework",
            "JWT",
            "OAuth",
            "Next.js",
            "Google Maps",
            "PostgreSQL",
            "PostGIS",
            "AWS EC2",
            "AWS S3",
            "Bitbucket",
          ],
        },
        {
          title: "Python Developer",
          company: "XID - Digital Services",
          period: "June 2021 - December 2021",
          description: [
            "Developed booking-engine services for Palace Resorts using Flask REST APIs, SQLAlchemy, and MySQL, with high-availability backend patterns.",
            "Refactored legacy code to improve maintainability and reduce operational friction.",
            "Collaborated on complex reservation APIs with cross-functional teams.",
            "Containerized services with Docker and ran them on AWS, strengthening platform stability with integration testing and safer error handling.",
          ],
          tools: [
            "Flask",
            "SQLAlchemy",
            "MySQL",
            "REST",
            "Docker",
            "AWS",
          ],
        },
        {
          title: "Software Developer",
          company: "Binary Systems",
          period: "August 2020 - July 2021",
          description: [
            "Built a custom CRM for real-estate workflows using Django templates, Bootstrap, and jQuery on PostgreSQL.",
            "Resolved production issues and delivered iterative features tied directly to operator workflows, including operational reports.",
            "Optimized Django ORM queries across complex relational data paths and integrated Google Maps for property location workflows.",
            "Delivered software under agile cycles on DigitalOcean without sacrificing engineering fundamentals.",
          ],
          tools: [
            "Django",
            "Bootstrap",
            "jQuery",
            "PostgreSQL",
            "Google Maps",
            "DigitalOcean",
            "Reporting",
          ],
        },
      ],
    },
    education: {
      title: "Education",
      items: [
        {
          degree: "B.Eng. in Computer Systems Engineering",
          institution: "Instituto Tecnológico de Villahermosa",
        },
      ],
    },
    contact: {
      title: "Let’s build something that can survive production.",
      intro:
        "If you need backend architecture, data-heavy systems, or a senior engineer who moves fast and keeps the system clean, let's talk.",
      sideTitle: "What I can help with",
      sideDescription:
        "Senior backend work, architecture reviews, cloud delivery, technical leadership, and selective consulting for teams that care about quality.",
      sideAvailability: "Usually replying within 24 hours for serious inquiries.",
      sideEmailLabel: "Direct email",
      sideLocationLabel: "Location",
      nameLabel: "Full name",
      emailLabel: "Work or personal email",
      typeLabel: "Inquiry type",
      subjectLabel: "Subject",
      messageLabel: "Message",
      sendButton: "Send message",
      sending: "Sending...",
      success: "Message sent successfully.",
      error: "Could not send the message. Please try again.",
      selectPlaceholder: "Choose an inquiry type",
      subjectPlaceholder: "A quick headline helps",
      messagePlaceholder: "Tell me a bit about the context, constraints, and what you need solved.",
      types: {
        project: "Project proposal",
        job: "Full-time opportunity",
        consultancy: "Consulting / architecture review",
        other: "Other",
      },
    },
    footer: {
      contact: "Get in touch",
      description: "Backend architecture, cloud delivery, and software that keeps its shape under real-world load.",
      navigation: "Navigation",
      signature: "Drafted, built, and shipped by Zozimo Fernández.",
      illustratedCv: "Detailed CV (PDF)",
      email: "zozi.fer96@gmail.com",
      github: "github.com/Zozi96",
      linkedin: "linkedin.com/in/zozi",
      portfolio: "portfolio.zozbit.com",
      rights: "All rights reserved",
    },
  },
  es: {
    seo: {
      title: "Zozimo Fernández | Ingeniero de Software Senior",
      description:
        "Ingeniero de Software Senior especializado en sistemas distribuidos, Python, .NET, arquitectura cloud y ejecución con criterio de producto para equipos internacionales.",
      keywords:
        "Ingeniero de Software, Desarrollador Full-Stack, Python, Django, FastAPI, .NET, C#, AWS, Arquitectura en la Nube, React, TypeScript",
      author: "Zozimo Fernández",
      ogTitle: "Zozimo Fernández, Ingeniero de Software Senior",
      ogDescription:
        "Diseño sistemas resilientes, plataformas orientadas a datos y arquitectura cloud que de verdad escalan sin volverse frágiles.",
    },
    nav: {
      home: "Inicio",
      focus: "Enfoque",
      projects: "Proyectos",
      personal: "Labs",
      stack: "Stack",
      experience: "Experiencia",
      contact: "Contacto",
      menu: "Menú",
    },
    hero: {
      badge: "Abierto a roles backend senior",
      eyebrow: "Portfolio / Ingeniería de software senior",
      name: "Zozimo Fernández",
      title: "Sistemas backend diseñados para sobrevivir producción.",
      titleAccent: "sobrevivir producción",
      card: {
        title: "Disponibilidad",
        statusLabel: "Estado",
        statusValue: "Disponible",
        roleLabel: "Rol",
        roleValue: "Ingeniero de Software Senior",
        locationLabel: "Ubicación",
        locationValue: "Villahermosa, MX · Remoto",
        emailLabel: "Email",
        downloadCv: "Descargar CV (PDF)",
      },
      subtitle:
        "Ingeniero de Software Senior enfocado en sistemas distribuidos y event-driven, Python, .NET, data engineering y arquitectura cloud. Entrego software de producción con fundamentos sólidos y límites claros.",
      availability: "Disponible para ingeniería senior, arquitectura backend y consultoría de alto impacto.",
      location: "Desde Villahermosa, México, colaborando con equipos internacionales.",
      cta1: "Explorar trabajo seleccionado",
      cta2: "GitHub",
      cta3: "Descargar CV",
      stats: {
        years: "Años construyendo",
        projects: "Engagements entregados",
        industries: "Industrias",
      },
      commandLabel: "accesos por terminal",
      terminalHint: "Presiona Ctrl/Cmd + K para abrir el modo terminal",
    },
    sectionLabels: {
      focus: "Dónde genero más leverage",
      projects: "Trabajo con clientes",
      personalProjects: "Open source",
      techStack: "Stack técnico",
      experience: "Trayectoria",
      contact: "Abramos conversación",
    },
    focus: {
      title: "Sistemas, datos y delivery con criterio de ingeniería.",
      intro:
        "Normalmente trabajo donde arquitectura, ejecución y performance importan al mismo tiempo. Mi terreno favorito es convertir requisitos confusos en sistemas estables que el equipo puede extender sin miedo.",
      areas: [
        {
          title: "Sistemas Distribuidos y Arquitectura",
          description:
            "Límites de servicios, tolerancia a fallos, mantenibilidad a largo plazo y diseño backend que aguanta tráfico real en lugar de solo sobrevivir al demo.",
        },
        {
          title: "Ingeniería de Datos",
          description:
            "Diseño de pipelines y procesos batch con Python, PySpark y AWS Glue para ingesta, transformación y reporting sobre volúmenes altos de datos.",
        },
        {
          title: "Entrega en la Nube",
          description:
            "Infraestructura en AWS, despliegues con Docker y decisiones operativas pragmáticas que mejoran confiabilidad sin convertir el stack en teatro.",
        },
      ],
    },
    projects: {
      title: "Trabajo seleccionado con clientes",
      intro:
        "Una muestra del tipo de sistemas que disfruto construir: operacionalmente exigentes, críticos para negocio y pensados para sostenerse después del primer release.",
      items: [
        {
          title: "Plataforma Advanta Health",
          category: ".NET / Plataforma Healthcare",
          description:
            "Plataforma empresarial de salud compuesta por múltiples servicios en C# y ASP.NET, con interfaces modernas en Blazor e infraestructura Windows respaldada por SQL Server.",
          metrics: [
            { label: "Microservicios", value: "12+" },
            { label: "Stack base", value: ".NET/C#" },
            { label: "Infra", value: "Windows" },
          ],
          stack: [
            "C#",
            "ASP.NET Core",
            "Blazor",
            "SQL Server",
            "Windows Server",
          ],
        },
        {
          title: "Backend Wag Hotels",
          category: "Python / Backend de Plataforma",
          description:
            "Servicios escalables en Django para operación hotelera, acompañados de infraestructura AWS, manejo de datos en MySQL y delivery con Docker entre entornos.",
          metrics: [
            { label: "Framework", value: "Django" },
            { label: "Datos", value: "MySQL" },
            { label: "Cloud", value: "AWS" },
          ],
          stack: ["Python", "Django", "MySQL", "Docker", "AWS"],
        },
        {
          title: "Pipeline de Datos Bob Finance",
          category: "Data Engineering / ETL",
          description:
            "Pipelines ETL de alto volumen en AWS Glue usando Python y PySpark para procesar fuentes parquet y CSV con transforms optimizados y mejor throughput operativo.",
          metrics: [
            { label: "Plataforma", value: "AWS Glue" },
            { label: "Motor", value: "PySpark" },
            { label: "Formatos", value: "Parquet/CSV" },
          ],
          stack: ["Python", "PySpark", "AWS Glue", "Parquet", "ETL"],
        },
      ],
    },
    personalProjects: {
      title: "Open source y apuestas personales",
      intro:
        "También me gusta construir herramientas pequeñas y filosas. Casi siempre backend-first, con buen ojo para seguridad y diseñadas para que otros ingenieros quieran usarlas.",
      items: [
        {
          title: "hash-forge",
          category: "Librería Python Open Source",
          description:
            "Toolkit ligero de hashing en Python con más de diez algoritmos seguros, soporte async, patrón builder, operaciones batch y una ergonomía de configuración bien resuelta.",
          metrics: [
            { label: "Algoritmos", value: "10+" },
            { label: "Versión", value: "—", live: "pypi_version" },
            { label: "Estrellas", value: "—", live: "github_stars" },
          ],
          stack: ["Python", "asyncio", "bcrypt", "Argon2", "PBKDF2"],
          liveStats: { pypi: "hash-forge", github: "Zozi96/hash-forge" },
        },
      ],
    },
    techStack: {
      title: "Herramientas que sí confío en producción",
      intro:
        "Las herramientas a las que recurro cuando la calidad de entrega, el comportamiento en runtime y la mantenibilidad importan.",
      categories: [
        {
          name: "Lenguajes",
          items: ["Python", "C#", "TypeScript", "JavaScript", "SQL"],
        },
        {
          name: "Frameworks",
          items: [
            "Django",
            "Django REST Framework",
            "FastAPI",
            "Litestar",
            "Flask",
            "SQLAlchemy",
            "ASP.NET Core",
            "Express",
            "Blazor",
            "Next.js",
            "Angular",
          ],
        },
        {
          name: "Bases de Datos (SQL y NoSQL)",
          items: [
            "PostgreSQL",
            "MySQL",
            "SQL Server",
            "MongoDB",
            "PostGIS",
            "Redis",
          ],
        },
        {
          name: "Cloud y DevOps",
          items: [
            "AWS (Glue, EKS, ECS, S3, Cognito, EC2, RDS, CloudWatch)",
            "Kubernetes",
            "Docker / docker-compose",
            "Git",
            "Bitbucket",
            "DigitalOcean",
            "Windows Server",
          ],
        },
        {
          name: "Identidad y Observabilidad",
          items: [
            "Identity management — OAuth 2.0 / OIDC / JWT",
            "AWS Cognito",
            "Seq",
            "DataDog",
            "LangSmith",
            "Cloud-native patterns",
          ],
        },
      ],
    },
    experience: {
      title: "Trayectoria entre plataforma, producto y datos.",
      intro:
        "La mayor parte de mi trabajo vive detrás de productos de los que la gente depende. Eso obliga a que las decisiones de arquitectura sean prácticas, medibles y mantenibles por el siguiente ingeniero que toque el sistema.",
      roles: [
        {
          title: "Ingeniero de Software Senior",
          company: "ArkusNexus",
          period: "Marzo 2023 – Presente",
          description: [
            "Lidero la arquitectura de servicios distribuidos para una plataforma de salud multi-tenant (ASP.NET Core + FastAPI async): diseñé un API gateway con YARP y autorización JWT provider-agnostic — validación multi-audiencia, claims de tenant/realm y client-credentials M2M — unificando la autenticación entre las APIs de miembros.",
            "Construí microservicios event-driven que consumen streams de eventos de segmentos y geofences, con row-level security en PostgreSQL y SQL Server para aislamiento de tenants en un modelo multi-tenant híbrido.",
            "Modernicé la infraestructura legacy de una plataforma de hospitalidad en un engagement de un año: containericé servicios Django/MySQL con Docker y migré las cargas a AWS EKS (Kubernetes) hacia un modelo de despliegue escalable y auto-recuperable.",
            "Diseñé pipelines ETL de alto volumen para una plataforma financiera con AWS Glue y PySpark, procesando fuentes parquet/CSV en S3 y mejorando el throughput operativo sobre entradas heterogéneas.",
            "Mejoré la observabilidad en producción con logging estructurado (Seq), correlation IDs de punta a punta en el gateway y monitoreo con CloudWatch/DataDog — reduciendo el tiempo de diagnóstico en incidentes entre servicios.",
          ],
          tools: [
            "ASP.NET Core",
            "FastAPI",
            "YARP",
            "JWT",
            "PostgreSQL",
            "SQL Server",
            "Django",
            "MySQL",
            "Docker",
            "AWS EKS",
            "Kubernetes",
            "AWS Glue",
            "PySpark",
            "S3",
            "Seq",
            "CloudWatch",
            "DataDog",
          ],
        },
        {
          title: "Líder Técnico Backend (Freelance)",
          company: "FlowSiti",
          period: "Diciembre 2024 – Diciembre 2025",
          description: [
            "Lideré un equipo distribuido construyendo microservicios async en FastAPI (integración con Salesforce, notificaciones, validación de esquemas) con diseño REST limpio, inyección de dependencias y cobertura con pytest — todo distribuido como contenedores Docker.",
            "Implementé autenticación OAuth 2.0/OIDC + JWT provider-agnostic por diseño: discovery con openid-client contra AWS Cognito y verificación de claims con jose, autorizando únicamente con base en claims JWT.",
            "Diseñé persistencia NoSQL con MongoDB (Motor async y Mongoose) más Redis para caché y rate limiting.",
            "Integré URLs prefirmadas de AWS S3 para ingesta de documentos y colas Celery/Redis para procesamiento event-driven de notificaciones; añadí tracing con LangSmith y logging estructurado para observabilidad de los workflows de IA.",
          ],
          tools: [
            "FastAPI",
            "Salesforce",
            "pytest",
            "Docker",
            "OAuth 2.0",
            "OIDC",
            "JWT",
            "AWS Cognito",
            "openid-client",
            "jose",
            "MongoDB",
            "Motor",
            "Mongoose",
            "Redis",
            "AWS S3",
            "Celery",
            "LangSmith",
          ],
        },
        {
          title: "Desarrollador Python",
          company: "Adinfi",
          period: "Abril 2022 - Marzo 2023",
          description: [
            "Construí el backend principal de ADContent con Django REST Framework — diseño de APIs REST con autenticación JWT y estructura de servicios mantenible, consumido por un frontend en Angular.",
            "Diseñé una arquitectura relacional dedicada para procesamiento de facturas sobre MySQL y SQL Server, separando responsabilidades para preservar escalabilidad a largo plazo.",
            "Mejoré la respuesta general del sistema con estrategia de índices y query tuning en entornos de alto tráfico.",
            "Impulsé la adopción de Docker y docker-compose y desplegué cargas containerizadas en AWS ECS con S3 para almacenamiento de objetos, estandarizando entornos locales y flujos de despliegue.",
          ],
          tools: [
            "Django REST Framework",
            "JWT",
            "Angular",
            "MySQL",
            "SQL Server",
            "Docker",
            "docker-compose",
            "AWS ECS",
            "AWS S3",
          ],
        },
        {
          title: "Ingeniero Python (Líder Técnico)",
          company: "mediQó",
          period: "Diciembre 2021 - Mayo 2023",
          description: [
            "Lideré la dirección técnica de un producto HealthTech en Django y Django REST Framework, equilibrando entrega de roadmap con calidad de plataforma.",
            "Implementé matching geoespacial de proveedores y experiencias basadas en ubicación con PostGIS sobre PostgreSQL y Google Maps.",
            "Arquitecté APIs REST escalables con JWT y OAuth para un frontend en Next.js e integraciones de terceros.",
            "Operé el producto en AWS (EC2, S3) con controles de calidad en Bitbucket, code reviews y perfilado de performance para eliminar cuellos de botella antes de que dolieran en producto.",
          ],
          tools: [
            "Django",
            "Django REST Framework",
            "JWT",
            "OAuth",
            "Next.js",
            "Google Maps",
            "PostgreSQL",
            "PostGIS",
            "AWS EC2",
            "AWS S3",
            "Bitbucket",
          ],
        },
        {
          title: "Desarrollador Python",
          company: "XID - Digital Services",
          period: "Junio 2021 - Diciembre 2021",
          description: [
            "Desarrollé servicios del booking engine para Palace Resorts con APIs REST en Flask, SQLAlchemy y MySQL, y patrones backend de alta disponibilidad.",
            "Refactoricé código legacy para mejorar mantenibilidad y reducir fricción operativa.",
            "Colaboré en APIs complejas de reservaciones con equipos multifuncionales.",
            "Containericé los servicios con Docker y los ejecuté en AWS, fortaleciendo la estabilidad de la plataforma con pruebas de integración y manejo de errores más seguro.",
          ],
          tools: [
            "Flask",
            "SQLAlchemy",
            "MySQL",
            "REST",
            "Docker",
            "AWS",
          ],
        },
        {
          title: "Desarrollador de Software",
          company: "Binary Systems",
          period: "Agosto 2020 - Julio 2021",
          description: [
            "Construí un CRM personalizado para flujos inmobiliarios con templates de Django, Bootstrap y jQuery sobre PostgreSQL.",
            "Resolví incidencias en producción y entregué mejoras iterativas atadas al trabajo real de operación, incluyendo reportes operativos.",
            "Optimicé consultas del ORM de Django sobre relaciones de datos complejas e integré Google Maps para flujos de ubicación de propiedades.",
            "Entregué software bajo ciclos ágiles en DigitalOcean sin sacrificar fundamentos de ingeniería.",
          ],
          tools: [
            "Django",
            "Bootstrap",
            "jQuery",
            "PostgreSQL",
            "Google Maps",
            "DigitalOcean",
            "Reporting",
          ],
        },
      ],
    },
    education: {
      title: "Educación",
      items: [
        {
          degree: "Ingeniería en Sistemas Computacionales",
          institution: "Instituto Tecnológico de Villahermosa",
        },
      ],
    },
    contact: {
      title: "Construyamos algo que sí sobreviva producción.",
      intro:
        "Si necesitas arquitectura backend, sistemas intensivos en datos o un ingeniero senior que se mueva rápido y mantenga el sistema limpio, hablemos.",
      sideTitle: "En qué puedo ayudar",
      sideDescription:
        "Trabajo backend senior, revisiones de arquitectura, entrega cloud, liderazgo técnico y consultoría selectiva para equipos que sí valoran la calidad.",
      sideAvailability: "Normalmente respondo en menos de 24 horas a consultas serias.",
      sideEmailLabel: "Email directo",
      sideLocationLabel: "Ubicación",
      nameLabel: "Nombre completo",
      emailLabel: "Email de trabajo o personal",
      typeLabel: "Tipo de consulta",
      subjectLabel: "Asunto",
      messageLabel: "Mensaje",
      sendButton: "Enviar mensaje",
      sending: "Enviando...",
      success: "Mensaje enviado correctamente.",
      error: "No se pudo enviar el mensaje. Inténtalo de nuevo.",
      selectPlaceholder: "Elige un tipo de consulta",
      subjectPlaceholder: "Un encabezado corto ayuda bastante",
      messagePlaceholder: "Cuéntame un poco del contexto, restricciones y qué necesitas resolver.",
      types: {
        project: "Propuesta de proyecto",
        job: "Oportunidad full-time",
        consultancy: "Consultoría / revisión de arquitectura",
        other: "Otro",
      },
    },
    footer: {
      contact: "Contacto",
      description: "Arquitectura backend, entrega cloud y software que mantiene su forma bajo carga real.",
      navigation: "Navegación",
      signature: "Trazado, construido y publicado por Zozimo Fernández.",
      illustratedCv: "CV detallado (PDF)",
      email: "zozi.fer96@gmail.com",
      github: "github.com/Zozi96",
      linkedin: "linkedin.com/in/zozi",
      portfolio: "portfolio.zozbit.com",
      rights: "Todos los derechos reservados",
    },
  },
};
