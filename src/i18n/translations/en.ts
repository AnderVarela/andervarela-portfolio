import type { ProjectText, ProjectTextKey } from '@/content/projects';

import type { Translation } from './es';

const projectTexts: Record<ProjectTextKey, ProjectText> = {
  requify: {
    name: 'RequiFy',
    shortName: 'RequiFy',
    type: 'Chrome extension and SPA',
    summary: "HTTP request mocking so the frontend doesn't depend on the backend.",
    problem: "The frontend gets blocked every time a backend endpoint isn't ready or fails.",
    contribution:
      'I built a Chrome extension (Manifest V3) that intercepts the HTTP requests of any website and returns simulated responses, and a control panel SPA to manage the rules in collections: URL method and pattern, status code, delay, headers and body, with import and export. It needs no backend: everything is stored in the browser.',
    outcome: "I defended it as my master's thesis with highest honours (10/10).",
    awardBadge: "Master's thesis, highest honours (10/10)",
    mediaDescriptions: [
      'Control panel, with the rule collections and the response editor',
      'An active rule changes the items and prices in a basket',
      'Form to create a rule',
    ],
  },
  hackspain: {
    name: 'STACKSPECT',
    shortName: 'STACKSPECT',
    type: 'Hackathon · 36 h',
    summary: 'Robotic palletising measured episode by episode.',
    problem:
      'Getting a robot arm to stack packages on a pallet without it collapsing, and proving with data how much the solution improves.',
    contribution:
      'As a team we built a simulated cell where a UR10e arm palletises boxes while watching the centre of gravity, and an observability platform that measures every episode: stability, cycle time, utilisation and events, live and comparing runs between commits. I worked on the web platform.',
    outcome: "1st prize in the THEKER Robotics challenge at HackSpain '26.",
    awardBadge: "1st prize at HackSpain '26, THEKER Robotics challenge",
    mediaDescriptions: [
      'Episode panel: pallet view, indicators and event log',
      'The arm moves boxes from a container to a pallet',
      'Simulation control panel',
      'The team, Dream Team V2, with the prize',
      'The simulator during the hackathon',
    ],
  },
  hackudc: {
    name: 'Chatbot for Denodo',
    shortName: 'Chatbot for Denodo',
    type: 'Hackathon · 36 h',
    summary: 'Chat to query databases in natural language.',
    problem:
      "Querying an organisation's data by asking in natural language, without writing queries.",
    contribution:
      "As a team we built a web chat that sends the questions to Denodo's AI SDK and shows the answer with formatting and tables, with conversation history, plus scripts that use Gemini to describe the source data and generate its views in Denodo. I took care of the frontend.",
    outcome: "1st prize in the Denodo challenge at HackUDC '25.",
    awardBadge: "1st prize at HackUDC '25, Denodo challenge",
    mediaDescriptions: [
      'The chat answers with the list of tables and their relationships',
      'A new chat',
      'The team with the Denodo prize',
    ],
  },
  rubiconWeb: {
    name: 'Panadería Rubicón website',
    shortName: 'Company website',
    type: 'Public website',
    summary: "The bakery's website: catalogue, reviews and opening hours.",
    problem:
      'The bakery had no place of its own to show its products, opening hours and directions.',
    contribution:
      "I built the bakery's website: a product catalogue by category with details and ingredients, Google reviews, opening hours that show whether it is open right now, one-off notices and directions.",
    outcome:
      'It is live at panaderiarubicon.es and the bakery keeps its content up to date from its own panel.',
    mediaDescriptions: [
      'Home page',
      'Product details, with price and ingredients',
      'Reviews section',
    ],
  },
  rubiconInvoices: {
    name: 'Invoice management',
    shortName: 'Invoice management',
    type: 'Desktop application, private',
    summary: 'Reads, renames and files incoming invoices.',
    problem:
      'Sorting incoming invoices by hand: opening each one, renaming it and saving it in the folder of its supplier and quarter.',
    contribution:
      "I built a desktop application for macOS and Windows: you drag in PDFs or photos and the app uses OCR to read the supplier, number, month and year, renames each invoice and files it in its folder. If something is missing, it asks; whatever it can't process goes to manual review, and it never overwrites anything. Everything runs locally.",
    outcome:
      'No more sorting by hand: you drag in the invoices and they end up renamed and filed, without any document leaving the computer.',
    mediaDescriptions: [
      'The app asks for the data it could not read, with the document beside it',
      'Area to drag invoices into, and the list to be processed',
      'Batch finished: three filed and one sent to manual review',
    ],
  },
  rubiconCatalogue: {
    name: 'Catalogue management',
    shortName: 'Catalogue management',
    type: 'SPA, private',
    summary: 'Panel to manage everything the website shows.',
    problem:
      "Changing a price, the opening hours or a notice on the website can't depend on asking a developer.",
    contribution:
      'I built the panel the bakery uses to manage its website without touching code: products and categories (creation, editing, order and visibility), home page, notice bar with an end date, opening hours, team, reviews and contact.',
    outcome:
      'The bakery changes prices, opening hours and notices on its own, and changes go live instantly.',
    mediaDescriptions: [
      'Product list, with search and a visibility switch',
      'Category order and visibility',
      'Notice bar, with preview and end date',
    ],
  },
};

