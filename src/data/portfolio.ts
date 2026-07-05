import type { Portfolio } from '@/types';

/**
 * ============================================================================
 *  PORTFOLIO DATA — auto-generated from `Vadansh_Resume_Software_Engineer.pdf`
 * ============================================================================
 *
 * This is the single source of truth for the whole 3D world. Every building,
 * sign, panel and statistic is generated from this object. To update your
 * portfolio, edit the fields here — no component code needs to change.
 *
 * NOTE ON LINKS: the resume references LinkedIn / GitHub / LeetCode but does
 * not embed the full URLs. Sensible handles have been inferred below and are
 * marked with `// TODO(verify)`. Update them to your real profile URLs.
 */
export const portfolio: Portfolio = {
  name: 'Vadansh Kulshreshtha',
  title: 'Software Development Engineer 2',
  tagline: 'Backend systems · Performance · Scalable enterprise software',
  summary:
    'Software Development Engineer (SDE 2) with expertise in backend systems, performance optimization, and scalable enterprise applications. Proven track record of improving system performance (up to 7x) and driving security and architectural improvements. Experienced in legacy and modern C++ (C++11/14/17/20), .NET, distributed systems, and maintaining clean, heavily documented project histories using Git.',
  location: 'Kolkata, India',

  contacts: [
    {
      id: 'email',
      label: 'Email',
      href: 'mailto:vadansh2001@gmail.com',
      value: 'vadansh2001@gmail.com',
      icon: 'email',
      copyable: true,
    },
    {
      id: 'phone',
      label: 'Phone',
      href: 'tel:+919106666031',
      value: '+91 91066 66031',
      icon: 'phone',
      copyable: true,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/vadanshkulshreshtha', // TODO(verify)
      value: 'in/vadanshkulshreshtha',
      icon: 'linkedin',
    },
    {
      id: 'github',
      label: 'GitHub',
      href: 'https://github.com/vadansh19', // TODO(verify)
      value: 'github.com/vadansh19',
      icon: 'github',
    },
    {
      id: 'leetcode',
      label: 'LeetCode',
      href: 'https://leetcode.com/u/vadansh2001', // TODO(verify)
      value: 'leetcode.com/u/vadansh2001',
      icon: 'leetcode',
    },
    {
      id: 'resume',
      label: 'Download Résumé',
      href: 'resume/Vadansh_Resume.pdf',
      value: 'Vadansh_Resume.pdf',
      icon: 'resume',
    },
  ],

  // Headline metrics that animate/count-up around the world.
  stats: [
    { id: 'perf', value: 7, suffix: 'x', label: 'Peak performance gain' },
    { id: 'repos', value: 55, suffix: '+', label: 'Repos migrated to GitHub' },
    { id: 'records', value: 320000, suffix: '+', label: 'Daily records processed' },
    { id: 'vulns', value: 28, suffix: '+', label: 'Vulnerabilities resolved' },
    { id: 'coverage', value: 37, suffix: '%', label: 'Test-coverage increase' },
    { id: 'exp', value: 3, suffix: '+', label: 'Years of experience' },
  ],

  experience: [
    {
      id: 'hyland',
      company: 'Hyland',
      role: 'Software Development Engineer 2 (SDE 2)',
      period: 'Sep 2025 – Present',
      location: 'Hybrid · Kolkata',
      startYear: 2025,
      tags: ['C++', '.NET', 'Security', 'HL7 / DICOM / FHIR', 'AI Agents'],
      highlights: [
        'Led end-to-end vulnerability remediation and migration of 55+ repositories from Bitbucket to GitHub, establishing clean commit histories; received the “Ownership, Accountability and Urgency” award within 3 months for driving timely cross-functional execution.',
        'Increased codebase test coverage by ~37% using AI-assisted development (GitHub Copilot) to generate unit tests, reducing manual testing time by ~22% and accelerating release cycles.',
        'Refactored critical C++ code paths and migrated compute-heavy logic to the application server, decreasing average API response time by 40% and significantly improving scalability.',
        'Achieved 100% compliance with strict healthcare security standards by designing threat models for 6 enterprise components and resolving 28+ vulnerabilities identified via SAST and DAST tools.',
        'Authored .md configuration files to deploy multiple AI agents for detecting NuGet package version mismatches, and designed architectural templates to guide AI code generation.',
        'Integrated complex healthcare data standards (HL7, DICOM, FHIR) to build domain-specific enterprise applications capable of securely processing 320,000+ daily records.',
      ],
    },
    {
      id: 'einnosys',
      company: 'eInnoSys Technologies',
      role: 'Software Engineer',
      period: 'Nov 2022 – Sep 2025',
      location: 'Ahmedabad, Gujarat',
      startYear: 2022,
      tags: ['C++', 'C#', 'Multithreading', 'OCR', 'SECS/GEM', 'MFC'],
      highlights: [
        'Optimized an OCR system for 75 tags, drastically reducing processing time from 1.5 seconds to 200 milliseconds (~7.5x improvement).',
        'Enhanced product architecture using advanced multithreading techniques in C++, boosting overall system efficiency by 60%.',
        'Developed and maintained C++/C# applications, ensuring seamless integration with the SECS/GEM protocol for complex fab automation.',
        'Developed a pattern-detection algorithm, significantly reducing search execution times from 1 minute to 20 seconds.',
        'Refactored and modularized components within a legacy machine codebase using C++ MFC, boosting productivity by 70% and improving long-term scalability.',
      ],
    },
    {
      id: 'remotasks',
      company: 'Remotasks',
      role: 'AI Trainer',
      period: 'Jan 2024 – May 2025',
      location: 'Freelance',
      startYear: 2024,
      tags: ['RAG', 'Python', 'JavaScript', 'AWS Textract', 'Data Quality'],
      highlights: [
        'Contributed to foundation-model training pipelines through large-scale data annotation, validation, and quality-assurance workflows.',
        'Worked on RAG (Retrieval-Augmented Generation) pipelines, improving response accuracy by enhancing context relevance and data quality.',
        'Developed and optimized Python and JavaScript scripts to automate annotation workflows, improving efficiency and reducing manual effort.',
        'Improved OCR processing by migrating from Tesseract-based local servers to AWS Textract, enabling scalable and more accurate document processing.',
        'Performed detailed data-quality analysis and validation, ensuring high-quality datasets for model training and evaluation.',
      ],
    },
  ],

  projects: [
    {
      id: 'idp-rag',
      name: 'Intelligent Document Processing & RAG API System',
      tagline: 'Cloud-scale OCR + semantic search over documents',
      stack: ['C#', '.NET 8', 'ASP.NET Core', 'AWS Textract', 'OpenAI', 'PostgreSQL (pgvector)'],
      problem:
        'Traditional OCR pipelines were inaccurate and hard to scale, and there was no way to ask natural-language questions across large document sets.',
      solution:
        'Designed and developed a scalable document-processing system with ASP.NET Core enabling upload, OCR extraction, and semantic querying, backed by a Retrieval-Augmented Generation pipeline.',
      highlights: [
        'Integrated AWS Textract to replace traditional OCR pipelines, improving accuracy and enabling cloud-based scalable processing.',
        'Implemented RAG using embeddings and LLMs to enable context-aware question answering over documents.',
        'Built RESTful APIs with proper layering (Controller → Service → Repository) for a modular, maintainable architecture.',
        'Used PostgreSQL with pgvector to store embeddings and enable efficient semantic search.',
      ],
      impact: [
        'Cloud-scalable OCR replacing brittle local pipelines',
        'Context-aware Q&A over arbitrary document sets',
        'Clean, layered, maintainable API architecture',
      ],
    },
  ],

  skills: [
    {
      id: 'ai-backend',
      name: 'AI & Backend Expertise',
      level: 92,
      skills: [
        'RAG Pipelines',
        'OCR Optimization',
        'AWS Textract',
        'Backend API Design',
        'Performance Optimization',
      ],
    },
    {
      id: 'languages',
      name: 'Programming Languages',
      level: 95,
      skills: ['C++ (11/14/17/20 + Legacy)', 'C#', 'Python', 'JavaScript', 'Java', 'SQL'],
    },
    {
      id: 'frameworks',
      name: 'Frameworks & Technologies',
      level: 88,
      skills: [
        '.NET (4.x + 6/8)',
        'ASP.NET Core',
        'Web API',
        'AWS (Textract, S3)',
        'WPF',
        'MFC',
        'OpenCV',
        'Tesseract',
      ],
    },
    {
      id: 'core',
      name: 'Core Concepts',
      level: 90,
      skills: [
        'Object-Oriented Programming',
        'Design Patterns',
        'Multithreading',
        'System Design',
        'OCR',
        'Image Processing',
      ],
    },
    {
      id: 'tools',
      name: 'Development Tools',
      level: 85,
      skills: ['Visual Studio', 'VS Code', 'Docker', 'Jenkins', 'VMware', 'GitHub Actions (CI/CD)'],
    },
    {
      id: 'databases',
      name: 'Databases',
      level: 82,
      skills: ['SQL Server', 'Oracle', 'MySQL', 'PostgreSQL'],
    },
    {
      id: 'vcs',
      name: 'Version Control',
      level: 88,
      skills: ['Git', 'SVN', 'TFS', 'Bitbucket'],
    },
  ],

  education: [
    {
      id: 'gec',
      institution: 'Government Engineering College, Gandhinagar',
      degree: 'B.E. in Electronics and Communication Engineering',
      period: '2019 – 2023',
      location: 'Gandhinagar, Gujarat',
      detail: 'CGPA: 8.44 / 10.00',
    },
  ],

  achievements: [
    {
      id: 'ownership-award',
      title: '“Ownership, Accountability & Urgency” Award — Hyland',
      detail:
        'Awarded within 3 months for leading vulnerability remediation and the migration of 55+ repositories to GitHub.',
      metric: { value: 3, suffix: ' mo', label: 'Time to award' },
    },
    {
      id: 'onbase-cert',
      title: 'Hyland Certified OnBase Healthcare Administrator Associate (2025)',
      detail:
        'Demonstrated expertise in enterprise healthcare content management and the OnBase platform.',
    },
    {
      id: 'japan',
      title: 'Onsite Development in Japan — 4D & Rohm Project',
      detail: 'Led onsite development; awarded a Letter of Appreciation by the CEO for exceptional contribution.',
    },
    {
      id: 'platinum',
      title: 'Platinum Team — Remotasks',
      detail: 'Selected for the Platinum Team for consistently high-quality AI-training contributions.',
    },
    {
      id: 'leetcode',
      title: 'Consistent Algorithmic Practice — LeetCode',
      detail: 'Strong problem-solving skills demonstrated via consistent competitive practice.',
    },
  ],

  languages: ['English', 'Hindi'],
};
