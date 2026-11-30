export const projects = [
  {
    id: 'memory-match', name: 'Memory Match', type: 'Team game', mark: 'MM', color: 'rose',
    technologies: ['JavaScript', 'CSS'],
    summary: 'A timed memory game with combo scoring and a two-player duel.',
    role: 'Integrated the game and presentation, recorded the gameplay, and assembled the team video.',
    lesson: 'The restart button has to reset both the deck and any pending reveal. Testing that edge case kept a previous round from affecting the next one.',
    demo: 'https://sudip09-sys.github.io/WebProgramming/teamproject/',
    source: 'https://github.com/sudip09-sys/WebProgramming/tree/main/teamproject',
  },
  {
    id: 'campus-check-in', name: 'Campus Check-in', type: 'Form lab', mark: 'ID', color: 'violet',
    technologies: ['React', 'CSS'],
    summary: 'A practice campus pass that connects registration, a skills checklist, and a student profile.',
    role: 'Built the registration steps, shared React state, and the profile preview.',
    lesson: 'The guided demo deliberately starts with invalid values so a reviewer can see the validation rules in action.',
    demo: 'https://sudip09-sys.github.io/WebProgramming/week13/',
    source: 'https://github.com/sudip09-sys/WebProgramming/tree/main/week13',
  },
  {
    id: 'book-search', name: 'Book Search', type: 'API project', mark: 'BK', color: 'amber',
    technologies: ['JavaScript', 'API'],
    summary: 'Search the Open Library catalog for books, cover art, and publication details.',
    role: 'Built the search interface and the loading, empty, and error states.',
    lesson: 'Search results can be incomplete. The interface has to work even when a book has no cover or publication date.',
    demo: 'https://sudip09-sys.github.io/webpro-book-search/',
    source: 'https://github.com/sudip09-sys/webpro-book-search',
  },
  {
    id: 'jokelab', name: 'JokeLab', type: 'API project', mark: 'JK', color: 'rose',
    technologies: ['JavaScript', 'API'],
    summary: 'Discover new jokes and keep a collection of favorites.',
    role: 'Built the fetch controls, retry feedback, and saved collection.',
    lesson: 'A failed fetch should leave the rest of the app usable and give the visitor a clear way to try again.',
    demo: 'https://sudip09-sys.github.io/WebProgramming/week6/jokelab/',
    source: 'https://github.com/sudip09-sys/WebProgramming/tree/main/week6/jokelab',
  },
  {
    id: 'kernelscope-x', name: 'KernelScope-X', type: 'Systems project', mark: 'KX', color: 'violet',
    technologies: ['C++', 'Qt'],
    summary: 'A desktop task manager project for my Operating Systems course.',
    role: 'Built a desktop interface around process inspection.',
    lesson: 'The interface has to stay readable as process information changes. The project made me think about how to present system activity clearly.',
    source: 'https://github.com/sudip09-sys/KernelScope-X',
  },
];

export const technologies = [...new Set(projects.flatMap(project => project.technologies))].sort();

