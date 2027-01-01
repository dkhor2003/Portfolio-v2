export interface Chapter {
  /** Key into journey-details.tsx. */
  detail: string
  years: string
  title: string
  text: string
}

export interface Stop {
  /** Also the globe's view name, in globe/stages.ts. */
  id: 'wichita' | 'penang' | 'iowa'
  /** Nearest airport. */
  code: string
  place: string
  years: string
  text: string
  photo?: { file: string; alt: string }
  detail?: string
  chapters?: Chapter[]
}

export const journey: Stop[] = [
  {
    id: 'wichita',
    code: 'ICT',
    place: 'Wichita, Kansas',
    years: '2003 – 2005',
    text: 'print("Hello World")',
    photo: { file: 'baby.webp', alt: 'Me as a baby.' },
  },
  {
    id: 'penang',
    code: 'PEN',
    place: 'Penang, Malaysia',
    years: '2005 – 2021',
    text: 'Moved to Malaysia when I was 2, and I lived there for 16 years. In 2020, I began pursuing my education at Iowa State University, remotely.',
    photo: { file: 'penang.webp', alt: 'Penang at dusk, with the Komtar tower lit red.' },
    detail: 'penang',
  },
  {
    id: 'iowa',
    code: 'DSM',
    place: 'Ames and Urbandale, Iowa',
    years: '2021 – now',
    text: 'I flew over to finish my degrees, and stayed to build software.',
    chapters: [
      {
        detail: 'isu',
        years: '2020 – 2025',
        title: 'Iowa State University',
        text: 'BSc in Bioinformatics, then an MSc in Computer Science. My thesis made robot state representations 12.35x smaller on average, and I won a Teaching Excellence Award for mentoring 400+ students.',
      },
      {
        detail: 'source-allies',
        years: '2025',
        title: 'Source Allies',
        text: 'Software engineer apprentice. Event-driven Azure services, OIDC, and a chatbot that answers from GitHub repositories.',
      },
      {
        detail: 'musco',
        years: '2026 – now',
        title: 'Musco Lighting',
        text: 'Software developer on Umpire Assist. I moved commands for 200+ field devices from HTTP tunnels to MQTT, and built the Go service that routes 200k+ messages a day.',
      },
    ],
  },
]
