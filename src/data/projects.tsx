import type { ReactNode } from 'react'

export interface Project {
  /** Short name, for the project switcher and the skills filter. */
  name: string
  title: string
  description: ReactNode
  /** File in assets/projects. Without one, `headline` fills the screen. */
  image?: string
  headline?: { figure: string; caption: string }
  /** Names from data/skills.ts. */
  stack: string[]
  github: string
}

export const projects: Project[] = [
  {
    name: 'Thesis',
    title: 'Sampling-based Optimized Adaptive Discretization and its Applications in Robotics',
    description:
      "My master's thesis tackles the curse of dimensionality in robotics. It shrinks a robot's state representation 12.35x on average against state-of-the-art adaptive methods, at the same accuracy.",
    image: 'oad.webp',
    stack: ['Python', 'PyTorch', 'OpenCV', 'Bash'],
    github: 'https://github.com/ISUSAIL/Adaptive_Discretization',
  },
  {
    name: 'TokenSight',
    title: 'TokenSight',
    description:
      'A local-first CLI that turns Claude Code session logs into cost and token metrics, with a Grafana dashboard, budget alerts and desktop notifications. No data leaves your machine.',
    headline: { figure: '1.83x', caption: 'token overcount, traced to duplicate log records and fixed' },
    stack: ['Go', 'SQLite', 'Prometheus', 'Grafana', 'Docker'],
    github: 'https://github.com/dkhor2003/tokensight',
  },
  {
    name: 'Linux panel',
    title: 'Linux Command Center',
    description:
      'A web control panel for my own Ubuntu machine: live CPU, memory, network and disk usage, processes, and buttons to restart services. It only answers requests from that machine, and sudo separately limits which services it can touch.',
    image: 'linux_command_center.webp',
    stack: ['TypeScript', 'Vue', 'Node.js', 'Linux'],
    github: 'https://github.com/dkhor2003/linux-command-center',
  },
  {
    name: '3D Modeler',
    title: '3D Modeler',
    description: 'A lightweight interface for modeling objects and landscapes, with OBJ export for Blender and SolidWorks.',
    image: '3d_modeler.webp',
    stack: ['C++', 'Vulkan'],
    github: 'https://github.com/dkhor2003/3D_Modeler',
  },
  {
    name: 'This site',
    title: 'Portfolio, version 2',
    description: (
      <>
        One globe carries the whole page: real day and night, flights between the places I have lived, and the
        projector lighting this screen.{' '}
        <a href="https://dylan-khor-portfolio.vercel.app/" target="_blank" rel="noopener noreferrer" className="link">
          Version 1
        </a>{' '}
        is still up.
      </>
    ),
    image: 'portfolio_v2.webp',
    stack: ['TypeScript', 'React', 'Three.js', 'Tailwind CSS'],
    github: 'https://github.com/dkhor2003/Portfolio-v2',
  },
]
