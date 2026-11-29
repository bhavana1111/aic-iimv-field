/**
 * ALL site copy lives here so it can be fact-checked in one place.
 * Every factual string carries a source comment pointing at research/facts.md (#row).
 *   JD   = source/JD.pdf (AIC-IIMV FIELD job description, 29 Oct 2026)
 *   SITE = https://iimvfield.com/ (describes IIMV FIELD, the parent hub)
 * Copy is paraphrased from the sources, not copied, except short factual names.
 * Missing information is expressed as { placeholder } and rendered by <Placeholder>.
 */

export type Placeholder = { placeholder: string };
export type Text = string | Placeholder;
export const ph = (label: string): Placeholder => ({ placeholder: `${label} to be Confirmed` });

export type Link = { label: string; href: string; external?: boolean };

const IIMV_FIELD_URL = 'https://iimvfield.com/';
const CAREERS_URL = 'https://iimvfield.com/career-at-iimv-field/';

export const site = {
  name: 'AIC-IIMV FIELD',
  parentUrl: IIMV_FIELD_URL,

  nav: {
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    skip: 'Skip to content',
    items: [
      { id: 'about', label: 'About' },
      { id: 'offer', label: 'What We Offer' },
      { id: 'who', label: 'Who We Support' },
      { id: 'ecosystem', label: 'Ecosystem' },
      { id: 'contact', label: 'Contact' },
    ],
  },

  hero: {
    // JD p1: "a new incubator set up by IIM Visakhapatnam and funded by NITI Aayog" (#1)
    eyebrow: 'A new incubator at IIM Visakhapatnam',
    // JD p1 opens with "Help startups scale"; AIC focuses on high-growth ventures (#3)
    title: 'Helping high-growth startups scale.',
    // JD p1 (#1, #3)
    lede:
      'AIC-IIMV FIELD is a new incubator set up by IIM Visakhapatnam and funded by NITI Aayog. It works with high-growth ventures to reach markets, funds and collaborations faster.',
    primaryCta: { label: 'Explore Incubation', href: '#offer' },
    // No verified AIC startup application link exists, so no "Apply Now" (facts.md: Excluded)
    secondaryCta: { label: 'Contact Us', href: '#contact' },
    // JD p1 (#1, #4)
    badges: ['Funded by NITI Aayog', 'Section 8 company', 'Visakhapatnam, Andhra Pradesh'],
  },

  about: {
    eyebrow: '01 / About',
    title: 'Built to help ventures scale',
    paragraphs: [
      // JD p1 (#2, #19, #3)
      'IIM Visakhapatnam has set up two incubators. The first, IIMV FIELD, focuses on inclusion and helps entrepreneurs form ventures. AIC-IIMV FIELD, the second, focuses on high-growth ventures and helps them scale.',
      // JD p1 (#3, #9)
      'Its job is to shorten the path to markets, capital and collaborators by bringing startups, investors, corporates, mentors and faculty together around real outcomes.',
    ],
    keyFacts: [
      // JD p1 (#1)
      { label: 'Funding', value: 'Funded by NITI Aayog' },
      // JD p1 (#2, #4)
      { label: 'Institution', value: 'Second incubator of IIM Visakhapatnam' },
      // JD p1 (#4)
      { label: 'Structure', value: 'A new Section 8 company' },
    ],
    principlesTitle: 'How the team works',
    // JD p2 "How we operate" (#13), headings only
    principles: [
      'Founders come first',
      'Real ownership',
      'Experiment and simplify',
      'Hard things, long term',
      'One team',
      'Optimism and energy',
    ],
  },

  offer: {
    eyebrow: '02 / What We Offer',
    title: 'What AIC-IIMV FIELD is building',
    // JD p1 frames these as plans ("What AIC-IIMV FIELD plans to do"), so the copy says so.
    intro: 'These are the programs and support AIC-IIMV FIELD has set out to deliver.',
    cards: [
      {
        tag: 'Track 1',
        title: 'Startup Fast Track',
        // JD p1 (#5)
        body: 'A pan-India track for selected MVP+ startups, built to help them grow faster through markets, capital, talent and partnerships.',
      },
      {
        tag: 'Track 2',
        title: 'Student and regional ventures',
        // JD p1 (#6)
        body: "Support for student and regional ventures from Visakhapatnam and Andhra Pradesh to use AIC's campus seats and AI lab.",
      },
      {
        tag: 'Infrastructure',
        title: 'Applied AI lab',
        // JD p1 (#8), JD p2 (usage shaped by founder demand)
        body: 'A shared AI lab for startups, set to expand as demand grows and shaped around what founders actually use.',
      },
      {
        tag: 'Ecosystem',
        title: 'Events, demo days and mentoring',
        // JD p1 (#9), JD p2 ("events, trainings and showcases that end in a real outcome")
        body: 'Events, demo days, trainings and mentoring that bring startups, investors, corporates, mentors and faculty into the same room, each designed to end in a real outcome.',
      },
      {
        tag: 'Access',
        title: 'Pilots, funding and markets',
        // JD p2 (#12)
        body: 'Connections through partners to pilots, funding, government schemes and new markets.',
      },
    ],
    journeyTitle: 'The program journey',
    // JD p2 "Run the programs" (#11)
    journeyNote: 'Every venture gets a clear profile and milestone tracker from the first application to graduation.',
    journey: ['Application', 'Screening', 'Onboarding', 'Mentoring', 'Reviews', 'Graduation'],
    timeline: ph('Program Timelines'),
  },

  who: {
    eyebrow: '03 / Who We Support',
    title: 'Founders ready to grow',
    groups: [
      {
        label: 'Track 1',
        // JD p1 (#5)
        title: 'MVP+ startups from across India',
        body: 'Selected startups that already have a minimum viable product and are ready to grow faster.',
      },
      {
        label: 'Track 2',
        // JD p1 (#6)
        title: 'Student and regional founders',
        body: 'Student and regional ventures from Visakhapatnam and Andhra Pradesh.',
      },
    ],
    sectorsTitle: 'Sectors',
    // JD p1 (#7)
    sectorsNote: 'Sector-agnostic, with dedicated pipelines and partners being built in:',
    sectors: ['MedTech', 'FinTech', 'Logistics-Tech', 'Export-oriented', 'DeepTech', 'Hardware'],
    eligibilityTitle: 'Eligibility criteria',
    eligibility: ph('Startup Eligibility Criteria'),
  },

  ecosystem: {
    eyebrow: '04 / Our Ecosystem',
    title: 'Part of the IIM Visakhapatnam ecosystem',
    intro:
      // JD p1 (#2), SITE /about-iimv-field/ (#18, #23)
      'AIC-IIMV FIELD sits alongside IIMV FIELD, the incubation and startup hub of IIM Visakhapatnam.',
    diagramLabel:
      'Diagram: IIM Visakhapatnam set up two incubators, IIMV FIELD and AIC-IIMV FIELD. NITI Aayog funds AIC-IIMV FIELD.',
    nodes: {
      // SITE /about-iimv-field/ (#23)
      host: { kicker: 'Host institute', name: 'IIM Visakhapatnam', note: 'Operating since 2015' },
      // JD p1 (#1)
      funder: { kicker: 'Funder', name: 'NITI Aayog', note: 'Funds AIC-IIMV FIELD' },
      // SITE (#18), JD p1 (#19)
      parent: { kicker: 'First incubator', name: 'IIMV FIELD', note: 'Since 2018. Inclusion, helping entrepreneurs form ventures' },
      // JD p1 (#3, #4)
      aic: { kicker: 'Second incubator', name: 'AIC-IIMV FIELD', note: 'New. High-growth ventures, helping them scale' },
    },
    edges: { setsUp: 'set up', funds: 'funds' },

    exchangeTitle: 'What each side gets',
    // JD p1 "Ecosystem activation" (#10)
    exchange: [
      { who: 'Startups', gets: 'Customers, pilots, funding and expert guidance' },
      { who: 'Investors', gets: 'Screened, investment-ready ventures' },
      { who: 'Corporates', gets: 'Startup solutions to pilot' },
      { who: 'Partners', gets: 'A credible pipeline of ventures' },
    ],

    // Attribution rule: IIMV FIELD figures are labelled as the parent hub's, never AIC's.
    parentStatsTitle: 'The parent hub so far',
    parentStatsNote: 'Figures for IIMV FIELD, the parent hub, not for AIC-IIMV FIELD.',
    // JD p1 (#20)
    parentStats: [
      { value: '210+', label: 'startups supported' },
      { value: '55+', label: 'cities' },
      { value: '20+', label: 'states' },
      { value: '40+', label: 'sectors' },
    ],
    parentStatsSource: 'Source: AIC-IIMV FIELD job description, Oct 2026',

    parentServicesTitle: 'Support offered by IIMV FIELD',
    parentServicesNote: 'Services the parent hub lists for its incubatees.',
    // SITE /services-offered/ (#22), paraphrased
    parentServices: [
      'Mentoring from IIMV faculty, alumni and domain experts',
      'Networking events and investor connects',
      'Coworking space and library access',
      'Workshops, masterclasses and founder talks',
      'Part-time interns from IIMV PGP students',
      'A startup kit and discounted professional services',
    ],
    parentLink: { label: 'Visit IIMV FIELD', href: IIMV_FIELD_URL, external: true },
  },

  contact: {
    eyebrow: '05 / Contact',
    title: 'Building a high-growth startup?',
    // JD p2: tracks, AI lab and partnerships are being built "from the ground up"
    lede: 'AIC-IIMV FIELD is new and its programs are taking shape. Get in touch to find out how to take part.',
    blocks: [
      {
        title: 'Startup applications',
        lines: [ph('Startup Application Link')],
      },
      {
        title: 'AIC-IIMV FIELD',
        lines: [ph('AIC-IIMV FIELD Contact')],
      },
      {
        // JD p3 (#16), SITE career posts (#17)
        title: 'Careers',
        lines: ['AIC-IIMV FIELD is hiring.'],
        links: [
          { label: 'hr@iimvfield.com', href: 'mailto:hr@iimvfield.com' },
          { label: 'Open roles', href: CAREERS_URL, external: true },
        ],
      },
      {
        // SITE /contact-us/ (#24), labelled as IIMV FIELD's
        title: 'Reach us via IIMV FIELD',
        lines: [
          'IIM Visakhapatnam Permanent Campus, Gambheeram, Visakhapatnam, Andhra Pradesh 531163',
        ],
        links: [
          { label: 'incubationcenter@iimv.ac.in', href: 'mailto:incubationcenter@iimv.ac.in' },
          { label: '+91 75693 09208', href: 'tel:+917569309208' },
          { label: '0891 273 8938', href: 'tel:+918912738938' },
        ],
      },
    ],
    // JD p1 (#15)
    locationLabel: 'Location',
    location: 'IIMV Permanent Campus, Gambheeram, Visakhapatnam, Andhra Pradesh',
  },

  footer: {
    tagline: 'A new incubator for high-growth startups, set up by IIM Visakhapatnam and funded by NITI Aayog.',
    parentLink: { label: 'iimvfield.com', href: IIMV_FIELD_URL, external: true },
    aicWebsite: ph('AIC-IIMV FIELD Website'),
    aicSocials: ph('AIC-IIMV FIELD Social Channels'),
    socialsTitle: 'IIMV FIELD on social media',
    // SITE footer, URLs copied exactly (#25)
    socials: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/company/iimvfield/', external: true },
      { label: 'Instagram', href: 'https://www.instagram.com/iimvfield/', external: true },
      { label: 'X (Twitter)', href: 'https://twitter.com/iimvfield', external: true },
      { label: 'YouTube', href: 'https://www.youtube.com/@IIMVFIELD', external: true },
      { label: 'Facebook', href: 'https://www.facebook.com/iimvfieldpage/', external: true },
    ] as Link[],
    parentTitle: 'Parent ecosystem',
    aicTitle: 'AIC-IIMV FIELD',
    disclaimer:
      'Concept site prepared as a job-application assignment. Content is drawn only from the AIC-IIMV FIELD job description and iimvfield.com.',
    copyright: (year: number) => `© ${year} AIC-IIMV FIELD`,
    backToTop: 'Back to top',
  },
};
