export type ProjectCategory = 'all' | 'systems' | 'devtools' | 'cli' | 'languages';

export interface Project {
  id: string;
  name: string;
  org?: string;
  tagline: string;
  description: string;
  language: string;
  languageColor: string;
  stars?: number;
  category: Exclude<ProjectCategory, 'all'>[];
  repoUrl: string;
  secondaryRepoUrl?: string;
  secondaryRepoLabel?: string;
  articleUrl?: string;
  liveUrl?: string;
  liveLabel?: string;
  tags: string[];
  featured?: boolean;
}

export interface CompactProject {
  name: string;
  language: string;
  languageColor: string;
  description: string;
  url: string;
  liveUrl?: string;
}

export type ArticleCategory = 'all' | 'c-cpp' | 'algorithms' | 'tools' | 'story';

export interface Article {
  id: number;
  title: string;
  summary: string;
  url: string;
  coverImage?: string;
  date: string;
  readTime: string;
  reactions: number;
  tags: string[];
  category: Exclude<ArticleCategory, 'all'>;
}

export const PROFILE = {
  handle: 'csm',
  tagline: 'Systems Programmer · Open-Source Developer',
  heroIntro:
    'Software developer focused on systems programming, developer tools, and language internals. Building with C, C++, Go, and Rust, driven by clean fundamentals and open-source development.',
  bio:
    'I am a software developer drawn to the layer right beneath the surface: build systems, command-line tools, compilers, and low-level runtime behavior. Working mostly on Linux with C, C++, Go, and Rust, I like stripping ideas down to first principles, shipping open-source utilities, and turning what I learn into practical notes.',
  availability: 'Open to remote engineering and open-source opportunities',
  email: 'csubrahmanyam2@gmail.com',
  links: {
    github: 'https://github.com/csm-18',
    githubOrg: 'https://github.com/csm-clone-wars',
    linkedin: 'https://www.linkedin.com/in/c-subrahmanyam-csm-49a014349/',
    devto: 'https://dev.to/csm18',
  },
  blog: {
    name: "csm's blog",
    domain: 'csm-18.github.io/csm-blog',
    url: 'https://csm-18.github.io/csm-blog/',
    repoUrl: 'https://github.com/csm-18/csm-blog',
    stack: 'Astro',
    tagline: 'Notes, experiments, and controlled chaos.',
    description:
      'A personal corner on the web built with Astro for longer write-ups, programming experiments, rough notes, and topics that do not fit into a strict tutorial box.',
    topics: ['Systems notes', 'Tooling logs', 'Experiments', 'Learning journals'],
  },
  certificates: [
    {
      title: 'META Introduction to Front-End Development',
      issuer: 'Coursera / Meta',
      url: 'https://www.coursera.org/account/accomplishments/verify/YAWGNE8LDY6V',
    },
  ],
} as const;

export interface QuoteCard {
  id: string;
  title: string;
  text: string;
  image: string;
  alt: string;
}

export const QUOTES: QuoteCard[] = [
  {
    id: 'uncertainty',
    title: 'Uncertainty & Freedom',
    text: 'The uncertainty of what we will become gives us the freedom to pursue things with passion that we never dared to try before.',
    image: './quotes/uncertainty.png',
    alt: 'Quote card: The uncertainty of what we will become gives us the freedom to pursue things with passion that we never dared to try before.',
  },
  {
    id: 'coding-determination',
    title: 'Build That One Thing',
    text: 'I may not be the best programmer in the world, but I will use whatever I have to build that one damn thing!',
    image: './quotes/coding-determination.png',
    alt: 'Quote card: I may not be the best programmer in the world, but I will use whatever I have to build that one damn thing!',
  },
  {
    id: 'try-a-hundred',
    title: 'Try a Hundred, Reach Ten',
    text: 'Try a hundred attempts. You only need ten to make it worthwhile.',
    image: './quotes/try-a-hundred.png',
    alt: 'Quote card: Try a hundred attempts. You only need ten to make it worthwhile.',
  },
];

