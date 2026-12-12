export const ASSETS = {
  portrait: '/src/assets/images/prof_portrait_monochrome_1797105208481.webp',
  heroAbstract: '/src/assets/images/hero_abstract_burgundy_1797105209418.webp',
  researchLab: '/src/assets/images/research_urban_systems_1797105209109.webp',
  monograph: '/src/assets/images/publication_monograph_cover_1797105210430.webp',
  lectureHall: '/src/assets/images/media_lecture_hall_1797105210606.webp',
} as const;

export const PROFESSOR_PROFILE = {
  name: 'Prof. Ananya Kulkarni',
  shortMark: 'ANANYA KULKARNI',
  designation: 'Professor of Urban Epistemology & Civic Systems',
  department: 'Department of Computational Humanities & Design Futures',
  institutionNote: 'Demonstration Academic Portfolio · Sample Faculty Profile',
  heroStatement:
    'Investigating how algorithmic civic infrastructure, archival memory, and participatory design shape contemporary metropolitan life.',
  heroSubtext:
    'This demonstration portfolio illustrates a multi-disciplinary scholarly practice spanning urban systems research, graduate studio pedagogy, and critical technology monographs.',
  announcement: {
    label: 'Sample Monograph · Forthcoming Edition: "Civic Algorithms & The Archival City" — View Publication Catalogue',
    href: '/publications',
  },
  office: {
    room: 'Block C, Studio 408 · Humanities & Design Annex (Sample Address)',
    hours: 'Tuesdays & Thursdays · 14:00 – 16:30 IST',
    email: 'a.kulkarni.demo@academic-portfolio.example',
    phone: '+91 (020) 5550-0148 (Demo Line)',
  },
  socials: [
    { label: 'ORCID Registry (Demo)', handle: '0000-0002-1825-0097', href: 'https://orcid.org/' },
    { label: 'Google Scholar (Demo)', handle: 'Profile Directory', href: 'https://scholar.google.com/' },
    { label: 'LinkedIn Academic', handle: '@ananya-kulkarni-demo', href: 'https://www.linkedin.com/' },
    { label: 'GitHub Open Lab', handle: 'civic-systems-archive', href: 'https://github.com/' },
  ],
};

export interface TimelineEntry {
  year: string;
  role: string;
  organization: string;
  location: string;
  summary: string;
  category: 'Appointment' | 'Education' | 'Fellowship';
}

export const ACADEMIC_TIMELINE: TimelineEntry[] = [
  {
    year: '2022 – Present',
    role: 'Professor & Chair of Civic Systems (Sample Role)',
    organization: 'Centre for Computational Humanities (Demonstration Institute)',
    location: 'Pune, India',
    summary:
      'Leading interdisciplinary graduate seminars and applied studio laboratories focused on equitable urban data visualization and public-interest technology.',
    category: 'Appointment',
  },
  {
    year: '2018 – 2022',
    role: 'Associate Professor of Urban Media Studies (Sample Role)',
    organization: 'School of Architecture & Spatial Inquiry (Demonstration)',
    location: 'Bengaluru, India',
    summary:
      'Directed cross-departmental workshops pairing municipal cartography with qualitative civic ethnography across twelve rapid-growth corridors.',
    category: 'Appointment',
  },
  {
    year: '2016 – 2017',
    role: 'Visiting Senior Research Fellow (Sample Fellowship)',
    organization: 'Institute for Archival & Digital Culture (Demonstration)',
    location: 'Zurich, Switzerland',
    summary:
      'Completed comparative archival research on civic registries, public transit telemetry, and open-source cartographic standards.',
    category: 'Fellowship',
  },
  {
    year: '2012 – 2016',
    role: 'Ph.D. in Urban Informatics & Critical Design (Sample Degree)',
    organization: 'Graduate Faculty of Environmental & Computational Design (Demo)',
    location: 'New Delhi, India',
    summary:
      'Dissertation examined participatory sensing architectures and community-governed environmental ledgers in dense neighborhoods.',
    category: 'Education',
  },
  {
    year: '2010 – 2012',
    role: 'M.Des. in Information & Systems Architecture (Sample Degree)',
    organization: 'Institute of Design Studies (Demonstration)',
    location: 'Mumbai, India',
    summary:
      'Focused on typographic editorial systems, spatial information graphics, and accessible civic documentation.',
    category: 'Education',
  },
];

