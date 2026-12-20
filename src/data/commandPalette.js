import { CONTACT_CONFIG, SOCIAL_LINKS } from './contact'
import { PROJECTS_LIST } from './projects'

const NAVIGATION_ITEMS = [
  { id: 'nav-home', group: 'Navigation', label: 'Home', keywords: 'top hero start', kind: 'section', target: 'home', icon: 'home' },
  { id: 'nav-about', group: 'Navigation', label: 'About', keywords: 'bio journey education', kind: 'section', target: 'about', icon: 'user' },
  { id: 'nav-skills', group: 'Navigation', label: 'Skills', keywords: 'tech stack arsenal python react cybersecurity ai', kind: 'section', target: 'skills', icon: 'cpu' },
  { id: 'nav-projects', group: 'Navigation', label: 'Projects', keywords: 'work builds portfolio', kind: 'section', target: 'projects', icon: 'folder' },
  { id: 'nav-experience', group: 'Navigation', label: 'Experience', keywords: 'activities timeline clubs hackathons', kind: 'section', target: 'experience', icon: 'compass' },
  { id: 'nav-certifications', group: 'Navigation', label: 'Certifications', keywords: 'certificates pdf google cisco', kind: 'section', target: 'certifications', icon: 'award' },
  { id: 'nav-contact', group: 'Navigation', label: 'Contact', keywords: 'message email form reach out', kind: 'section', target: 'contact', icon: 'mail' },
]

const PROJECT_ITEMS = PROJECTS_LIST.map((project) => ({
  id: `project-${project.id}`,
  group: 'Projects',
  label: project.title,
  subtitle: project.categoryLabel,
  keywords: `${project.categoryLabel} ${project.technologies.join(' ')} case study`,
  kind: 'route',
  target: `/projects/${project.id}`,
  icon: 'sparkles',
}))

const QUICK_ACTION_ITEMS = [
  ...(CONTACT_CONFIG.resumeUrl
    ? [
        {
          id: 'action-view-resume',
          group: 'Quick Actions',
          label: 'View Resume',
          subtitle: 'Open PDF in new tab',
          keywords: 'cv pdf resume view',
          kind: 'external',
          target: CONTACT_CONFIG.resumeUrl,
          icon: 'file',
        },
        {
          id: 'action-download-resume',
          group: 'Quick Actions',
          label: 'Download Resume',
          subtitle: 'Save resume.pdf',
          keywords: 'cv pdf download',
          kind: 'download',
          target: CONTACT_CONFIG.resumeUrl,
          downloadName: 'resume.pdf',
          icon: 'download',
        },
      ]
    : []),
  {
    id: 'action-open-soc-dashboard',
    group: 'Quick Actions',
    label: 'Open Cybersecurity Dashboard',
    subtitle: 'Simulated SOC monitoring center',
    keywords: 'soc dashboard telemetry threat map security monitor',
    kind: 'route',
    target: '/cybersecurity-dashboard',
    icon: 'shield',
  },
  {
    id: 'action-open-terminal',
    group: 'Quick Actions',
    label: 'Open Cybersecurity Terminal',
    subtitle: 'Launch NAVANEETH_TERMINAL.exe',
    keywords: 'cli shell console terminal',
    kind: 'terminal',
    icon: 'terminal',
  },
  {
    id: 'action-view-certificates',
    group: 'Quick Actions',
    label: 'View Certificates',
    subtitle: 'Jump to certificate gallery',
    keywords: 'credentials google cisco pdf',
    kind: 'section',
    target: 'certifications',
    icon: 'award',
  },
  {
    id: 'action-back-to-top',
    group: 'Quick Actions',
    label: 'Back to Top',
    subtitle: 'Scroll to top of page',
    keywords: 'scroll top home up',
    kind: 'section',
    target: 'home',
    icon: 'arrow-up',
  },
]

const SOCIAL_ITEMS = SOCIAL_LINKS.filter((item) => Boolean(item.href)).map(
  (social) => ({
    id: `social-${social.id}`,
    group: 'Social Links',
    label: social.label,
    subtitle: social.id === 'gmail' ? 'Open email app' : 'Open profile',
    keywords: `social connect ${social.label.toLowerCase()}`,
    kind: social.href.startsWith('http') ? 'external' : 'mailto',
    target: social.href,
    icon: `social-${social.id}`,
  })
)

export const COMMAND_PALETTE_ITEMS = [
  ...NAVIGATION_ITEMS,
  ...PROJECT_ITEMS,
  ...QUICK_ACTION_ITEMS,
  ...SOCIAL_ITEMS,
]

export const COMMAND_PALETTE_GROUPS = [
  'Navigation',
  'Projects',
  'Quick Actions',
  'Social Links',
]
