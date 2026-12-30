interface ProjectItem {
  title: string;
  category: string;
  /** Printed on the CVs, without the protocol. */
  url?: string;
  description: string;
  stack: string[];
  liveStats?: {
    pypi?: string;
    github?: string;
  };
}

interface ExperienceRole {
  title: string;
  company: string;
  period: string;
  /** Inclusive `YYYY-MM` months; `end: null` means the role is current. */
  start: string;
  end: string | null;
  /** One or two sentences for the site; the CVs print `description`. */
  summary: string;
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
    spoor: string;
    forge: string;
    projects: string;
    experience: string;
    contact: string;
    menu: string;
  };
  hero: {
    name: string;
    lead: string;
    /** Professional summary printed on both CVs. */
    subtitle: string;
    card: {
      roleValue: string;
      locationValue: string;
    };
    cta1: string;
    cta3: string;
    terminalHint: string;
    faceCaption: string;
    codeCaption: string;
    showFace: string;
    showCode: string;
    pause: string;
    play: string;
    faceLabel: string;
    codeLabel: string;
  };
  spoor: {
    title: string;
    body: string;
    searchLabel: string;
    suggestionsLabel: string;
    matchOne: string;
    matchMany: string;
    matchNone: string;
    site: string;
    source: string;
    shotAlt: string;
    facts: string;
    droppedTitle: string;
    droppedIntro: string;
    dropped: { what: string; why: string; instead: string }[];
  };
  projects: {
    title: string;
    intro: string;
    before: string;
    after: string;
    items: ProjectItem[];
  };
  personalProjects: {
    title: string;
    items: ProjectItem[];
    demo: {
      inputLabel: string;
      outputLabel: string;
      changed: string;
      idle: string;
      note: string;
      copy: string;
      copied: string;
    };
  };
  techStack: {
    categories: TechStackCategory[];
  };
  experience: {
    title: string;
    intro: string;
    toolsLabel: string;
    /** Headings of the tool groups in data/career.ts, same order. */
    groups: string[];
    toolCount: string;
    alsoLabel: string;
    roles: ExperienceRole[];
  };
  education: {
    title: string;
    items: EducationItem[];
  };
  contact: {
    title: string;
    intro: string;
    sideAvailability: string;
    typeLabel: string;
    subjectLabel: string;
    messageLabel: string;
    openGmail: string;
    openMailApp: string;
    writeEmail: string;
    hint: string;
    drafted: string;
    subjectPlaceholder: string;
    messagePlaceholder: string;
    types: {
      project: string;
      job: string;
      consultancy: string;
      other: string;
    };
    errors: {
      required: string;
      tooShort: string;
      tooLong: string;
    };
  };
  ui: {
    skip: string;
    openTerminal: string;
    closeTerminal: string;
    switchLanguage: string;
    toDark: string;
    toLight: string;
    primaryNav: string;
  };
  footer: {
    description: string;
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
      spoor: "Spoor",
      forge: "Hash Forge",
      projects: "Client work",
      experience: "Experience",
      contact: "Contact",
      menu: "Menu",
    },
    hero: {
      name: "Zozimo Fernández",
      lead: "I design distributed systems, data pipelines and cloud infrastructure. When a tool doesn’t convince me, I write my own.",
      card: {
        roleValue: "Senior Software Engineer",
        locationValue: "Villahermosa, MX · Remote",
      },
      subtitle:
        "Senior Software Engineer focused on distributed, event-driven systems, Python, .NET, data engineering, and cloud architecture. I ship production-grade systems with strong fundamentals and clean boundaries.",
      cta1: "See my work",
      cta3: "Download CV",
      terminalHint: "Press Ctrl/Cmd + K to open the terminal",
      faceCaption: "This is me, drawn with dots. Move your pointer over them.",
      codeCaption:
        "This is the code of Spoor, my search engine for AI agents: 638 functions and 1,464 real calls. Spin it, or point at a dot.",
      showFace: "Show my face",
      showCode: "Show my code",
      pause: "Pause the animation",
      play: "Play the animation",
      faceLabel: "Portrait of Zozimo Fernández drawn with coloured dots",
      codeLabel: "Call graph of Spoor in 3D: every dot is a function and every line is a call",
    },
    spoor: {
      title: "Spoor finds code for AI agents without burning their context",
      body: "Here is its own code, sorted by module. In Django, 7,109 files, it finds a class in 3 ms where ripgrep takes 198, and it returns only what fits in the agent’s token budget.",
      searchLabel: "Search its functions",
      suggestionsLabel: "Suggested searches",
      matchOne: "function matches",
      matchMany: "functions match",
      matchNone: "No function matches. Try graph or parse.",
      site: "Open getspoor.dev",
      source: "Read the source",
      shotAlt: "Home page of getspoor.dev, with the headline “Code search your agent can afford”",
      facts: "Version 0.9, still pre-alpha. One binary written in Blood, MIT licensed, with an MCP server and native hooks for 11 agents.",
      droppedTitle: "Three things I threw out of Spoor",
      droppedIntro:
        "Anyone can list what they built. I learn more from what a project left behind, so I keep a written record of every decision.",
      dropped: [
        {
          what: "SQLite",
          why: "With it, and with a check of every file on each query, a search took between 166 and 639 ms.",
          instead: "I wrote a binary index that is read straight from memory. On Django, searches now take 3 to 10 ms.",
        },
        {
          what: "Hooks that decide",
          why: "One of Spoor’s warnings was approving the very command it warned about: an rm ran without asking.",
          instead: "Now hooks inform the agent and never grant permission.",
        },
        {
          what: "The end-of-turn check",
          why: "It would stop an agent that left broken references behind. Before building it, I measured the problem on 60 tasks.",
          instead: "Not one left a broken reference in code, so I didn’t build it.",
        },
      ],
    },
    projects: {
      title: "Systems I build for others",
      intro:
        "They belong to clients, so they appear without names or screenshots. The shape of each system is real.",
      before: "Before",
      after: "Django on EKS",
      items: [
        {
          title: "Multi-tenant health platform",
          category: "Architecture and backend",
          description:
            "C# and FastAPI services behind a YARP gateway that checks who is calling and for which tenant. PostgreSQL and SQL Server keep each tenant’s data apart.",
          stack: ["C#", "ASP.NET Core", "FastAPI", "YARP", "Blazor", "SQL Server", "PostgreSQL", "Windows Server"],
        },
        {
          title: "Hospitality platform backend",
          category: "Migration to Kubernetes",
          description:
            "A year moving Django services from legacy infrastructure to containers on AWS EKS, where they scale and recover on their own.",
          stack: ["Python", "Django", "MySQL", "Docker", "AWS EKS"],
        },
        {
          title: "Finance data pipeline",
          category: "Data engineering",
          description:
            "High-volume ETL: Parquet and CSV files of every shape on S3, brought into order with PySpark on AWS Glue.",
          stack: ["Python", "PySpark", "AWS Glue", "AWS S3"],
        },
      ],
    },
    personalProjects: {
      title: "Hash Forge: eleven algorithms, zero dependencies",
      items: [
        {
          title: "Spoor",
          category: "Code search for AI agents",
          url: "getspoor.dev",
          description:
            "Code search and code graph for AI agents: one binary written in Blood, with an MCP server and integrations for 11 agents. In Django (7,109 files) it finds a class in 3 ms (ripgrep: 198 ms) and keeps every answer within a token budget. MIT, pre-alpha.",
          stack: ["Blood", "MCP", "Trigram index", "mmap", "Code graph"],
          liveStats: { github: "Zozi96/spoor" },
        },
        {
          title: "hash-forge",
          category: "Open Source Python Library",
          url: "github.com/Zozi96/hash-forge",
          description:
            "One manager for eleven hashing algorithms in Python, on a native Rust core with no runtime dependencies. It handles sync, async and batch work, enforces safe minimums, and flags stored hashes that need an upgrade.",
          stack: ["Python", "Rust", "asyncio", "bcrypt", "Argon2", "PBKDF2"],
          liveStats: { pypi: "hash-forge", github: "Zozi96/hash-forge" },
        },
      ],
      demo: {
        inputLabel: "Change one letter and watch how many dots flip",
        outputLabel: "Stored hash",
        changed: "of 256 bits flipped by your last edit",
        idle: "256 bits, one dot each",
        note: "A real PBKDF2-SHA256 hash in the format Hash Forge stores, computed in your browser. What you type never leaves this page.",
        copy: "Copy",
        copied: "Copied",
      },
    },
    techStack: {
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
      title: "My career is a graph too",
      intro:
        "Open a role to light up its tools, or pick a tool to see where I used it.",
      toolsLabel: "Tools",
      groups: ["Languages", "Frameworks and libraries", "Data", "Cloud and delivery", "Identity and observability"],
      toolCount: "tools",
      alsoLabel: "I also work with",
      roles: [
        {
          title: "Senior Software Engineer",
          company: "ArkusNexus",
          period: "March 2023 – Present",
          start: "2023-03",
          end: null,
          summary: "I lead the architecture of a multi-tenant health platform. I also moved services to Kubernetes and built PySpark pipelines.",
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
          start: "2024-12",
          end: "2025-12",
          summary: "I led a distributed team that shipped async FastAPI services, with OAuth/OIDC sign-in and Celery queues.",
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
          start: "2022-04",
          end: "2023-03",
          summary: "I built the backend of a web platform with Django REST Framework, and the database that processes its invoices.",
          description: [
            "Built the core backend for a web platform with Django REST Framework — REST API design with JWT authentication and a maintainable service structure, consumed by an Angular frontend.",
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
          start: "2021-12",
          end: "2023-05",
          summary: "I led the technical side of a health product, with geospatial search for providers on PostGIS.",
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
          start: "2021-06",
          end: "2021-12",
          summary: "I developed booking-engine services for a resort chain, with Flask and MySQL.",
          description: [
            "Developed booking-engine services for a resort chain using Flask REST APIs, SQLAlchemy, and MySQL, with high-availability backend patterns.",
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
          start: "2020-08",
          end: "2021-07",
          summary: "I built a real-estate CRM with Django and PostgreSQL, and fixed its production issues.",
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
      title: "Which system is keeping you up at night?",
      intro:
        "I’m open to senior software engineering roles, and to projects where the architecture matters. Tell me what you need solved.",
      sideAvailability: "I usually reply within 24 hours.",
      typeLabel: "Inquiry type",
      subjectLabel: "Subject",
      messageLabel: "Message",
      openGmail: "Open in Gmail",
      openMailApp: "Use another mail app",
      writeEmail: "Write the email",
      hint: "Your email opens ready to send, so the reply lands in your own inbox.",
      drafted: "Your draft is ready: review it and press send. If nothing opened, write to",
      subjectPlaceholder: "A quick headline helps",
      messagePlaceholder: "Tell me a bit about the context, constraints, and what you need solved.",
      types: {
        project: "Project proposal",
        job: "Full-time opportunity",
        consultancy: "Consulting / architecture review",
        other: "Other",
      },
      errors: {
        required: "This field is required.",
        tooShort: "Write at least 20 characters so I have some context.",
        tooLong: "Keep it under 1000 characters.",
      },
    },
    ui: {
      skip: "Skip to main content",
      openTerminal: "Open terminal",
      closeTerminal: "Close terminal",
      switchLanguage: "Cambiar a español",
      toDark: "Switch to dark theme",
      toLight: "Switch to light theme",
      primaryNav: "Primary",
    },
    footer: {
      description: "Software that keeps its shape under real-world load.",
      illustratedCv: "Detailed CV (PDF)",
      email: "zozi.fer96@gmail.com",
      github: "github.com/Zozi96",
      linkedin: "linkedin.com/in/zozi",
      portfolio: "zozi.dev",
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
      spoor: "Spoor",
      forge: "Hash Forge",
      projects: "Clientes",
      experience: "Experiencia",
      contact: "Contacto",
      menu: "Menú",
    },
    hero: {
      name: "Zozimo Fernández",
      lead: "Diseño sistemas distribuidos, pipelines de datos e infraestructura en la nube. Cuando una herramienta no me convence, escribo la mía.",
      card: {
        roleValue: "Ingeniero de Software Senior",
        locationValue: "Villahermosa, MX · Remoto",
      },
      subtitle:
        "Ingeniero de Software Senior enfocado en sistemas distribuidos y event-driven, Python, .NET, data engineering y arquitectura cloud. Entrego software de producción con fundamentos sólidos y límites claros.",
      cta1: "Ver mi trabajo",
      cta3: "Descargar CV",
      terminalHint: "Presiona Ctrl/Cmd + K para abrir la terminal",
      faceCaption: "Este soy yo, dibujado con puntos. Pasa el cursor por encima.",
      codeCaption:
        "Este es el código de Spoor, mi buscador para agentes de IA: 638 funciones y 1,464 llamadas reales. Gíralo o señala un punto.",
      showFace: "Ver mi cara",
      showCode: "Ver mi código",
      pause: "Pausar la animación",
      play: "Reanudar la animación",
      faceLabel: "Retrato de Zozimo Fernández dibujado con puntos de colores",
      codeLabel: "Grafo de llamadas de Spoor en 3D: cada punto es una función y cada línea, una llamada",
    },
    spoor: {
      title: "Spoor busca código para agentes de IA sin gastarles el contexto",
      body: "Aquí está su propio código, ordenado por módulo. En Django, con 7,109 archivos, encuentra una clase en 3 ms donde ripgrep tarda 198, y devuelve solo lo que cabe en el presupuesto de tokens del agente.",
      searchLabel: "Busca entre sus funciones",
      suggestionsLabel: "Búsquedas sugeridas",
      matchOne: "función coincide",
      matchMany: "funciones coinciden",
      matchNone: "Ninguna función coincide. Prueba con graph o parse.",
      site: "Abrir getspoor.dev",
      source: "Leer el código",
      shotAlt: "Portada de getspoor.dev, con el titular “Code search your agent can afford”",
      facts: "Versión 0.9, todavía en pre-alpha. Un solo binario escrito en Blood, con licencia MIT, servidor MCP y hooks nativos para 11 agentes.",
      droppedTitle: "Tres cosas que saqué de Spoor",
      droppedIntro:
        "Cualquiera puede listar lo que construyó. Yo aprendo más de lo que un proyecto dejó atrás, así que guardo por escrito cada decisión.",
      dropped: [
        {
          what: "SQLite",
          why: "Con él, y revisando todos los archivos en cada consulta, una búsqueda tardaba entre 166 y 639 ms.",
          instead: "Escribí un índice binario que se lee directo de memoria. En Django, hoy las búsquedas tardan de 3 a 10 ms.",
        },
        {
          what: "Los hooks que deciden",
          why: "Un aviso de Spoor aprobaba justo el comando del que advertía: un rm se ejecutó sin preguntar.",
          instead: "Ahora los hooks informan al agente y nunca dan permiso.",
        },
        {
          what: "El freno de fin de turno",
          why: "Iba a detener al agente que dejara referencias rotas. Antes de construirlo, medí el problema en 60 tareas.",
          instead: "Ninguna dejó una referencia rota en el código, así que no lo construí.",
        },
      ],
    },
    projects: {
      title: "Sistemas que construyo para otros",
      intro:
        "Son de mis clientes, así que van sin nombres ni capturas. La forma de cada sistema es real.",
      before: "Antes",
      after: "Django en EKS",
      items: [
        {
          title: "Plataforma de salud multi-tenant",
          category: "Arquitectura y backend",
          description:
            "Servicios en C# y FastAPI detrás de un gateway YARP que comprueba quién llama y para qué cliente. PostgreSQL y SQL Server mantienen separados los datos de cada uno.",
          stack: ["C#", "ASP.NET Core", "FastAPI", "YARP", "Blazor", "SQL Server", "PostgreSQL", "Windows Server"],
        },
        {
          title: "Backend para plataforma de hospitalidad",
          category: "Migración a Kubernetes",
          description:
            "Un año moviendo servicios Django de infraestructura heredada a contenedores en AWS EKS, donde escalan y se recuperan solos.",
          stack: ["Python", "Django", "MySQL", "Docker", "AWS EKS"],
        },
        {
          title: "Pipeline de datos financieros",
          category: "Ingeniería de datos",
          description:
            "ETL de alto volumen: archivos Parquet y CSV de todas las formas en S3, puestos en orden con PySpark sobre AWS Glue.",
          stack: ["Python", "PySpark", "AWS Glue", "AWS S3"],
        },
      ],
    },
    personalProjects: {
      title: "Hash Forge: once algoritmos, cero dependencias",
      items: [
        {
          title: "Spoor",
          category: "Buscador de código para agentes de IA",
          url: "getspoor.dev",
          description:
            "Buscador y grafo de código para agentes de IA: un solo binario escrito en Blood, con servidor MCP e integraciones para 11 agentes. En Django (7,109 archivos) encuentra una clase en 3 ms (ripgrep: 198 ms) y limita cada respuesta a un presupuesto de tokens. MIT, en pre-alpha.",
          stack: ["Blood", "MCP", "Índice de trigramas", "mmap", "Grafo de código"],
          liveStats: { github: "Zozi96/spoor" },
        },
        {
          title: "hash-forge",
          category: "Librería Python Open Source",
          url: "github.com/Zozi96/hash-forge",
          description:
            "Un solo manager para once algoritmos de hashing en Python, sobre un núcleo nativo en Rust y sin dependencias en runtime. Cubre uso síncrono, async y por lotes, exige mínimos seguros y avisa qué hashes guardados conviene actualizar.",
          stack: ["Python", "Rust", "asyncio", "bcrypt", "Argon2", "PBKDF2"],
          liveStats: { pypi: "hash-forge", github: "Zozi96/hash-forge" },
        },
      ],
      demo: {
        inputLabel: "Cambia una letra y mira cuántos puntos se mueven",
        outputLabel: "Hash guardado",
        changed: "de 256 bits cambiaron con tu última edición",
        idle: "256 bits, un punto por bit",
        note: "Es un hash PBKDF2-SHA256 real, en el formato que guarda Hash Forge, calculado en tu navegador. Lo que escribes no sale de esta página.",
        copy: "Copiar",
        copied: "Copiado",
      },
    },
    techStack: {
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
      title: "Mi carrera también es un grafo",
      intro:
        "Abre un puesto para encender sus herramientas, o elige una herramienta para ver dónde la usé.",
      toolsLabel: "Herramientas",
      groups: ["Lenguajes", "Frameworks y librerías", "Datos", "Nube y entrega", "Identidad y observabilidad"],
      toolCount: "herramientas",
      alsoLabel: "También trabajo con",
      roles: [
        {
          title: "Ingeniero de Software Senior",
          company: "ArkusNexus",
          period: "Marzo 2023 – Presente",
          start: "2023-03",
          end: null,
          summary: "Lidero la arquitectura de una plataforma de salud multi-tenant. También llevé servicios a Kubernetes y construí pipelines con PySpark.",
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
          start: "2024-12",
          end: "2025-12",
          summary: "Lideré un equipo distribuido que entregó servicios async en FastAPI, con acceso por OAuth/OIDC y colas en Celery.",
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
          start: "2022-04",
          end: "2023-03",
          summary: "Construí el backend de una plataforma web con Django REST Framework y la base de datos que procesa sus facturas.",
          description: [
            "Construí el backend principal de una plataforma web con Django REST Framework — diseño de APIs REST con autenticación JWT y estructura de servicios mantenible, consumido por un frontend en Angular.",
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
          start: "2021-12",
          end: "2023-05",
          summary: "Dirigí la parte técnica de un producto de salud, con búsqueda geoespacial de proveedores sobre PostGIS.",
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
          start: "2021-06",
          end: "2021-12",
          summary: "Desarrollé servicios del motor de reservas de una cadena de resorts, con Flask y MySQL.",
          description: [
            "Desarrollé servicios del booking engine para una cadena de resorts con APIs REST en Flask, SQLAlchemy y MySQL, y patrones backend de alta disponibilidad.",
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
          start: "2020-08",
          end: "2021-07",
          summary: "Construí un CRM inmobiliario con Django y PostgreSQL, y resolví sus incidencias en producción.",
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
      title: "¿Qué sistema te está quitando el sueño?",
      intro:
        "Estoy abierto a roles de ingeniería de software senior y a proyectos donde la arquitectura importe. Cuéntame qué necesitas resolver.",
      sideAvailability: "Normalmente respondo en menos de 24 horas.",
      typeLabel: "Tipo de consulta",
      subjectLabel: "Asunto",
      messageLabel: "Mensaje",
      openGmail: "Abrir en Gmail",
      openMailApp: "Usar otra app de correo",
      writeEmail: "Escribir el correo",
      hint: "El correo se abre listo para enviar y la respuesta te llega a tu propia bandeja.",
      drafted: "Tu borrador está listo: revísalo y envíalo. Si no se abrió nada, escribe a",
      subjectPlaceholder: "Un encabezado corto ayuda bastante",
      messagePlaceholder: "Cuéntame un poco del contexto, restricciones y qué necesitas resolver.",
      types: {
        project: "Propuesta de proyecto",
        job: "Oportunidad full-time",
        consultancy: "Consultoría / revisión de arquitectura",
        other: "Otro",
      },
      errors: {
        required: "Este campo es obligatorio.",
        tooShort: "Escribe al menos 20 caracteres para darme contexto.",
        tooLong: "Usa menos de 1000 caracteres.",
      },
    },
    ui: {
      skip: "Saltar al contenido principal",
      openTerminal: "Abrir terminal",
      closeTerminal: "Cerrar terminal",
      switchLanguage: "Switch to English",
      toDark: "Cambiar a tema oscuro",
      toLight: "Cambiar a tema claro",
      primaryNav: "Principal",
    },
    footer: {
      description: "Software que mantiene su forma bajo carga real.",
      illustratedCv: "CV detallado (PDF)",
      email: "zozi.fer96@gmail.com",
      github: "github.com/Zozi96",
      linkedin: "linkedin.com/in/zozi",
      portfolio: "zozi.dev",
      rights: "Todos los derechos reservados",
    },
  },
};
