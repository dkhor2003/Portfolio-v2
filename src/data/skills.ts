export type SkillCategory = 'Language' | 'Library / Framework' | 'Cloud' | 'Developer tool' | 'Database'

export interface Skill {
  slug: string
  name: string
  category: SkillCategory
  /** 0–100. Placeholder values — tune these to taste. */
  level: number
  logo: string
  /** Drawn in black, so it needs inverting to show on the dark background. */
  invert: boolean
}

/** Logo files with no colour of their own, painted black. */
const inverted = new Set(['three'])

/** Chip and progress-bar tint, one per category. */
export const categoryColor: Record<SkillCategory, string> = {
  Language: '#4dd9d0',
  'Library / Framework': '#a78bfa',
  Cloud: '#d99a4d',
  'Developer tool': '#fb7185',
  Database: '#fde047'
}

const files = import.meta.glob('../assets/logos/*.{svg,png}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>

/** File basename (no extension) → its bundled URL. */
const logos: Record<string, string> = {}
for (const [path, url] of Object.entries(files)) {
  logos[path.split('/').pop()!.replace(/\.(svg|png)$/i, '')] = url
}

/**
 * Display order, and the metadata the hover card reads. Interleaved by
 * category on purpose: the carousel splits this list by alternating index, so
 * neighbours here end up in opposite rows.
 */
const defined: Array<[slug: string, name: string, category: SkillCategory, level: number]> = [
  ['python', 'Python', 'Language', 90],
  ['react', 'React', 'Library / Framework', 85],
  ['aws', 'AWS', 'Cloud', 85],
  ['docker', 'Docker', 'Developer tool', 90],
  ['typescript', 'TypeScript', 'Language', 70],
  ['pytorch', 'PyTorch', 'Library / Framework', 70],
  ['azure', 'Azure', 'Cloud', 80],
  ['git', 'Git', 'Developer tool', 90],
  ['javascript', 'JavaScript', 'Language', 90],
  ['three', 'Three.js', 'Library / Framework', 70],
  ['terraform', 'Terraform', 'Developer tool', 65],
  ['java', 'Java', 'Language', 80],
  ['tailwind-css', 'Tailwind CSS', 'Library / Framework', 80],
  ['vite', 'Vite', 'Developer tool', 80],
  ['c++', 'C++', 'Language', 80],
  ['opencv', 'OpenCV', 'Library / Framework', 85],
  ['bash', 'Bash', 'Language', 85],
  ['vulkan', 'Vulkan', 'Library / Framework', 50],
  ['sql', 'SQL', 'Language', 90],
  ['html', 'HTML', 'Language', 90],
  ['css', 'CSS', 'Language', 90],
  ['postgresql', 'PostgreSQL', 'Database', 85],
  ['redis', 'Redis', 'Database', 90],
  ['go', 'Go', 'Language', 80],
  ['kubernetes', 'Kubernetes', 'Developer tool', 50],
  ['grafana', 'Grafana', 'Cloud', 50],
  ['prometheus', 'Prometheus', 'Cloud', 60],
  ['sqlite', 'SQLite', 'Database', 60],
]

const listed = new Set(defined.map(([slug]) => slug))

export const skills: Skill[] = [
  ...defined
    .filter(([slug]) => logos[slug])
    .map(([slug, name, category, level]) => ({
      slug,
      name,
      category,
      level,
      logo: logos[slug],
      invert: inverted.has(slug),
    })),
  // Anything dropped into assets/logos without an entry above still shows up,
  // with a name derived from the file name.
  ...Object.keys(logos)
    .filter((slug) => !listed.has(slug))
    .sort()
    .map((slug) => ({
      slug,
      name: slug.replace(/[-_]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
      category: 'Developer tool' as SkillCategory,
      level: 60,
      logo: logos[slug],
      invert: inverted.has(slug),
    })),
]

/** Lookup by slug, so other sections can reuse a skill's logo and label. */
export const skillBySlug: Record<string, Skill> = Object.fromEntries(skills.map((s) => [s.slug, s]))