export interface ResearchTheme {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  methods: string[];
  activeGrants: string;
}

export const RESEARCH_THEMES: ResearchTheme[] = [
  {
    id: 'civic-algorithms',
    index: '01',
    title: 'Civic Algorithms & Public Accountability',
    subtitle: 'Auditing automated municipal decision frameworks',
    description:
      'Examines how predictive resource allocation, transit scheduling, and utility telemetry encode social priorities—and how transparent civic interfaces restore public legibility.',
    methods: ['Algorithmic Ethnography', 'Counter-Cartography', 'Open Telemetry Audits'],
    activeGrants: 'Sample Initiative · 2024–2027',
  },
  {
    id: 'archival-cities',
    index: '02',
    title: 'Archival Cities & Living Memory',
    subtitle: 'Digital preservation of vernacular urban heritage',
    description:
      'Develops computational indexing and spatial storytelling tools that bridge oral neighborhood histories with architectural conservation blueprints.',
    methods: ['Photogrammetric Indexing', 'Oral History Graphs', 'Bilingual Corpora'],
    activeGrants: 'Sample Seed Study · 2023–2026',
  },
  {
    id: 'tactile-pedagogy',
    index: '03',
    title: 'Tactile Data & Studio Epistemology',
    subtitle: 'Physical computing for collective civic deliberation',
    description:
      'Explores how physical scale models, annotated vellum layers, and interactive tabletop projections foster richer public consultation than flat dashboards.',
    methods: ['Participatory Prototyping', 'Physical Computing', 'Studio Critique'],
    activeGrants: 'Demonstration Lab · Ongoing',
  },
];

export interface ResearchProject {
  id: string;
  code: string;
  title: string;
  theme: string;
  status: 'Active Study' | 'Fieldwork Phase' | 'Archived Sample';
  year: string;
  partners: string;
  summary: string;
  outcomes: string[];
  image: string;
}

export const RESEARCH_PROJECTS: ResearchProject[] = [
  {
    id: 'monsoon-ledger',
    code: 'PRJ-01',
    title: 'The Monsoon Ledger: Participatory Hydrology Mapping',
    theme: 'Civic Algorithms & Public Accountability',
    status: 'Active Study',
    year: '2024 – 2026',
    partners: 'Urban Watershed Collective · Municipal Fellows (Sample)',
    summary:
      'An illustrative field project combining citizen rainfall diaries, low-cost acoustic culvert sensors, and physical contour models to anticipate micro-flooding patterns.',
    outcomes: [
      'Open-schema hydrological dataset across 18 sample wards',
      'Bilingual ward-level flood preparedness broadsheet',
      'Two peer-reviewed methodology working papers (demonstration)',
    ],
    image: ASSETS.researchLab,
  },
  {
    id: 'typographic-atlas',
    code: 'PRJ-02',
    title: 'Vernacular Signboards: An Epigraphic Urban Atlas',
    theme: 'Archival Cities & Living Memory',
    status: 'Fieldwork Phase',
    year: '2023 – 2025',
    partners: 'Deccan Design Archive · Student Research Cohort (Sample)',
    summary:
      'Cataloging hand-painted commercial typography and transit wayfinding across heritage market corridors through high-resolution orthographic documentation.',
    outcomes: [
      '420+ annotated street-level typographic specimens (sample corpus)',
      'Interactive exhibition monograph template',
      'Open-access vector glyph preservation toolkit',
    ],
    image: ASSETS.monograph,
  },
  {
    id: 'deliberative-table',
    code: 'PRJ-03',
    title: 'The Deliberative Table: Tactile Zoning Simulators',
    theme: 'Tactile Data & Studio Epistemology',
    status: 'Archived Sample',
    year: '2021 – 2023',
    partners: 'Civic Incubation Studio · Visiting Critics (Sample)',
    summary:
      'Designed modular timber blocks embedded with passive RFID markers allowing neighborhood associations to test transit-oriented density trade-offs live.',
    outcomes: [
      '14 community co-design workshops documented',
      'Open hardware fabrication blueprints released',
      'Featured in Annual Design Pedagogy Symposium (sample)',
    ],
    image: ASSETS.heroAbstract,
  },
];

