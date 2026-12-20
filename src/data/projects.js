export const PROJECTS_SECTION_HEADER = {
  eyebrow: '04 // PROJECTS SHOWCASE',
  titleLead: "THINGS I'VE",
  titleAccent: 'BUILT',
  subtitle:
    'Turning ideas into experiences through code, creativity and technology.',
}

export const PROJECT_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'ai', label: 'AI' },
  { id: 'web', label: 'Web Development' },
  { id: 'cybersecurity', label: 'Cybersecurity' },
  { id: 'automation', label: 'Automation' },
]

/**
 * Maintainable project showcase & case study configuration.
 * Add actual `githubUrl`, `liveUrl`, and `screenshots` ({ src, alt, caption })
 * when confirmed assets are ready. Unconfigured links remain marked Coming Soon.
 */
export const PROJECTS_LIST = [
  {
    id: 'personal-ai-agent',
    code: 'PROJECT 01',
    title: 'Personal AI Agent',
    categoryLabel: 'AI / Automation',
    filters: ['all', 'ai', 'automation'],
    featured: true,
    previewVariant: 'agent',
    summary:
      'An AI-powered personal assistant designed to automate tasks and simplify everyday workflows.',
    details:
      'Designed to streamline repetitive routines through structured task assistance and workflow automation, reducing friction between user intent and daily execution.',
    highlights: [
      'Task automation focused on simplifying everyday personal workflows',
      'Structured assistant flow tailored for clear, repeatable interactions',
      'Editable architecture ready to document confirmed tools and APIs',
    ],
    technologies: ['Artificial Intelligence', 'Task Automation', 'Editable Stack'],
    stackNote:
      'Editable technology tags — replace with confirmed languages, frameworks, and APIs in src/data/projects.js.',
    githubUrl: null,
    liveUrl: null,
    screenshots: [],
    caseStudy: {
      overview:
        'Personal AI Agent is an AI-powered personal assistant built to automate repetitive tasks and simplify everyday digital workflows from a unified interaction flow.',
      sections: [
        {
          id: 'problem-motivation',
          title: 'Problem & Motivation',
          content:
            'Everyday technical and personal workflows often involve repetitive coordination across small tasks. The motivation behind this project was to explore how an AI-powered assistant can reduce manual overhead and organize routine actions cleanly.',
        },
        {
          id: 'proposed-solution',
          title: 'Proposed Solution',
          content:
            'A personal AI assistant structure that accepts user requests, breaks down routine tasks into structured steps, and simplifies day-to-day workflow execution.',
        },
        {
          id: 'key-capabilities',
          title: 'Key Capabilities',
          bullets: [
            'Task automation for routine personal workflows',
            'AI-assisted request handling and structured task guidance',
            'Editable capability list — extend with confirmed integrations as development progresses',
          ],
        },
        {
          id: 'development-challenges',
          title: 'Development Challenges',
          content:
            'Editable section — document specific implementation challenges encountered while designing reliable task boundaries, input handling, and workflow automation.',
        },
        {
          id: 'learning-outcomes',
          title: 'Learning Outcomes',
          content:
            'Editable section — strengthened practical understanding of structuring AI-driven workflows, keeping assistant behavior predictable, and designing clean user interactions.',
        },
      ],
      architectureNote:
        'Conceptual workflow reflecting confirmed assistant structure; specific APIs or integrations can be added as they are finalized.',
      architectureNodes: [
        {
          id: 'input',
          layer: 'Interface',
          title: 'User Task Input',
          detail: 'Natural-language task or workflow request from the user.',
        },
        {
          id: 'core',
          layer: 'AI Layer',
          title: 'Personal AI Agent Core',
          detail: 'Interprets intent and organizes task automation steps.',
        },
        {
          id: 'output',
          layer: 'Execution',
          title: 'Workflow Output',
          detail: 'Delivers simplified, automated task assistance.',
        },
      ],
    },
  },
  {
    id: 'ai-summarization-platform',
    code: 'PROJECT 02',
    title: 'AI-Powered Summarization Platform',
    categoryLabel: 'AI / Web Development',
    filters: ['all', 'ai', 'web'],
    featured: false,
    previewVariant: 'summarizer',
    summary:
      'An AI-powered platform that helps users summarize content efficiently.',
    details:
      'A full-stack web application combining a React frontend with a Flask backend and OpenAI integration to help users distill lengthy content into concise summaries.',
    highlights: [
      'Responsive React interface for submitting content and reading summaries',
      'Flask backend handling API communication and validation',
      'OpenAI integration powering efficient content summarization',
    ],
    technologies: ['React', 'Flask', 'OpenAI'],
    stackNote: null,
    githubUrl: null,
    liveUrl: null,
    screenshots: [],
    caseStudy: {
      overview:
        'AI-Powered Summarization Platform is a full-stack web application built with React, Flask, and OpenAI to help users condense long-form content into clear, readable summaries.',
      sections: [
        {
          id: 'problem-statement',
          title: 'Problem Statement',
          content:
            'Reviewing lengthy articles, notes, and text blocks takes significant time. Users benefit from a focused web tool that converts dense content into concise summaries without unnecessary clutter.',
        },
        {
          id: 'solution',
          title: 'Solution',
          content:
            'Built a streamlined React web interface connected to a Python Flask backend that securely communicates with OpenAI to return structured summaries directly to the user.',
        },
        {
          id: 'application-workflow',
          title: 'Application Workflow',
          bullets: [
            'User pastes or provides content inside the React frontend',
            'React sends the summarization request to the Flask API endpoint',
            'Flask forwards the request to OpenAI for processing',
            'Generated summary is returned and rendered cleanly in the UI',
          ],
        },
        {
          id: 'frontend-backend',
          title: 'Frontend & Backend Architecture',
          content:
            'Separates presentation and user interaction in React from server-side request orchestration in Flask, keeping API handling modular and maintainable.',
        },
        {
          id: 'ai-integration',
          title: 'AI Integration',
          content:
            'Integrates OpenAI on the backend via Flask so summarization requests are handled cleanly outside the client browser.',
        },
        {
          id: 'challenges-learnings',
          title: 'Challenges & Learnings',
          content:
            'Connecting the React frontend cleanly to the Flask API, managing asynchronous loading and error states, and structuring clear backend boundaries around OpenAI requests.',
        },
      ],
      architectureNote:
        'Confirmed three-part architecture connecting React, Flask, and OpenAI.',
      architectureNodes: [
        {
          id: 'frontend',
          layer: 'Frontend',
          title: 'React UI',
          detail: 'Handles content input, loading state, and summary display.',
        },
        {
          id: 'backend',
          layer: 'Backend',
          title: 'Flask Server',
          detail: 'Receives client requests and manages server-side routing.',
        },
        {
          id: 'ai',
          layer: 'AI Service',
          title: 'OpenAI',
          detail: 'Processes submitted text and generates the concise summary.',
        },
      ],
    },
  },
  {
    id: 'sahaya-community-platform',
    code: 'PROJECT 03',
    title: 'Sahaya',
    categoryLabel: 'AI / Sustainability / Web Development',
    filters: ['all', 'ai', 'web'],
    featured: false,
    previewVariant: 'sahaya',
    summary:
      'A hackathon project focused on community sustainability and connecting users with reuse, repair, recycling, refurbishment and parts-recovery solutions.',
    details:
      'Built in a hackathon setting to support sustainable community decisions through product analysis, circular-economy pathway recommendations, and a certified vendor discovery concept.',
    highlights: [
      'Product analysis workflow guiding sustainable end-of-use decisions',
      'Recommendations across reuse, repair, recycling, refurbishment, and parts recovery',
      'Certified vendor discovery concept connecting community needs with local options',
    ],
    technologies: ['AI Analysis', 'Sustainability', 'Web Development', 'Editable Stack'],
    stackNote:
      'Update technology tags with the confirmed hackathon stack in src/data/projects.js.',
    githubUrl: null,
    liveUrl: null,
    screenshots: [],
    caseStudy: {
      overview:
        'Sahaya is a hackathon project centered on community sustainability—helping users analyze items and discover practical reuse, repair, recycling, refurbishment, and parts-recovery pathways alongside a certified vendor discovery concept.',
      sections: [
        {
          id: 'problem-statement',
          title: 'Problem Statement',
          content:
            'Many repairable or recoverable items are discarded prematurely because individuals lack accessible guidance on whether an item should be reused, repaired, refurbished, recycled, or stripped for parts—and where to find trustworthy local vendors.',
        },
        {
          id: 'proposed-solution',
          title: 'Proposed Solution',
          content:
            'Sahaya brings product evaluation and sustainability recommendations into one community-oriented platform concept, pairing actionable recovery guidance with vendor discovery.',
        },
        {
          id: 'product-analysis-workflow',
          title: 'Product Analysis Workflow',
          bullets: [
            'User submits item context for sustainability evaluation',
            'Platform analyzes suitability across circular-economy options',
            'Presents tailored pathway recommendations and next steps',
          ],
        },
        {
          id: 'recommendations',
          title: 'Reuse, Repair & Recycling Recommendations',
          bullets: [
            'Reuse: Extending product life directly within the community',
            'Repair & Refurbishment: Restoring functionality instead of replacing',
            'Recycling & Parts Recovery: Reclaiming materials and usable components responsibly',
          ],
        },
        {
          id: 'vendor-discovery',
          title: 'Certified Vendor Discovery Concept',
          content:
            'Conceptual directory flow designed to help community members locate certified repair, refurbishment, and recycling partners. (Hackathon concept — live external vendor integrations are not claimed as deployed.)',
        },
        {
          id: 'challenges-learnings',
          title: 'Challenges & Learnings',
          content:
            'Structuring clear sustainability decision paths within hackathon constraints and designing an accessible experience that balances product analysis with practical community utility.',
        },
      ],
      architectureNote:
        'Conceptual hackathon flow representing confirmed product analysis, recommendation, and vendor discovery stages.',
      architectureNodes: [
        {
          id: 'intake',
          layer: 'Community UI',
          title: 'Item Submission',
          detail: 'User shares product condition and sustainability need.',
        },
        {
          id: 'analysis',
          layer: 'Analysis',
          title: 'Product Analysis',
          detail: 'Evaluates reuse, repair, refurbish, recycle, and parts options.',
        },
        {
          id: 'vendors',
          layer: 'Discovery Concept',
          title: 'Vendor Matching Concept',
          detail: 'Connects recommendations to certified vendor discovery.',
        },
      ],
    },
  },
]
