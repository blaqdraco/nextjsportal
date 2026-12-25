// src/app/config/experience.js
// Matches the CV in public/resume.pdf. Each item supports:
// { title, org, location, start, end, bullets: ["..."], link?, tags: ["..."] }

export const EXPERIENCES = [
  {
    title: "Software Developer (Contract)",
    org: "Ministry of Minerals",
    location: "Tanzania",
    start: "Apr 2026",
    end: "Present",
    tags: ["Django", "SQL", "Linux", "Proxmox", "CI/CD"],
    bullets: [
      "Build and maintain backend services for government platforms, including the TMIC 2026 conference platform, designed to handle registration for more than 2,000 expected delegates from over 50 countries.",
      "Coordinate with Ministry stakeholders to translate operational and business requirements into MIS features and production releases, delivered in Agile/Scrum iterations.",
      "Optimize SQL queries and data models for large-scale stakeholder and registration data, improving response times during peak registration periods.",
      "Deploy, monitor, and maintain production servers on Linux and Proxmox, using Git-based version control and CI/CD deployment workflows to minimize downtime.",
      "Run automated backend, integration, and UAT testing of approval and reporting workflows, and prepare technical and user documentation for releases.",
    ],
  },
  {
    title: "Software Developer (Part-time)",
    org: "Tanzania Mentors Action (TMA)",
    location: "Tanzania",
    start: "Jan 2026",
    end: "Present",
    tags: ["REST APIs", "Databases", "Access Control", "Testing"],
    bullets: [
      "Designed and developed a full-cycle recruitment system with applicant tracking and workflow automation for an international NGO operating across multiple sectors worldwide.",
      "Built RESTful APIs and structured databases to support high-volume user interactions, with role-based access control for HR teams and external candidates.",
      "Translate HR requirements into iterative production releases, using Git for version control and code reviews.",
      "Maintain reliability for global users through debugging, root-cause analysis, refactoring, and unit and integration testing, supported by user documentation and release notes.",
    ],
  },
  {
    title: "Software Developer (Contract)",
    org: "Ministry of Communication and Information Technology (MCIT)",
    location: "Tanzania",
    start: "Feb 2025",
    end: "Nov 2025",
    tags: ["Django ORM", "API Design", "M-Pesa", "Agile/Scrum"],
    bullets: [
      "Designed relational data models for startups, mentors, and hubs using Django ORM for Startup Hub Connect.",
      "Contributed to API design, offline-first architecture, and M-Pesa integration for Jamii Stack, part of Tanzania's national digital public infrastructure.",
      "Resolved API and integration issues through debugging, root-cause analysis, and refactoring for stable performance.",
      "Worked with developers in an Agile/Scrum team to align system architecture and improve scalability, using Git version control and code reviews.",
      "Supported integration testing and UAT, and wrote technical documentation for releases.",
    ],
  },
  {
    title: "IT Support (Field Attachment)",
    org: "Kinondoni Municipal Council",
    location: "Tanzania",
    start: "Aug 2023",
    end: "Sep 2023",
    tags: ["Hardware Support", "Networking", "Operating Systems"],
    bullets: [
      "Provided technical support for hardware, software, and network systems across municipal offices.",
      "Installed and maintained operating systems and user environments, and assisted with database management and system backups.",
    ],
  },
  {
    title: "Software Developer (Field Attachment)",
    org: "Mayocoo Digital Agency",
    location: "Tanzania",
    start: "Aug 2022",
    end: "Sep 2022",
    tags: ["Laravel", "Flutter", "APIs"],
    bullets: [
      "Developed Laravel backend features and Flutter mobile UI components for an e-commerce system, and integrated APIs between frontend and backend.",
    ],
  },
];

export const EDUCATION = [
  {
    title: "Master of Science in Cybersecurity and Digital Forensics",
    org: "The University of Dodoma (UDOM)",
    location: "Dodoma, Tanzania",
    start: "Dec 2025",
    end: "Present",
    bullets: [
      "Research: Verifying backup effectiveness for e-government systems in Tanzania (case study: Ministry of Minerals).",
    ],
  },
  {
    title: "Bachelor of Science in Software Engineering",
    org: "The University of Dodoma (UDOM)",
    location: "Dodoma, Tanzania",
    start: "Oct 2020",
    end: "Jul 2024",
    bullets: [],
  },
  {
    title: "Advanced Certificate of Secondary Education (ACSEE)",
    org: "St. Amedeus High School",
    location: "Tanzania",
    start: "Jul 2018",
    end: "May 2020",
    bullets: [],
  },
  {
    title: "O-Level (CSEE)",
    org: "Star High School",
    location: "Tanzania",
    start: "Jan 2014",
    end: "Nov 2017",
    bullets: [],
  },
  {
    title: "Primary Education",
    org: "Safina Primary School",
    location: "Tanzania",
    start: "Jan 2007",
    end: "Dec 2013",
    bullets: [],
  },
];