export interface CourseItem {
  code: string;
  title: string;
  level: 'Graduate Seminar' | 'Undergraduate Studio' | 'Doctoral Colloquium';
  term: string;
  credits: string;
  summary: string;
  methodology: string;
  modules: string[];
  readingAnchor: string;
}

export const COURSES_TAUGHT: CourseItem[] = [
  {
    code: 'URB 604',
    title: 'Epistemologies of the Algorithmic City',
    level: 'Graduate Seminar',
    term: 'Autumn Semester (Sample)',
    credits: '4 Credits · 14 Weeks',
    summary:
      'Critically examines urban dashboards, sensor networks, and municipal automation through close readings of infrastructure history and hands-on system audits.',
    methodology: 'Weekly Socratic seminar paired with live dataset deconstruction labs.',
    modules: [
      '01. From Paper Registries to Predictive Grids',
      '02. The Politics of Spatial Resolution',
      '03. Algorithmic Auditing & Contestability',
      '04. Designing Slow Civic Interfaces',
    ],
    readingAnchor: 'Core Text: Sample Reader on Civic Infrastructure',
  },
  {
    code: 'DES 312',
    title: 'Editorial Cartography & Information Architecture',
    level: 'Undergraduate Studio',
    term: 'Spring Semester (Sample)',
    credits: '4 Credits · Studio + Critique',
    summary:
      'Trains students to translate complex environmental and demographic archives into rigorous broadsheets, multi-layered diagrams, and interactive web essays.',
    methodology: 'Iterative studio pin-ups, typographic typesetting drills, and field sketching.',
    modules: [
      '01. Typographic Hierarchy & Grid Discipline',
      '02. Quantitative Narrative without Chartjunk',
      '03. Multi-Scale Spatial Storytelling',
      '04. Exhibition Publication & Print Finishes',
    ],
    readingAnchor: 'Workshop Kit: Archival Broadsheet Folio',
  },
  {
    code: 'HUM 720',
    title: 'Doctoral Colloquium in Public-Interest Systems',
    level: 'Doctoral Colloquium',
    term: 'Annual Sequence (Sample)',
    credits: '2 Credits · Peer Critique',
    summary:
      'A cross-disciplinary forum for doctoral researchers refining dissertation proposals, fieldwork ethics protocols, and monograph writing craft.',
    methodology: 'Pre-circulated manuscripts, structured peer respondent reviews, and public defense rehearsals.',
    modules: [
      '01. Framing Constructive Research Questions',
      '02. Fieldwork Ethics & Community Reciprocity',
      '03. Long-Form Academic Prose Mechanics',
      '04. Grant Articulation & Institutional Partnerships',
    ],
    readingAnchor: 'Guide: The Scholarly Manuscript Handbook (Sample)',
  },
  {
    code: 'CIV 408',
    title: 'Prototyping Tactile Civic Tools',
    level: 'Undergraduate Studio',
    term: 'Autumn Semester (Sample)',
    credits: '3 Credits · Lab Studio',
    summary:
      'Bridges physical fabrication with browser-based telemetry to create accessible, non-screen-bound community feedback instruments.',
    methodology: 'Paired studio builds with local civic innovation incubators.',
    modules: [
      '01. Low-Power Environmental Sensing',
      '02. Materiality & Public Durability',
      '03. Participatory Testing Protocols',
      '04. Open Documentation & Handover',
    ],
    readingAnchor: 'Lab Manual: Tactile Instrumentation Primer',
  },
];

export interface PublicationItem {
  id: string;
  year: string;
  type: 'Monograph' | 'Journal Article' | 'Book Chapter' | 'Working Paper';
  title: string;
  venue: string;
  coAuthors?: string;
  abstract: string;
  doiOrIsbn: string;
  externalUrl: string;
  featured?: boolean;
  bibtex: string;
}