export const englishTranslation: Translation = {
  document: {
    title: 'Ander Varela — Frontend Developer',
    description:
      "Ander Varela, Frontend Developer in A Coruña. I build interfaces that don't break as the project grows.",
  },
  sections: {
    home: 'Home',
    awards: 'Awards',
    projects: 'Projects',
    experience: 'Experience',
    education: 'Education',
    about: 'About me',
    contact: 'Contact',
  },
  hero: {
    role: 'Frontend Developer',
    lead: 'I work at Kelea with React and TypeScript. In A Coruña, hybrid or remote.',
    seeProjects: 'See projects',
    writeToMe: 'Write to me',
    tagline: "I build interfaces that don't break as the project grows.",
  },
  awards: {
    summary: 'Prizes and certification',
    firstPlaceFigure: '1st',
    hackspain: "HackSpain '26, THEKER Robotics challenge",
    hackudc: "HackUDC '25, Denodo challenge",
    thesis: "Highest honours for my master's thesis",
    cloudCertification: 'Certified Cloud Practitioner',
  },
  experience: {
    period: '2025 – today',
    position: 'Frontend Developer',
    detailedPeriod: 'May 2025 – present',
    tenure: {
      year: 'year',
      years: 'years',
      month: 'month',
      months: 'months',
      and: 'and',
    },
    milestones: {
      uiComponents: {
        title: 'Standardised components',
        description:
          'I defined the UI component foundation with React and strict TypeScript, so every new screen starts from tested pieces. Result: fewer bugs and fewer QA hours.',
      },
      globalState: {
        title: 'Steady global state',
        description:
          'I designed global state with Zustand: each view subscribes only to what it uses, with no unnecessary re-renders or out-of-sync data.',
      },
      repositoryQuality: {
        title: 'A protected repository',
        description:
          'I set the rules that keep anything broken out of the repository: commits checked with Husky and Commitlint, and end-to-end tests with Playwright.',
      },
      apiContracts: {
        title: 'A bridge between front and back',
        description:
          'I agree API contracts with the backend before building, so front and back move in parallel without blocking each other.',
      },
    },
  },
  education: {
    period: '2020 – 2026',
    mastersTitle: "Master's Degree in Computer Engineering",
    mastersInstitution: 'Universidade da Coruña',
    mastersDistinction: "Master's thesis with highest honours",
    bachelorsTitle: "Bachelor's Degree in Computer Engineering",
    bachelorsInstitution: 'Software Engineering track, Universidade da Coruña',
  },
  about: {
    claim: 'I work to keep code predictable.',
    lead: 'I am a frontend developer with a full-stack mindset. To me, predictable means well-typed components, state under control and a repository nothing broken gets into.',
    body: 'I agree contracts with the backend before building, I ship to real clients and I use AI every day to move faster without lowering the bar.',
    portraitDescription: 'Portrait of Ander Varela in a black suit',
    shippedProductsLabel: 'Products shipped',
    shippedProducts: '3 for one client: website, admin panel and desktop app',
    spokenLanguagesLabel: 'Languages',
    spokenLanguages: 'Native Spanish and Galician, technical English',
    principlesTitle: 'How I work',
    principles: {
      strictTyping: {
        title: 'Strict typing',
        description:
          'TypeScript without shortcuts: errors show up at compile time, not in production.',
      },
      accessibility: {
        title: 'Accessible from the start',
        description: 'Keyboard, visible focus and screen readers from the first component.',
      },
      performance: {
        title: 'Measured performance',
        description:
          "Optimised images, animations that don't block and state that doesn't over-render.",
      },
      testing: {
        title: 'Tests where they matter',
        description: "Unit tests on the logic and end-to-end tests on the flows that can't fail.",
      },
    },
  },
  technologies: {
    restApis: 'REST APIs',
    contracts: 'Contracts',
  },
  projects: {
    countLabel: 'projects',
    seeProject: 'View project',
    playSimulation: 'Play the simulation',
    pauseSimulation: 'Pause the simulation',
    groups: {
      thesis: {
        name: "Master's thesis",
        context: 'Universidade da Coruña',
      },
      hackathons: {
        name: 'Hackathons',
        context: 'Two first prizes, as a team',
      },
      rubiconBakery: {
        name: 'Panadería Rubicón',
        context: 'Three projects for one business',
      },
    },
    items: projectTexts,
  },
  projectDetail: {
    backToProjects: 'Back to projects',
    problem: 'The problem',
    contribution: 'What I did',
    teamContribution: 'What we did',
    outcome: 'The result',
    technologies: 'Technologies',
    nextProject: 'Next project',
    privateNote: 'This is a private project, so there are no external links.',
    links: {
      web: 'View site',
      code: 'View code',
      demo: 'View demo',
    },
  },
  contact: {
    title: 'Shall we talk?',
    subtitle: "If you have a project or a role where I'd fit, write to me.",
    email: 'Email',
    copyEmail: 'Copy email',
    emailCopied: 'Email copied',
    downloadCurriculum: 'Download CV',
  },
  theme: {
    switchToLight: 'Light theme',
    switchToDark: 'Dark theme',
  },
  actions: {
    menu: 'Menu',
    close: 'Close',
    backToTop: 'Back to top',
  },
  accessibility: {
    skipToContent: 'Skip to content',
    sectionsNavigation: 'Sections',
    languageSelector: 'Language',
    opensInNewTab: 'opens in a new tab',
  },
};
