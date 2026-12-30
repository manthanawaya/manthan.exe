export const skillCategories = [
  {
    id: 'languages',
    name: 'Programming Languages',
    items: [
      {
        id: 'python',
        name: 'Python',
        note: 'Used across analytics, ASCIIVerse, Grade Guard, and console tools.',
        projects: ['ASCIIVERSE', 'VIT Grade Guard', 'Enhanced Inventory Manager'],
      },
      {
        id: 'cpp',
        name: 'C++',
        note: 'Explored through coursework and systems-oriented problem solving.',
        projects: [],
      },
      {
        id: 'java',
        name: 'Java',
        note: 'Primary language for StreamPulse — catalog, similarity, persistence.',
        projects: ['STREAMPULSE'],
      },
      {
        id: 'javascript',
        name: 'JavaScript',
        note: 'The language behind PetiPack, VisionGesture, FLUX, and this archive.',
        projects: ['PETIPACK', 'VISIONGESTURE AI', 'FLUX'],
      },
    ],
  },
  {
    id: 'web',
    name: 'Web Development',
    items: [
      {
        id: 'html',
        name: 'HTML',
        note: 'Structure for browser experiments and game surfaces.',
        projects: ['FLUX', 'VISIONGESTURE AI'],
      },
      {
        id: 'css',
        name: 'CSS',
        note: 'Layout and atmosphere for web tools and interfaces.',
        projects: ['PETIPACK', 'VISIONGESTURE AI'],
      },
      {
        id: 'react',
        name: 'React',
        note: 'Used in PetiPack and this archive interface.',
        projects: ['PETIPACK'],
      },
      {
        id: 'nextjs',
        name: 'Next.js',
        note: 'App layer for Teacher Copilot (Team LOOPERS).',
        projects: ['TEACHER COPILOT'],
      },
      {
        id: 'vite',
        name: 'Vite',
        note: 'Build tool for PetiPack, VisionGesture, and this site.',
        projects: ['PETIPACK', 'VISIONGESTURE AI'],
      },
    ],
  },
  {
    id: 'tools',
    name: 'Tools and Libraries',
    items: [
      {
        id: 'git',
        name: 'Git',
        note: 'Version control across personal and team repositories.',
        projects: [],
      },
      {
        id: 'github',
        name: 'GitHub',
        note: 'Where the public experiments live.',
        projects: [],
      },
      {
        id: 'sqlite',
        name: 'SQLite',
        note: 'Local persistence in StreamPulse.',
        projects: ['STREAMPULSE'],
      },
      {
        id: 'jdbc',
        name: 'JDBC',
        note: 'Database access layer in StreamPulse.',
        projects: ['STREAMPULSE'],
      },
      {
        id: 'numpy',
        name: 'NumPy',
        note: 'Array work in ASCIIVerse frame processing.',
        projects: ['ASCIIVERSE'],
      },
      {
        id: 'pandas',
        name: 'Pandas',
        note: 'Explored for data-shaped experiments and grade analytics.',
        projects: ['VIT Grade Guard'],
      },
      {
        id: 'mediapipe',
        name: 'MediaPipe',
        note: 'Hand tracking backbone of VisionGesture AI.',
        projects: ['VISIONGESTURE AI'],
      },
      {
        id: 'flask',
        name: 'Flask',
        note: 'Explored for lightweight Python web surfaces.',
        projects: [],
      },
      {
        id: 'firebase',
        name: 'Firebase',
        note: 'Cloud Firestore in Teacher Copilot.',
        projects: ['TEACHER COPILOT'],
      },
      {
        id: 'vercel-ai',
        name: 'Vercel AI SDK',
        note: 'Model integration layer in Teacher Copilot.',
        projects: ['TEACHER COPILOT'],
      },
    ],
  },
]

export const allSkills = skillCategories.flatMap((c) =>
  c.items.map((item) => ({ ...item, category: c.name, categoryId: c.id })),
)