export const PUBLICATIONS: PublicationItem[] = [
  {
    id: 'pub-civic-algorithms',
    year: '2026',
    type: 'Monograph',
    title: 'Civic Algorithms: Urban Epistemology in Practice (Sample Monograph)',
    venue: 'Metropolitan Academic Press · Demonstration Series',
    abstract:
      'A comprehensive demonstration monograph tracing how automated municipal indexing transforms neighborhood governance, proposing three architectural principles for contestable civic computation.',
    doiOrIsbn: 'ISBN 978-0-00-000001-1 (Sample)',
    externalUrl: 'https://scholar.google.com/',
    featured: true,
    bibtex: `@book{kulkarni2026civic,
  title={Civic Algorithms: Urban Epistemology in Practice},
  author={Kulkarni, Ananya},
  year={2026},
  publisher={Metropolitan Academic Press (Demonstration Entry)}
}`,
  },
  {
    id: 'pub-tactile-registries',
    year: '2025',
    type: 'Journal Article',
    title: 'Beyond the Dashboard: Tactile Spatial Models in Municipal Deliberation',
    venue: 'Journal of Critical Urban Systems · Vol. 18, No. 2 (Sample)',
    coAuthors: 'with R. Deshpande & M. Iyer (Sample Co-Authors)',
    abstract:
      'Evaluates fourteen participatory planning sessions comparing screen-based GIS portals with instrumented physical models, demonstrating higher cross-generational engagement.',
    doiOrIsbn: 'DOI: 10.0000/jcus.2025.0182 (Sample)',
    externalUrl: 'https://orcid.org/',
    bibtex: `@article{kulkarni2025beyond,
  title={Beyond the Dashboard: Tactile Spatial Models in Municipal Deliberation},
  author={Kulkarni, Ananya and Deshpande, R. and Iyer, M.},
  journal={Journal of Critical Urban Systems},
  volume={18},
  number={2},
  year={2025}
}`,
  },
  {
    id: 'pub-archival-vellum',
    year: '2024',
    type: 'Book Chapter',
    title: 'Translucent Layers: Counter-Cartography and Vernacular Memory',
    venue: 'In: The Routledge Handbook of Material Archives (Sample Volume)',
    abstract:
      'Examines how multi-layered editorial drawing conventions allow contradictory neighborhood histories to coexist within a single spatial frame without erasure.',
    doiOrIsbn: 'ISBN 978-0-00-000042-4 (Sample)',
    externalUrl: 'https://scholar.google.com/',
    bibtex: `@incollection{kulkarni2024translucent,
  title={Translucent Layers: Counter-Cartography and Vernacular Memory},
  author={Kulkarni, Ananya},
  booktitle={Handbook of Material Archives (Sample)},
  year={2024}
}`,
  },
  {
    id: 'pub-monsoon-protocol',
    year: '2024',
    type: 'Working Paper',
    title: 'Acoustic Culvert Telemetry: A Low-Cost Civic Sensing Protocol',
    venue: 'Civic Systems Working Paper Series · No. 09 (Sample)',
    coAuthors: 'with K. Narayanan (Sample)',
    abstract:
      'Documents hardware tolerances, calibration drift, and community stewardship agreements for neighborhood-hosted stormwater monitoring nodes.',
    doiOrIsbn: 'WP-2024-09 (Demonstration)',
    externalUrl: 'https://github.com/',
    bibtex: `@techreport{kulkarni2024acoustic,
  title={Acoustic Culvert Telemetry: A Low-Cost Civic Sensing Protocol},
  author={Kulkarni, Ananya and Narayanan, K.},
  year={2024},
  institution={Civic Systems Working Paper Series (Sample)}
}`,
  },
  {
    id: 'pub-silent-ledgers',
    year: '2022',
    type: 'Monograph',
    title: 'The Quiet Grid: Infrastructure Paperwork and Urban Form (Sample Monograph)',
    venue: 'South Asian Architectural Press · Demonstration Edition',
    abstract:
      'Explores nineteenth- and twentieth-century municipal survey ledgers as foundational precursors to contemporary smart-city ontologies.',
    doiOrIsbn: 'ISBN 978-0-00-000019-6 (Sample)',
    externalUrl: 'https://scholar.google.com/',
    bibtex: `@book{kulkarni2022quiet,
  title={The Quiet Grid: Infrastructure Paperwork and Urban Form},
  author={Kulkarni, Ananya},
  year={2022},
  publisher={South Asian Architectural Press (Sample)}
}`,
  },
  {
    id: 'pub-legibility-ethics',
    year: '2021',
    type: 'Journal Article',
    title: 'Contestability by Design: Open Schemas for Public Transit Equity',
    venue: 'Design & Civic Policy Quarterly · Vol. 11 (Sample)',
    abstract:
      'Proposes an open diagnostic framework for evaluating how transit timetable optimization algorithms affect peripheral shift-worker commutes.',
    doiOrIsbn: 'DOI: 10.0000/dcpq.2021.1104 (Sample)',
    externalUrl: 'https://orcid.org/',
    bibtex: `@article{kulkarni2021contestability,
  title={Contestability by Design: Open Schemas for Public Transit Equity},
  author={Kulkarni, Ananya},
  journal={Design & Civic Policy Quarterly},
  volume={11},
  year={2021}
}`,
  },
];