export const SKILLS = [
  {
    group: 'Languages',
    code: 'lang',
    items: ['Go', 'C', 'Rust', 'C++', 'JavaScript', 'TypeScript'],
  },
  {
    group: 'Platforms',
    code: 'os',
    items: ['Linux (Primary)', 'Windows'],
  },
  {
    group: 'Developer Tools',
    code: 'tools',
    items: ['Git', 'GitHub', 'GCC', 'Make', 'VS Code', 'Vim'],
  },
] as const;

export const FLAGSHIP_PROJECTS: Project[] = [
  {
    id: 'mc',
    name: 'mc',
    org: 'csm-clone-wars',
    tagline: 'Pre-preprocessor for C header generation',
    description:
      'Meta-C parses C source files and automatically generates .h header files using lightweight comment macros, cutting boilerplate while keeping standard C toolchains intact.',
    language: 'Go',
    languageColor: '#00ADD8',
    stars: 6,
    category: ['systems', 'devtools'],
    repoUrl: 'https://github.com/csm-clone-wars/mc',
    articleUrl:
      'https://dev.to/csm18/mc-a-pre-preprocessor-for-c-for-header-files-generation-2fch',
    tags: ['C', 'Go', 'Codegen', 'CLI'],
    featured: true,
  },
  {
    id: 'cpm',
    name: 'cpm',
    org: 'csm-clone-wars',
    tagline: 'Cargo-like build tool for C projects',
    description:
      'C Projects Manager brings a clean Cargo-inspired workflow to C development, organizing builds, compiler flags, and project configuration without wrestling messy Makefiles.',
    language: 'Rust',
    languageColor: '#F97316',
    stars: 3,
    category: ['systems', 'devtools'],
    repoUrl: 'https://github.com/csm-clone-wars/cpm',
    articleUrl: 'https://dev.to/csm18/cpm-a-cargo-like-build-tool-for-c-7ml',
    tags: ['Rust', 'C', 'Build Tool'],
    featured: true,
  },
  {
    id: 'cps',
    name: 'cps',
    org: 'csm-clone-wars',
    tagline: 'C Project Scaffold for VS Code',
    description:
      'A Visual Studio Code extension published on the Marketplace that scaffolds clean C project layouts and generates matching source and header file templates in seconds.',
    language: 'JavaScript',
    languageColor: '#FACC15',
    category: ['devtools'],
    repoUrl: 'https://github.com/csm-clone-wars/cps',
    liveUrl:
      'https://marketplace.visualstudio.com/items?itemName=csm-clone-wars.cps-for-c',
    liveLabel: 'Marketplace',
    articleUrl: 'https://dev.to/csm18/cps-c-project-scaffold-1in',
    tags: ['VS Code', 'C', 'Extension'],
    featured: true,
  },
  {
    id: 'a-lang',
    name: 'a-lang',
    org: 'csm-18',
    tagline: 'Toy programming language built from scratch',
    description:
      'An exploratory programming language implemented in Python to study lexing, parsing, language grammar, and interpreter execution internals.',
    language: 'Python',
    languageColor: '#38BDF8',
    stars: 2,
    category: ['languages'],
    repoUrl: 'https://github.com/csm-18/a-lang',
    tags: ['Python', 'Interpreter', 'PL Design'],
  },
  {
    id: 'sz',
    name: 'sz',
    org: 'csm-clone-wars',
    tagline: 'Linux CLI utility for viewing file sizes',
    description:
      'Inspect file sizes cleanly from the terminal. Implemented in Rust and reimplemented in C under csm-clone-wars to compare ergonomics and low-level APIs.',
    language: 'Rust / C',
    languageColor: '#F97316',
    stars: 1,
    category: ['cli', 'systems'],
    repoUrl: 'https://github.com/csm-clone-wars/sz',
    secondaryRepoUrl: 'https://github.com/csm-clone-wars/sz-in-c',
    secondaryRepoLabel: 'C port',
    articleUrl: 'https://dev.to/csm18/sz-view-file-size-1me6',
    tags: ['Linux', 'Rust', 'C', 'CLI'],
  },
  {
    id: 'levenshtein',
    name: 'levenshtein-distance-in-go',
    org: 'csm-18',
    tagline: 'Spelling suggestion algorithm tutorial',
    description:
      'A Go implementation of Levenshtein edit distance powering a spelling suggestion engine, paired with a step-by-step DEV tutorial.',
    language: 'Go',
    languageColor: '#00ADD8',
    stars: 1,
    category: ['languages'],
    repoUrl: 'https://github.com/csm-18/levenshtein-distance-in-go',
    articleUrl:
      'https://dev.to/_yourbrainbuffer_/spelling-suggestion-levenshtein-distance-33cb',
    tags: ['Go', 'Algorithms', 'Tutorial'],
  },
];

