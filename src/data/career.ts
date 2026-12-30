/**
 * Tool nodes of the career graph. Group order follows `experience.groups` in
 * content.ts, which supplies the translated headings.
 */
export const toolGroups: string[][] = [
  ["Python", "C#", "TypeScript", "JavaScript", "SQL"],
  [
    "Django",
    "Django REST Framework",
    "FastAPI",
    "Litestar",
    "Flask",
    "SQLAlchemy",
    "ASP.NET Core",
    "YARP",
    "Blazor",
    "Express",
    "Next.js",
    "Angular",
    "Bootstrap",
    "jQuery",
    "Celery",
    "pytest",
  ],
  [
    "PostgreSQL",
    "PostGIS",
    "MySQL",
    "SQL Server",
    "MongoDB",
    "Motor",
    "Mongoose",
    "Redis",
    "PySpark",
    "AWS Glue",
  ],
  [
    "Docker",
    "docker-compose",
    "Kubernetes",
    "AWS EKS",
    "AWS ECS",
    "AWS EC2",
    "AWS S3",
    "AWS RDS",
    "DigitalOcean",
    "Windows Server",
    "Git",
    "Bitbucket",
  ],
  [
    "OAuth 2.0",
    "OIDC",
    "JWT",
    "AWS Cognito",
    "openid-client",
    "jose",
    "Seq",
    "AWS CloudWatch",
    "DataDog",
    "LangSmith",
  ],
];

/** Role tools written differently from their node. */
const aliases: Record<string, string> = {
  S3: "AWS S3",
  CloudWatch: "AWS CloudWatch",
  OAuth: "OAuth 2.0",
};

/** A framework or engine that settles which language the work was in. */
const implied: Record<string, string> = {
  Django: "Python",
  "Django REST Framework": "Python",
  FastAPI: "Python",
  Flask: "Python",
  PySpark: "Python",
  "ASP.NET Core": "C#",
  jQuery: "JavaScript",
  Mongoose: "JavaScript",
  PostgreSQL: "SQL",
  MySQL: "SQL",
  "SQL Server": "SQL",
};

/** Role tools that are practices or third-party products, not stack nodes. */
export const unlistedTools = new Set(["REST", "Reporting", "AWS", "Google Maps", "Salesforce"]);

const known = new Set(toolGroups.flat());

/** Nodes that a list of tools connects to. */
export function linkedTools(tools: string[]): Set<string> {
  const linked = new Set<string>();
  for (const tool of tools) {
    const node = aliases[tool] ?? tool;
    if (known.has(node)) linked.add(node);
    if (implied[node]) linked.add(implied[node]);
  }
  return linked;
}

export interface Career {
  /** Tool nodes of every role, same order as the roles. */
  byRole: Set<string>[];
  /** Tool groups without the nodes that no role reaches. */
  groups: string[][];
  /** Tools outside every listed role. */
  others: string[];
}

/**
 * Connects roles and tools. All the client projects on the page belong to the
 * current role, so their stacks count towards it.
 */
export function buildCareer(
  roles: { tools: string[]; end: string | null }[],
  projects: { stack: string[] }[],
): Career {
  const projectStacks = projects.flatMap(({ stack }) => stack);
  const byRole = roles.map(({ tools, end }) =>
    linkedTools(end === null ? [...tools, ...projectStacks] : tools),
  );
  const reached = new Set(byRole.flatMap((tools) => [...tools]));
  return {
    byRole,
    groups: toolGroups.map((group) => group.filter((tool) => reached.has(tool))),
    others: toolGroups.flat().filter((tool) => !reached.has(tool)),
  };
}
