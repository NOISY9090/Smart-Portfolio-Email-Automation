import { ABOUT_INTRO, EDUCATION_INFO } from '../../data/about'
import { CONTACT_CONFIG, SOCIAL_LINKS } from '../../data/contact'
import { CERTIFICATIONS } from '../../data/experience'
import { OWNER } from '../../data/portfolio'
import { PROJECTS_LIST } from '../../data/projects'
import { SKILLS_LIST } from '../../data/skills'

export const STANDARD_COMMANDS = [
  'help',
  'about',
  'skills',
  'projects',
  'certificates',
  'education',
  'contact',
  'resume',
  'socials',
  'date',
  'clear',
]

export const SECRET_MINECRAFT_ENTITIES = [
  'steve',
  'creeper',
  'herobrine',
  'enderman',
  'enderdragon',
]

export const ALL_AUTOCOMPLETE_COMMANDS = [
  ...STANDARD_COMMANDS,
  'minecraft',
  ...SECRET_MINECRAFT_ENTITIES,
]

export const MINECRAFT_EASTER_EGG_META = {
  steve: {
    entity: 'steve',
    theme: 'cyan',
    lines: [
      'STEVE HAS JOINED THE TERMINAL!',
      'Minecraft Easter Egg // Player 001',
      'Achievement Unlocked: Block Builder!',
    ],
  },
  creeper: {
    entity: 'creeper',
    theme: 'green',
    lines: ['SSSSSS...', 'WARNING: CREEPER DETECTED!'],
    delayedLine: 'BOOM! Just kidding. Your portfolio is safe.',
  },
  herobrine: {
    entity: 'herobrine',
    theme: 'glitch',
    lines: [
      'HEROBRINE HAS JOINED THE TERMINAL.',
      'Unknown entity detected...',
      'Connection lost.',
    ],
  },
  enderman: {
    entity: 'enderman',
    theme: 'purple-particles',
    lines: [
      'ENDERMAN DETECTED.',
      "Don't look directly into its eyes.",
    ],
  },
  enderdragon: {
    entity: 'enderdragon',
    theme: 'violet-boss',
    lines: [
      'THE ENDER DRAGON HAS AWAKENED.',
      'FINAL BOSS UNLOCKED!',
    ],
  },
}

function groupSkillsByCategory() {
  const grouped = {}
  for (const item of SKILLS_LIST) {
    if (!grouped[item.categoryLabel]) {
      grouped[item.categoryLabel] = []
    }
    grouped[item.categoryLabel].push(item.name)
  }
  return Object.entries(grouped).map(
    ([category, names]) => `  ${category}: ${names.join(', ')}`
  )
}

/**
 * Deterministic, safe command resolver.
 * Uses an explicit lookup registry — never executes arbitrary shell or JS.
 */
export function resolvePortfolioCommand(rawInput) {
  const normalized = rawInput.trim().toLowerCase()

  if (!normalized) {
    return { type: 'noop', lines: [] }
  }

  if (normalized === 'clear') {
    return { type: 'clear', lines: [] }
  }

  if (normalized === 'minecraft') {
    return {
      type: 'minecraft-menu',
      lines: [
        'MINECRAFT SECRET TERMINAL',
        'Available entities:',
        'Achievement Unlocked: Secret Commands Discovered!',
      ],
      entities: SECRET_MINECRAFT_ENTITIES,
    }
  }

  if (MINECRAFT_EASTER_EGG_META[normalized]) {
    return {
      type: 'minecraft-art',
      meta: MINECRAFT_EASTER_EGG_META[normalized],
    }
  }

  switch (normalized) {
    case 'help':
      return {
        type: 'output',
        lines: [
          'Available commands:',
          '  help          - List available standard commands',
          '  about         - Introduction as cybersecurity student & AI developer',
          '  skills        - Technical arsenal across 5 domains',
          '  projects      - Portfolio builds & hackathon projects',
          '  certificates  - Completed certifications',
          '  education     - Academic degree & institution',
          '  contact       - Contact options & message form',
          '  resume        - Direct link to view or download resume PDF',
          '  socials       - Connected social profile links',
          '  date          - Current local date and time',
          '  clear         - Clear terminal output',
        ],
      }

    case 'about':
      return {
        type: 'output',
        lines: [
          `${OWNER.name} — ${OWNER.subtitle}`,
          '',
          ABOUT_INTRO.leadStatement,
          ABOUT_INTRO.paragraphs[0],
        ],
      }

    case 'skills':
      return {
        type: 'output',
        lines: [
          'Technical Skills (technologies & concepts explored):',
          ...groupSkillsByCategory(),
        ],
      }

    case 'projects':
      return {
        type: 'output',
        lines: [
          "Things I've Built:",
          ...PROJECTS_LIST.map(
            (project) =>
              `  [${project.code}] ${project.title} (${project.categoryLabel})\n      ${project.summary}`
          ),
        ],
      }

    case 'certificates':
      return {
        type: 'output',
        lines: [
          'Completed Certifications:',
          ...CERTIFICATIONS.map((cert, index) => {
            const extra = cert.certificateId
              ? ` | ID: ${cert.certificateId}`
              : cert.secondaryValue
                ? ` | ${cert.secondaryLabel}: ${cert.secondaryValue}`
                : ''
            return `  ${index + 1}. ${cert.title} — ${cert.issuer} (${cert.dateLabel}: ${cert.dateValue}${extra})`
          }),
        ],
        action: { label: 'Jump to Certifications', sectionId: 'experience' },
      }

    case 'education':
      return {
        type: 'output',
        lines: [
          `${EDUCATION_INFO.degree} — ${EDUCATION_INFO.department}`,
          `Institution : ${EDUCATION_INFO.institution}`,
          `Location    : ${EDUCATION_INFO.location}`,
          `Status      : ${EDUCATION_INFO.status}`,
        ],
      }

    case 'contact':
      return {
        type: 'output',
        lines: [
          `Status: ${OWNER.availability}`,
          CONTACT_CONFIG.formspreeEndpoint
            ? 'Direct Formspree message delivery is active in the Contact section.'
            : 'Use the Contact section form (with mailto draft fallback) or social channels to get in touch.',
        ],
        action: { label: 'Jump to Contact Section', sectionId: 'contact' },
      }

    case 'resume':
      return {
        type: 'output',
        lines: ['Resume PDF is available below:'],
        links: [
          {
            label: 'Open /resume.pdf',
            href: CONTACT_CONFIG.resumeUrl || '/resume.pdf',
            external: true,
          },
          {
            label: 'Download resume.pdf',
            href: CONTACT_CONFIG.resumeUrl || '/resume.pdf',
            download: 'resume.pdf',
          },
        ],
      }

    case 'socials': {
      const configured = SOCIAL_LINKS.filter((item) => Boolean(item.href))
      return {
        type: 'output',
        lines: ['Connected Social Profiles (click to open):'],
        links: configured.map((item) => ({
          label: item.label,
          href: item.href,
          external: item.href.startsWith('http'),
        })),
      }
    }

    case 'date':
      return {
        type: 'output',
        lines: [`Local Date & Time: ${new Date().toLocaleString()}`],
      }

    default:
      return {
        type: 'error',
        lines: [
          `Command not found: "${rawInput.trim()}".`,
          'Type "help" to view available commands.',
        ],
      }
  }
}