export const MORE_PROJECTS: CompactProject[] = [
  {
    name: 'pwd / pwd-in-c',
    language: 'Rust · C',
    languageColor: '#F97316',
    description: 'Reimplementations of Linux pwd (Print Working Directory) in both Rust and C.',
    url: 'https://github.com/csm-clone-wars/pwd',
    liveUrl: 'https://github.com/csm-clone-wars/pwd-in-c',
  },
  {
    name: 'whoami',
    language: 'Rust',
    languageColor: '#F97316',
    description: 'Clean-slate Rust reimplementation of the Linux whoami command.',
    url: 'https://github.com/csm-clone-wars/whoami',
  },
  {
    name: 'gnu-make-guide',
    language: 'HTML',
    languageColor: '#38BDF8',
    description: 'Beginner-friendly web guide for learning GNU Make fundamentals.',
    url: 'https://github.com/csm-18/gnu-make-guide',
    liveUrl: 'https://csm-18.github.io/gnu-make-guide/',
  },
  {
    name: 'dsc',
    language: 'Go',
    languageColor: '#00ADD8',
    description: 'Desktop Shortcut Creator CLI utility built for Linux Mint.',
    url: 'https://github.com/csm-18/dsc',
  },
  {
    name: 'echo',
    language: 'Rust',
    languageColor: '#F97316',
    description: 'Early toy programming language experiment written in Rust.',
    url: 'https://github.com/csm-18/echo',
  },
];