export interface MediaEventItem {
  id: string;
  date: string;
  category: 'Conferences' | 'Workshops' | 'Interviews' | 'Announcements';
  title: string;
  outletOrVenue: string;
  location: string;
  summary: string;
  featured?: boolean;
  image?: string;
}

export const MEDIA_EVENTS: MediaEventItem[] = [
  {
    id: 'med-keynote-2026',
    date: 'November 18, 2026',
    category: 'Conferences',
    title: 'Opening Keynote: Designing Contestable Cities in an Era of Quiet Automation',
    outletOrVenue: 'Annual Symposium on Urban Epistemology (Sample Conference)',
    location: 'Main Auditorium · Pune',
    summary:
      'Delivered the opening address examining how university incubation studios and civic collectives can co-author transparent public digital infrastructure.',
    featured: true,
    image: ASSETS.lectureHall,
  },
  {
    id: 'med-workshop-incubation',
    date: 'October 04, 2026',
    category: 'Workshops',
    title: 'Studio Intensive: Editorial Cartography for Early-Stage Civic Ventures',
    outletOrVenue: 'Faculty Innovation & Incubation Roundtable (Sample)',
    location: 'Design Annex · Studio 204',
    summary:
      'Two-day hands-on workshop guiding student researchers and social-impact founders through evidence-led spatial storytelling and prototype validation.',
    image: ASSETS.researchLab,
  },
  {
    id: 'med-interview-journal',
    date: 'August 22, 2026',
    category: 'Interviews',
    title: 'In Conversation: Why Academic Portfolios Need Editorial Restraint',
    outletOrVenue: 'The Contemporary Monograph Podcast & Print Issue (Sample)',
    location: 'Published Feature',
    summary:
      'An extended interview discussing slow scholarship, archival typography, and the pedagogical value of physical making in computational humanities.',
    image: ASSETS.monograph,
  },
  {
    id: 'med-announcement-fellowship',
    date: 'July 09, 2026',
    category: 'Announcements',
    title: 'Call for Visiting Doctoral Respondents: Spring 2027 Civic Systems Cohort',
    outletOrVenue: 'Departmental Research Bulletin (Sample Announcement)',
    location: 'Open Application Window',
    summary:
      'Applications are invited for two visiting studio fellowships exploring vernacular archives, participatory sensing, or urban editorial craft.',
  },
  {
    id: 'med-conference-zurich',
    date: 'May 14, 2026',
    category: 'Conferences',
    title: 'Panel Chair: Archival Friction and Automated Classification',
    outletOrVenue: 'International Colloquium on Digital Materialities (Sample)',
    location: 'Zurich / Hybrid',
    summary:
      'Chaired a four-paper colloquium interrogating metadata standards for multilingual architectural heritage collections.',
  },
];