// Technical, note-style, and personal articles only (no project showcase posts)
export const ARTICLES: Article[] = [
  {
    id: 5338148,
    title: 'c-bytes: Fail Fast On Allocation Failure',
    summary:
      'Why handling malloc() allocation failures cleanly and failing fast matters when writing reliable C code.',
    url: 'https://dev.to/necoz/c-bytes-fail-fast-on-allocation-failure-250n',
    coverImage:
      'https://media2.dev.to/dynamic/image/width=1000,height=420,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.us-east-2.amazonaws.com%2Fuploads%2Farticles%2Fww1s0e8vcopib3gexbbf.png',
    date: 'Dec 22, 2026',
    readTime: '2 min',
    reactions: 56,
    tags: ['c', 'tutorial', 'memory'],
    category: 'c-cpp',
  },
  {
    id: 5237884,
    title: 'Spelling Suggestion | Levenshtein Distance',
    summary:
      'Breaking down how keyboard spelling suggestions work using Levenshtein edit distance with Go code examples.',
    url: 'https://dev.to/_yourbrainbuffer_/spelling-suggestion-levenshtein-distance-33cb',
    coverImage:
      'https://media2.dev.to/dynamic/image/width=1000,height=420,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.us-east-2.amazonaws.com%2Fuploads%2Farticles%2Frajx5pawxu4pnfxj3aeg.png',
    date: 'Dec 12, 2026',
    readTime: '4 min',
    reactions: 41,
    tags: ['algorithms', 'go', 'tutorial'],
    category: 'algorithms',
  },
  {
    id: 5219083,
    title: 'Story behind the name csm',
    summary:
      'The short personal story behind the handle I use across open-source projects, articles, and GitHub.',
    url: 'https://dev.to/thethirdcup/story-behind-the-name-csm-3nc4',
    coverImage:
      'https://media2.dev.to/dynamic/image/width=1000,height=420,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.us-east-2.amazonaws.com%2Fuploads%2Farticles%2F16k2uzuu14jusx4ikoep.jpg',
    date: 'Dec 9, 2026',
    readTime: '1 min',
    reactions: 82,
    tags: ['story', 'discuss'],
    category: 'story',
  },
  {
    id: 4627375,
    title: 'GCC Flags Notes',
    summary:
      'A concise reference of GNU C Compiler flags I keep handy while compiling and debugging C programs.',
    url: 'https://dev.to/csm18/gcc-flags-notes-5h51',
    coverImage:
      'https://media2.dev.to/dynamic/image/width=1000,height=420,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.us-east-2.amazonaws.com%2Fuploads%2Farticles%2Fm81fk0e3h7zvbsrltnar.png',
    date: 'Sep 11, 2026',
    readTime: '2 min',
    reactions: 15,
    tags: ['c', 'gcc', 'notes'],
    category: 'tools',
  },
  {
    id: 4746006,
    title: 'Vim Basics',
    summary:
      'The essential motions and commands needed to get comfortable in Vim (and exit it gracefully).',
    url: 'https://dev.to/csm18/vim-basics-4l30',
    coverImage:
      'https://media2.dev.to/dynamic/image/width=1000,height=420,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.us-east-2.amazonaws.com%2Fuploads%2Farticles%2Fet8k0x5o6yglot5loum0.png',
    date: 'Sep 26, 2026',
    readTime: '2 min',
    reactions: 13,
    tags: ['vim', 'devtools'],
    category: 'tools',
  },
  {
    id: 5106419,
    title: 'String Type In C',
    summary:
      'Rethinking the classic "C has no string type" statement and building a practical perspective on C strings.',
    url: 'https://dev.to/necoz/string-type-in-c-3aep',
    date: 'Nov 24, 2026',
    readTime: '2 min',
    reactions: 56,
    tags: ['c', 'beginners'],
    category: 'c-cpp',
  },
  {
    id: 5167776,
    title: 'How to Crash tsc',
    summary:
      'A playful dive into TypeScript compiler internals and edge cases that push tsc to its limits.',
    url: 'https://dev.to/necoz/how-to-crash-tsc-28j0',
    date: 'Dec 2, 2026',
    readTime: '2 min',
    reactions: 48,
    tags: ['typescript', 'compiler', 'tsc'],
    category: 'algorithms',
  },
  {
    id: 4848126,
    title: 'Trailing Return Types in C++',
    summary:
      'A quick look at modern C++11+ trailing return type syntax and why it reads cleanly in generic code.',
    url: 'https://dev.to/csm18/trailing-return-types-in-cpp-epd',
    date: 'Oct 14, 2026',
    readTime: '1 min',
    reactions: 25,
    tags: ['cpp'],
    category: 'c-cpp',
  },
  {
    id: 5039500,
    title: 'while loop and for loop are not the same in C/C++',
    summary:
      'A subtle lesson learned while writing parser logic in C++: why swapping loop constructs can change behavior.',
    url: 'https://dev.to/csm18/while-loop-and-for-loop-are-not-the-same-in-cc-2l0g',
    date: 'Nov 15, 2026',
    readTime: '2 min',
    reactions: 19,
    tags: ['c', 'cpp', 'tutorial'],
    category: 'c-cpp',
  },
];
