/**
 * Single source of truth for every piece of copy on the site.
 *
 * Pages and components import from here and never hardcode strings, so a
 * wording change lands in one place. Icons are referenced by name and resolved
 * in `src/components/icons.tsx`.
 */

export type IconName =
  | 'athletes'
  | 'teams'
  | 'coaches'
  | 'esports'
  | 'professionals'
  | 'other'
  | 'mail'
  | 'pin';

/** A headline split so one run of words can be tinted with the accent colour. */
export type SplitHeading = {
  lead: string;
  highlight?: string;
  trail?: string;
  /** Break the line before the highlight. */
  breakBefore?: boolean;
};

export type Cta = { label: string; href: string };

export type IconCard = { icon: IconName; title: string; body: string };

export type FaqItem = { question: string; answer: string };

/** The avatar circle shows the first letter of `name`. */
export type Testimonial = {
  quote: string;
  /** Short phrase lifted word for word from the quote, shown above it. */
  pull?: string;
  /** A sentence lifted word for word from the quote, for short placements. */
  excerpt?: string;
  name: string;
  role: string;
};

export const routes = {
  home: '/',
  who: '/who-i-help',
  how: '/how-i-help',
  about: '/about',
  testimonials: '/testimonials',
  contact: '/contact',
  local: '/sport-psychology-hampshire',
  anxiety: '/performance-anxiety-in-sport',
  confidence: '/confidence-in-sport',
  motivation: '/motivation-in-sport',
  focus: '/focus-and-concentration-in-sport',
  privacy: '/privacy',
} as const;

const faq = {
  sessionCount: {
    question: 'How many sessions will I need?',
    answer:
      "It varies from person to person and depends on your goals. We'll talk about what you want and what's getting in the way when we first speak, then agree a flexible plan. There's no long-term commitment.",
  },
  confidential: {
    question: 'Is what we talk about confidential?',
    answer:
      'Yes. Sessions are private and protected by professional ethical standards. The only exceptions are rare situations involving serious risk of harm to you or someone else, suspected abuse, or a legal requirement. My work is overseen by a qualified supervisor as part of my professional training, so they can also see my session notes. That helps make sure you get a high standard of support, and it is explained in the consent form and the privacy policy.',
  },
  vsTherapy: {
    question:
      "What's the difference between sport psychology and counselling or therapy?",
    answer:
      'Sport psychology focuses on the demands of performance. It helps athletes and performers improve how they perform and how they feel while doing it. Counselling and therapy look more broadly at mental health, emotional difficulties and personal life. There is natural overlap, but if you need clinical support I can refer you to a therapist.',
  },
  rightForMe: {
    question: 'How do I know sport psychology is right for me?',
    answer:
      "You don't need to be a professional or elite athlete. I work with anyone who performs, including athletes, esports players and performers. If you put time and effort into your performance but your mind is holding you back, or you want to take your mental game further, it is worth exploring.",
  },
  getStarted: {
    question: 'How do I get started?',
    answer:
      "Send me a message using the contact form, or on WhatsApp, and I'll reply to arrange your first step. That can be a free 30-minute call to talk things through, or your first session if you already know what you want.",
  },
  notForMe: {
    question: "What if it isn't for me?",
    answer:
      'You can stop at any time. Start with the free call or a single session, and only move to a block if you want to carry on.',
  },
} satisfies Record<string, FaqItem>;

const testimonials = {
  francis: {
    quote:
      "Nathan created some fantastic sport psychology resources for our players at CM Performance UK, and they added real value to our coaching programme. The content was practical, engaging, and helped our players better understand confidence, resilience, mindset, and dealing with pressure. It gave us another layer of support beyond the technical and physical side of the game, and I'd highly recommend Nathan to any coach or organisation looking to develop the mental side of performance.",
    pull: 'Added real value to our coaching programme',
    excerpt:
      "It gave us another layer of support beyond the technical and physical side of the game, and I'd highly recommend Nathan to any coach or organisation looking to develop the mental side of performance.",
    name: 'Francis',
    role: 'Football coach, CM Performance UK',
  },
  shaun: {
    quote:
      'Nathan has given me expert advice and avenues to help progress my mentality in the game of darts allowing me to achieve more due to these sessions. Very down to earth easy going sessions but never sways away from the session focus. Absolutely recommend.',
    pull: 'Very down to earth',
    excerpt:
      'Very down to earth easy going sessions but never sways away from the session focus.',
    name: 'Shaun',
    role: 'ADC darts player',
  },
  tom: {
    quote:
      'Easy to talk to and he really knows his stuff. I felt comfortable throughout our meetings and I would recommend him to anybody with a keen interest in improving their sporting performance.',
    pull: 'Easy to talk to',
    name: 'Tom',
    role: 'Tennis player, Andover Tennis Club',
  },
  ben: {
    quote:
      'I would like to thank Nathan for his exceptional service. I began using his service in October and have bi-weekly meetings to help me gain confidence within myself as well as help develop skills I already had. I was impressed with the amount of external work Nathan does between sessions to ensure each one has been planned and tailored specifically to my needs, resulting in a strong session in which I learnt skills and exercises that I could utilise within a sport setting. I would definitely recommend Nathan as he is very kind and supportive individual who will help anyone throughout their sporting journey.',
    pull: 'Planned and tailored specifically to my needs',
    excerpt:
      'I was impressed with the amount of external work Nathan does between sessions to ensure each one has been planned and tailored specifically to my needs.',
    name: 'Ben',
    role: 'Rugby player, University of Winchester',
  },
} satisfies Record<string, Testimonial>;

/** The individual reviews, for placing one beside a call to action. */
export const reviews = testimonials;

/** Shared so the first-session wording only has to be right in one place. */
const firstSession = {
  title: 'What happens in a first session',
  body: "The first session is about getting to know you. We'll talk about what brought you here, what's going on in your sport, and your background both in and out of it. I'll also ask how you like to work and what you think would help, so I can shape my approach around you. All of this helps me build a picture of what's affecting your performance and wellbeing, so we can plan the sessions that follow.\n\nIf we haven't had a discovery call, we'll start with introductions and how I work. I'll usually give you something practical to take away and try between sessions, though this varies from person to person. You don't need to prepare anything.",
};

/** The booking panel shared by the topic pages. */
const topicBook = {
  action: { label: 'Book your free call', href: '/contact?interest=call' },
  note: 'A relaxed chat, free and with no commitment.',
  secondary: { label: 'Where sessions happen', href: '/sport-psychology-hampshire' },
};

const prices = {
  single: 35,
  block: 120,
};

export const site = {
  meta: {
    /**
     * Canonical origin, no trailing slash. Drives `metadataBase`, every
     * canonical URL, the sitemap and the JSON-LD `@id`s, so it must match
     * the host that actually serves the site (www redirects to the apex).
     */
    url: 'https://shearsperformance.com',
    name: 'Shears Performance',
    description:
      'Sport and performance psychology for athletes, teams and performers. In person in Hampshire, or online. Free discovery call.',
    locale: 'en_GB',
    jobTitle: 'Sport Psychologist in Training',
    telephone: '+447448312902',
  },

  /**
   * Per-page search titles and descriptions. Titles are written in full
   * (`title.absolute` in each page) so the brand suffix is never doubled.
   */
  seo: {
    home: {
      title: 'Sport Psychology in Hampshire | Shears Performance',
      description:
        'Sport and performance psychology for athletes, teams and performers. In person in Hampshire, or online. Free discovery call.',
    },
    who: {
      title: 'Sport Psychology for Athletes and Teams | Shears Performance',
      description:
        'Support for athletes, teams, coaches, professionals and esports players with pressure, confidence, focus and motivation.',
    },
    how: {
      title: 'Sport Psychology Sessions and Prices | Shears Performance',
      description:
        'One-to-one sessions, blocks of four and team workshops. In Hampshire or online. See prices and book a free call.',
    },
    about: {
      title: 'Nathan Shears, Sport Psychologist in Training | Hampshire',
      description:
        'Meet Nathan Shears, a Sport Psychologist in Training working with athletes, teams and performers in Hampshire and online.',
    },
    testimonials: {
      title: 'Client Reviews | Shears Performance',
      description:
        'What people say about working with Nathan Shears on performance, confidence and pressure.',
    },
    contact: {
      title: 'Book a Free Call or Session | Shears Performance',
      description:
        'Book a free discovery call or a first session with Shears Performance, by WhatsApp, email or the contact form.',
    },
    local: {
      title: 'Sport Psychology in Hampshire | Shears Performance',
      description:
        'One-to-one sport psychology in Hampshire, or online from anywhere. See prices, what a first session is like and how to book a free call.',
    },
    anxiety: {
      title: 'Performance Anxiety in Sport | Shears Performance',
      description:
        'What performance anxiety in sport can feel like, why it happens and how sport psychology sessions might help.',
    },
    confidence: {
      title: 'Confidence in Sport | Shears Performance',
      description:
        'What low confidence in sport can feel like, why it can dip and how sport psychology sessions might help.',
    },
    motivation: {
      title: 'Motivation in Sport | Shears Performance',
      description:
        'When training starts to feel like a chore: why motivation in sport can slip and how sport psychology sessions might help.',
    },
    focus: {
      title: 'Focus and Concentration in Sport | Shears Performance',
      description:
        'Why focus can slip when you compete and what sport psychology sessions might work on to help you bring your attention back.',
    },
    privacy: {
      title: 'Privacy Policy | Shears Performance',
      description:
        'How Shears Performance handles your personal information when you use the website, contact Nathan Shears or work with him.',
    },
  },

  brand: {
    nameTop: 'SHEARS',
    nameBottom: 'PERFORMANCE',
    logo: { src: '/logo.png', alt: 'Shears Performance logo' },
  },

  nav: {
    links: [
      { label: 'Home', href: routes.home },
      { label: 'Who I help', href: routes.who },
      { label: 'Services and prices', href: routes.how },
      { label: 'About', href: routes.about },
      { label: 'Reviews', href: routes.testimonials },
    ] as Cta[],
    action: { label: 'Contact Me', href: routes.contact } satisfies Cta,
    menuLabel: 'Menu',
    closeLabel: 'Close menu',
  },

  contactDetails: {
    email: 'nathan@shearsperformance.com',
    whatsappUrl: 'https://wa.me/447448312902',
    location: 'Hampshire in person, or online from anywhere',
  },

  /** Persistent floating WhatsApp button (hidden on the contact page). */
  whatsappFab: {
    label: 'Chat with me',
    ariaLabel: 'Chat with me on WhatsApp',
  },

  home: {
    hero: {
      title: {
        lead: 'Train the mind behind the ',
        highlight: 'performance',
        trail: '.',
      } satisfies SplitHeading,
      lead: "You don't need to be struggling to work on the mental side of performance.",
      intro:
        'Sport and performance psychology for athletes, teams and performers. In person in Hampshire, or online from anywhere.',
      primaryCta: { label: 'Book a free discovery call', href: `${routes.contact}?interest=call` },
      secondaryCta: { label: 'See services and prices', href: routes.how },
      quotes: [
        {
          text: 'Easy to talk to and he really knows his stuff.',
          name: 'Tom',
          role: 'Tennis player, Andover Tennis Club',
        },
        {
          text: 'Very down to earth easy going sessions but never sways away from the session focus.',
          name: 'Shaun',
          role: 'ADC darts player',
        },
      ],
      quotesLink: { label: 'Read more reviews →', href: routes.testimonials },
      image: {
        src: '/nathan-hero.jpeg',
        alt: 'Portrait of Nathan Shears, Sport Psychologist in Training',
      },
    },

    marquee: [
      'Focus',
      'Confidence',
      'Composure',
      'Resilience',
      'Motivation',
      'Flow State',
      'Pressure',
      'Mindset',
      'Discipline',
      'Self-Belief',
    ],

    whoPreview: {
      eyebrow: 'Who I help',
      title:
        'Support for anyone whose success depends on performing at a high level when it matters most.',
      link: { label: 'Explore who I help →', href: routes.who },
      cards: [
        {
          icon: 'athletes',
          title: 'Athletes',
          body: 'From grassroots to elite, across every sport and level.',
        },
        {
          icon: 'teams',
          title: 'Teams & Clubs',
          body: 'Building the culture and mindset that wins together.',
        },
        {
          icon: 'coaches',
          title: 'Coaches',
          body: 'Tools to lead, motivate and get the best from athletes.',
        },
        {
          icon: 'esports',
          title: 'Esports',
          body: 'The mental edge for high-stakes competitive play.',
        },
      ] satisfies IconCard[],
    },

    howPreview: {
      eyebrow: 'How I help',
      title: 'Flexible, integrated, and built around you.',
      items: [
        {
          number: '01',
          title: 'Individual sessions',
          body: 'Personalised 1:1 support, in person in Hampshire or online.',
        },
        {
          number: '02',
          title: 'Workshops',
          body: 'Group sessions tailored to your needs, delivered online or in person.',
        },
        {
          number: '03',
          title: 'Team & Organisational Consulting',
          body: 'Creating the mental edge teams need to consistently perform.',
        },
      ],
      cta: { label: 'See services & prices', href: routes.how },
      image: {
        src: '/nathan-with-client.webp',
        alt: 'Nathan talking with a young athlete on a playing field during a session',
      },
    },

    aboutPreview: {
      eyebrow: 'About me',
      title: 'A lifelong sportsman, fascinated by the mind.',
      body: "I'm a Sport Psychologist in Training, with a background in football, racket sports and esports.",
      link: { label: 'Read my story →', href: routes.about },
    },

    localPreview: {
      eyebrow: 'Where',
      title: 'Sessions in Hampshire, or online.',
      body: 'Meet in person in Andover or Portsmouth, or join by video call from anywhere in the world.',
      link: { label: 'Sport psychology in Hampshire →', href: routes.local },
    },

    faq: {
      eyebrow: 'Questions?',
      title: 'Frequently asked questions',
      items: [faq.vsTherapy, faq.rightForMe, faq.getStarted],
      link: { label: 'More questions and prices →', href: routes.how },
    },

    cta: {
      title: {
        lead: 'Ready to find your ',
        highlight: 'mental edge?',
      } satisfies SplitHeading,
      body: 'Book a free 30-minute discovery call. No commitment, just a conversation.',
      action: { label: 'Book your free call →', href: `${routes.contact}?interest=call` },
    },
  },

  who: {
    hero: {
      eyebrow: 'Who I help',
      title: {
        lead: 'Whoever you are, if success depends on you ',
        highlight: 'performing',
        trail: ', I can help.',
      } satisfies SplitHeading,
      intro:
        "My work isn't only for elite athletes. It's for anyone who wants to think more clearly, feel more confident, and get the most out of themselves when it matters.",
    },

    cards: [
      {
        icon: 'athletes',
        title: 'Athletes of all levels',
        body: 'Grassroots to professional, across every sport. If you compete, you can benefit.',
      },
      {
        icon: 'teams',
        title: 'Teams & Clubs',
        body: 'Building cohesion, culture and a shared mindset that helps a group perform consistently together.',
      },
      {
        icon: 'coaches',
        title: 'Coaches',
        body: 'Practical psychology to lead, motivate and get the best out of the athletes you work with.',
      },
      {
        icon: 'professionals',
        title: 'Professionals',
        body: 'Helping professionals and executives perform at their best in demanding careers.',
      },
      {
        icon: 'esports',
        title: 'Esports players',
        body: 'Amateur to professional, whatever your esport, take your game to the next level.',
      },
      {
        icon: 'other',
        title: 'Other',
        body: 'Anyone who operates in a performance-driven context, whatever the arena.',
      },
    ] satisfies IconCard[],

    challenges: {
      eyebrow: 'Common challenges I support',
      title:
        'The things that get in the way. Examples of what we could work on together.',
      items: [
        'Performing under pressure',
        'Confidence & self-belief',
        'Focus & concentration',
        'Motivation & consistency',
        'Managing anxiety & nerves',
        'Injury & return to play',
        'Transitions & setbacks',
        'Burnout & wellbeing',
        'Taking your game further',
      ],
    },

    proof: {
      quote:
        'I was impressed with the amount of external work Nathan does between sessions to ensure each one has been planned and tailored specifically to my needs.',
      name: 'Ben',
      role: 'Rugby player, University of Winchester',
      link: { label: 'Read more reviews', href: routes.testimonials },
    },

    closing: {
      title: "Not sure if it's for you?",
      body: "That's exactly what the free discovery call is for. No commitment, just a conversation.",
      action: { label: 'Book your free call', href: `${routes.contact}?interest=call` },
    },
  },

  how: {
    hero: {
      eyebrow: 'How I can help',
      title: {
        lead: 'One approach, many forms, always ',
        highlight: 'tailored to you.',
      } satisfies SplitHeading,
      intro:
        "My approach is integrated and flexible. I work collaboratively, so the work is shaped around your needs, your preferences, and what's actually working for you.",
    },

    services: {
      title: 'Ways to work together',
      items: [
        {
          title: 'Individual sessions',
          body: 'Deep, personalised support for your own challenges. In person in Hampshire, or online by video call from anywhere. Sessions are flexible and tailored to your goals.',
        },
        {
          title: 'Workshops',
          body: 'Tailored to your group, covering topics like managing stress, performing under pressure and building psychological skills. Delivered in person within the South of England, or online.',
        },
        {
          title: 'Team and organisation consulting',
          body: 'Tailored performance psychology support at team or organisation level, helping create the mental edge teams need to perform consistently.',
        },
      ],
      other: {
        title: 'Something else?',
        body: "Looking for something I haven't mentioned? Get in touch and we'll talk about how I can help.",
        action: { label: 'Get in touch', href: `${routes.contact}?interest=other` },
      },
    },

    pricing: {
      title: 'Prices',
      lead: 'Every working relationship starts with a free 30-minute call, so you can see whether it feels right before you spend anything.',
      discovery: {
        // Shown only on narrow screens, where the line above the prices is hidden.
        phoneUnit: '30 minutes',
        name: 'Discovery call',
        price: 'Free',
        body: "A relaxed chat about what you're aiming for, how I could help, and what working together might look like. No commitment.",
        action: { label: 'Book your free call', href: `${routes.contact}?interest=call` },
      },
      single: {
        name: 'Single session',
        price: `£${prices.single}`,
        unit: 'per session',
        body: 'One-to-one work on the mental skills that matter to you, at your own pace. A good place to start.',
      },
      block: {
        name: 'Block of four sessions',
        price: `£${prices.block}`,
        unit: 'for four',
        saving: `That's £${prices.block / 4} a session, £${
          prices.single * 4 - prices.block
        } less than four singles.`,
        body: 'Best value if you already know you want ongoing support.',
        refund: `If you stop early, you pay £${prices.single} for each session you've used and the rest is refunded.`,
      },
      singleAction: { label: 'Book a session', href: `${routes.contact}?interest=sessions` },
      blockAction: { label: 'Ask about a block', href: `${routes.contact}?interest=block` },
      others: [
        {
          name: 'Team workshops',
          price: '£100',
          body: 'A tailored session for your team or club. Ask about package deals.',
          action: { label: 'Ask about a workshop', href: `${routes.contact}?interest=workshop` },
        },
        {
          name: 'Team and organisation consulting',
          price: '',
          body: 'Tailored performance psychology support at team or organisation level.',
          action: { label: 'Ask about consulting', href: `${routes.contact}?interest=consulting` },
        },
      ],
      firstSession,
      terms: {
        title: 'Payment and cancellation terms',
        items: [
          'Payment is by bank transfer and is due in advance unless we agree otherwise.',
          "Please give at least 24 hours' notice to cancel or reschedule, otherwise the session counts as used.",
          'Blocks expire one year after purchase.',
          'A block can be paused or transferred in cases of injury, illness or deselection.',
          `If you end a block early, the sessions you've used are charged at £${prices.single} each and the rest is refunded.`,
          "If I cancel or miss a session, I'll replace it or refund it.",
          'Online sessions are not recorded.',
          'No other refunds are available. Your legal rights are not affected.',
        ],
      },
    },

    faq: {
      eyebrow: 'Questions?',
      title: 'Frequently asked questions',
      items: [
        faq.sessionCount,
        faq.notForMe,
        faq.confidential,
        faq.vsTherapy,
        faq.rightForMe,
        faq.getStarted,
      ],
    },
  },

  about: {
    hero: {
      eyebrow: 'About me',
      title: { lead: 'Nathan ', highlight: 'Shears' } satisfies SplitHeading,
      intro:
        'Sport Psychologist in Training, helping athletes, teams and performers get more from the mental side of their game.',
    },

    portrait: {
      src: '/nathan-hero.jpeg',
      alt: 'Portrait of Nathan Shears',
    },

    paragraphs: [
      "I'm Nathan Shears, a Sport Psychologist in Training. I'm currently enrolled in a Professional Doctorate in Sport and Exercise Psychology at the University of Portsmouth.",
      "Growing up, I've always been an all-rounder when it comes to sport, with knowledge and experience across a wide range of sports, and extensive experience in football, racket sports and esports.",
    ],

    statement: "I've always been fascinated by the mental side of sport.",
    statementMore:
      "That's what fostered my passion, not only for helping athletes overcome mental challenges, but for helping them use their mind to their advantage.",

    howIWork: {
      title: 'How I work',
      points: [
        {
          lead: 'I work with you, not on you.',
          body: "My approach is integrated and flexible. What we do is shaped around your goals, your preferences and what's actually working.",
        },
        {
          lead: 'Every session is planned around you.',
          body: 'I plan each session around where you are and what you want to achieve, not from a fixed programme.',
        },
        {
          lead: 'Start however suits you.',
          body: 'Begin with a free 30-minute call, or book a session straight away if you already know what you want. In person in Hampshire, or online from anywhere.',
        },
      ],
    },

    qualifications: {
      title: 'Qualifications',
      items: [
        'MSc Sport and Exercise Psychology',
        'BSc Sport and Exercise Psychology',
        'Level 3 Mental Health First Aid',
        'Level 3 Safeguarding',
        'Level 2 Counselling Skills',
      ],
    },

    closing: {
      title: "Not sure if it's for you?",
      body: "That's exactly what the free discovery call is for. No commitment, just a conversation.",
      action: { label: 'Book your free call', href: `${routes.contact}?interest=call` },
    },
  },

  testimonials: {
    hero: {
      eyebrow: 'Reviews',
      title: {
        lead: "In the words of the people I've ",
        highlight: 'worked with.',
      } satisfies SplitHeading,
    },

    items: [
      testimonials.francis,
      testimonials.shaun,
      testimonials.ben,
      testimonials.tom,
    ] satisfies Testimonial[],

    closing: {
      title: 'Ready to start your own story?',
      bookAction: { label: 'Book your free call', href: `${routes.contact}?interest=call` },
    },

    google: {
      label: 'See my Google reviews',
      href: 'https://www.google.com/maps?cid=11999890270844810422',
    },

    leaveReview: {
      title: 'Worked with me?',
      body: "I'd love to hear how it went. Your words could help someone else take the first step.",
      action: {
        label: 'Leave a review',
        href: 'https://g.page/r/Cbb0XomfLIimEAI/review',
      },
    },
  },

  contact: {
    hero: {
      eyebrow: 'Get Started',
      title: { lead: 'Ready to ', highlight: 'get started?' } satisfies SplitHeading,
      intro:
        "Send me a message and I'll reply to arrange a free 30-minute call or your first session, or message me on WhatsApp.",
      whatsappCta: 'Message me on WhatsApp',
    },

    next: {
      title: 'What happens next',
      steps: [
        { lead: 'You send a message', body: "Use the form, email me or message me on WhatsApp. A line about what you're looking for is plenty." },
        { lead: 'I reply', body: "I'll get back to you to arrange what suits you: a free 30-minute call, or your first session if you already know what you want." },
        { lead: 'We get started', body: "We talk through what you want to achieve and plan from there. You can stop at any time." },
      ],
    },

    reassurance: testimonials.tom,

    whatsappLine: { before: 'Prefer to chat?', label: 'Message me on WhatsApp' },

    form: {
      title: 'Send a message',
      name: { label: 'Your name', placeholder: 'Jane Doe' },
      email: { label: 'Email', placeholder: 'you@example.com' },
      interest: {
        label: 'What are you interested in?',
        options: [
          'Free discovery call',
          'Individual sessions',
          'Block of four sessions',
          'A workshop',
          'Team or organisation consulting',
          'Something else',
        ],
      },
      message: {
        label: 'Message (optional)',
        placeholder: "A line or two is plenty, or just send it as it is.",
      },
      privacy: {
        before: 'Your message goes to my email inbox. See the ',
        link: { label: 'privacy policy', href: routes.privacy },
        after: ' for how it is handled.',
      },
      submit: 'Send message',
      success: {
        title: 'Message sent',
        body: "Thanks, I've got your message. I'll reply to arrange the next step.",
        again: 'Send another',
      },
      error:
        'Something went wrong sending your message. Please try again, or message me on WhatsApp.',
    },
  },

  local: {
    hero: {
      eyebrow: 'Where I work',
      title: {
        lead: 'Sport psychology in ',
        highlight: 'Hampshire',
      } satisfies SplitHeading,
      intro:
        'One-to-one sessions in person in Hampshire, and online from anywhere. For athletes, coaches, performers and anyone whose results depend on how they handle pressure.',
    },
    where: {
      title: 'Where sessions happen',
      items: [
        {
          title: 'Andover',
          body: "In person. I'll confirm the exact location when we book.",
        },
        {
          title: 'Portsmouth',
          body: "In person. I'll confirm the exact location when we book.",
        },
        {
          title: 'Online',
          body: 'By video call, from anywhere. Online sessions are not recorded.',
        },
      ],
    },
    who: {
      title: 'Who sessions are for',
      body: 'Athletes of every level, coaches, esports players, performers and professionals. You do not need to be struggling, and you do not need to be elite.',
      link: { label: 'More about who I help', href: routes.who },
    },
    firstSession,
    prices: {
      title: 'Prices',
      body: `A free 30-minute discovery call, then £${prices.single} for a single session or £${prices.block} for a block of four.`,
      link: { label: 'See all prices and terms', href: routes.how },
    },
    book: {
      title: 'How to book',
      body: 'Start with the free discovery call. Use the contact form or message me on WhatsApp and I will reply to arrange it.',
      action: { label: 'Book your free call', href: `${routes.contact}?interest=call` },
    },
    faq: {
      title: 'Questions about where and how',
      items: [
        {
          question: 'Do I have to live in Hampshire?',
          answer:
            'No. Sessions can be online by video call from anywhere, and the work is the same.',
        },
        {
          question: 'Can I switch between in person and online?',
          answer:
            'Yes, where we can both manage it. Tell me what suits you and we will plan around it.',
        },
        faq.notForMe,
      ] satisfies FaqItem[],
    },
  },

  topicBook,

  anxiety: {
    hero: {
      eyebrow: "Performance anxiety",
      title: {
        lead: "Performance anxiety ",
        highlight: "in sport",
      } satisfies SplitHeading,
      intro:
        "Feeling nervous before you compete is normal, and most people who care about their sport will feel it at some point, whatever level they play at. Nerves aren't always a bad thing, but if they're starting to affect how you perform, or how much you enjoy it, that's something we could work on together.",
    },
    feels: {
      title: 'What it can feel like',
      body: "It can show up differently for different people, therefore you might recognise some of these and not others:",
      items: [
        "A racing heart, tight chest or butterflies before you compete",
        "Your mind racing, or going blank at the moment that matters",
        "Overthinking things you would normally do without thinking",
        "Playing safe, or finding reasons to avoid events and selection",
        "Feeling worse after a mistake than the mistake probably deserves",
      ],
    },
    thoughts: {
      title: 'Sound familiar?',
      items: [
        {
          says: "My heart's going before I've even started.",
          behind: "A racing heart can be your body getting ready, and whether you take it as a warning or a sign you're up for it can make a difference.",
        },
        {
          says: "My mind just went blank.",
          behind: "Worry can take up attention you'd normally give to what you're doing.",
        },
        {
          says: "Why am I overthinking this? I can normally do it.",
          behind: "Trying to control each movement can interrupt a skill that usually runs on its own.",
        },
        {
          says: "Maybe I'll skip this one.",
          behind: "Avoiding it can bring relief for a while, which makes it tempting to do again.",
        },
        {
          says: "I can't stop thinking about that mistake.",
          behind: "Going back over it can feel like you're sorting it out, but it can pull your attention away from what's happening now.",
        },
      ],
    },
    why: {
      title: "Why it happens",
      body: "When something matters to you, your body can treat it a bit like a threat and switch on its alert response, and your attention can then drift from what you're doing to what might go wrong. Feeling nervous doesn't mean you aren't cut out for it, and it often just means that you care.",
    },
    cta: {
      title: 'Working on it together',
      body: "Nerves don't have to disappear for you to perform well. A good place to start is figuring out what sets yours off and what happens when they arrive. From there it might mean looking at how you read what your body is doing, having something to bring your attention back to, or building a routine before you compete. Different people need different things, therefore we'd work out together what suits you.",
      safety: "If things feel bigger than sport, your GP is a good place to start. Samaritans are free to call on 116 123.",
    },
  },

  confidence: {
    hero: {
      eyebrow: "Confidence",
      title: {
        lead: "Confidence ",
        highlight: "in sport",
      } satisfies SplitHeading,
      intro:
        "You might know you can do it and still not feel sure when it counts, and that can happen at any level of sport. Confidence can go up and down, therefore a dip doesn't necessarily mean your ability has gone. It's something you can work on, and if this sounds familiar it could be worth having a chat.",
    },
    feels: {
      title: 'What it can feel like',
      body: "You might recognise some of these:",
      items: [
        "Performing well in training but holding back when it counts",
        "Doubting yourself after one mistake",
        "Comparing yourself with teammates or opponents",
        "Waiting to feel ready before you commit",
        "Brushing off what went well and replaying what didn't",
      ],
    },
    sliders: {
      title: "How sure do you feel?",
      hint: "Move both sliders to where you are at the moment.",
      labels: {
        training: "In training",
        competition: "When it counts",
        low: "Not very sure",
        high: "Very sure",
      },
      replies: {
        trainingHigher:
          "You feel surer in training than when it counts, and it could be worth talking about what changes between the two.",
        competitionHigher:
          "You feel surer when it counts than in training, and it could be worth talking about what competing gives you.",
        steady:
          "You feel fairly sure in both, therefore it might be worth talking about the days when that changes.",
        shaky:
          "You're not feeling especially sure in either place at the moment, and that's something we could talk about.",
      },
    },
    why: {
      title: "Why it can dip",
      body: "Your belief in what you can do draws on a few things: how it's gone for you before, seeing people like you manage it, what others tell you, and how you read your body, for example whether nerves feel like a warning or like you're getting ready. Your own experience tends to carry the most weight, therefore a run of poor performances can knock your confidence.",
    },
    cta: {
      title: "Working on it together",
      body: "You don't have to feel confident all the time to perform well. A good place to start is figuring out where your confidence comes from at the moment, and which of those things you can still rely on when results aren't going your way. Building it might then mean noticing what's already gone well, changing how you talk to yourself, picturing yourself handling the moment, or setting goals that are more within your control. Different people need different things, therefore we'd work out together what suits you.",
      safety: "If low mood or low self-worth is affecting everyday life, your GP is a good place to start. Samaritans are free to call on 116 123.",
    },
  },

  motivation: {
    hero: {
      eyebrow: "Motivation",
      title: {
        lead: "Motivation ",
        highlight: "in sport",
      } satisfies SplitHeading,
      intro:
        "There's usually more to motivation than how much of it you have. It can come from enjoying what you do, wanting to improve or the people you do it with, and what drives you can change over a season or a career. If yours has felt different for a while, it might be worth looking at why, and that's something we could work on together.",
    },
    feels: {
      title: 'What it can feel like',
      body: "You might recognise some of these:",
      items: [
        "Going through the motions in training",
        "Starting strong, then drifting",
        "Feeling that the sport has become a chore",
        "Training out of guilt or other people's expectations",
        "Losing sight of what you are working towards",
      ],
    },
    reasons: {
      title: "What keeps you going?",
      hint: "Pick the one that's closest at the moment.",
      prompt: "There isn't a right answer.",
      items: [
        {
          label: "I enjoy it",
          reply: "Which part do you enjoy most, and are you getting enough of it at the moment?",
        },
        {
          label: "I want to get better",
          reply: "How would you know if you were improving at the moment, and can you see it?",
        },
        {
          label: "The people",
          reply: "Who makes you want to turn up, and has anything changed there?",
        },
        {
          label: "Not wanting to let anyone down",
          reply: "Who are you thinking of, and what would you choose if it were only up to you?",
        },
        {
          label: "I'd feel guilty if I stopped",
          reply: "If the guilt wasn't there, what would you want to be doing it for?",
        },
        {
          label: "I'm not sure any more",
          reply: "That's alright to say. When did you last look forward to it, and what was different then?",
        },
      ],
    },
    why: {
      title: "Why it can slip",
      body: "Motivation is often tied to having some say in what you do, seeing yourself improve and feeling part of something. It can also be shaped by the rest of your life, such as work, study, home and how you're feeling in yourself. Things can shift gradually, therefore you might not notice what's changed until your sport starts to feel different.",
    },
    cta: {
      title: "Working on it together",
      body: "Motivation doesn't have to be high every day for you to enjoy your sport. A good place to start is figuring out what you're doing it for at the moment, and what has changed. From there it might mean finding more of the parts you enjoy, having more say in how you train, or setting goals that let you see progress. Different people need different things, therefore we'd work out together what suits you.",
      safety: "If you have lost interest in most things, or feel low much of the time, speak to your GP. In a crisis, call Samaritans free on 116 123.",
    },
  },

  focus: {
    hero: {
      eyebrow: "Focus",
      title: {
        lead: "Focus and ",
        highlight: "concentration",
      } satisfies SplitHeading,
      intro:
        "Everyone's mind wanders, at every level of sport, therefore losing focus now and then doesn't mean something is wrong with you. If it keeps happening at the moments that matter, it might help to practise noticing it and bringing your attention back, and that's something we could work on together.",
    },
    feels: {
      title: 'What it can feel like',
      body: "You might recognise some of these:",
      items: [
        "Dwelling on a mistake while play carries on",
        "Thinking about the result before you have finished",
        "Being distracted by the crowd, opponents or officials",
        "Losing concentration late in a long event",
        "Overthinking your technique at the moment that matters",
      ],
    },
    notice: {
      title: "Notice and come back",
      hint: "Press the circle and keep your attention on it for 20 seconds. If you notice your mind has gone somewhere else, tap it and come back.",
      labels: {
        start: "Start",
        running: "Stay with the circle",
        noticed: "Good, now come back",
        again: "Try again",
      },
      replies: {
        idle: "There's nothing to pass or fail.",
        running: "Tap the circle whenever you notice you've drifted.",
        tapped: "You noticed it wander and came back. When you compete, what tends to take your attention, and how soon do you notice?",
        untapped: "It may have stayed put, or drifted without you noticing. When you compete, when does it tend to go?",
      },
    },
    why: {
      title: "Why it can drift",
      body: "You can only pay attention to so much at once, therefore anything else on your mind can take some of it away from what you're doing. Your mind might jump ahead to what could happen if things go wrong, or stay on a mistake you've already made. Tiredness can play a part too, including feeling mentally worn out after something that's taken a lot of concentration, which may affect the decisions you make while you play.",
    },
    cta: {
      title: "Working on it together",
      body: "Your attention doesn't have to be perfect for you to perform well. A good place to start is figuring out what pulls it away and when. From there it might mean finding a cue word that works for you, building a short routine before key moments such as a serve or a penalty, or practising with the distractions you'd usually face. Different people need different things, therefore we'd work out together what suits you.",
      safety: "If concentration is a struggle across work, study and home, speak to your GP, who can look into other causes. In a crisis, call Samaritans free on 116 123.",
    },
  },

  privacy: {
    hero: {
      eyebrow: 'Privacy',
      title: { lead: 'Privacy ', highlight: 'policy' } satisfies SplitHeading,
      intro:
        'How your personal information is handled when you use this website, contact me, or work with me.',
    },
    updated: 'Last updated: [date of publication]',
    sections: [
      {
        title: 'Who I am',
        paragraphs: [
          'Shears Performance is run by Nathan Shears, a Sport Psychologist in Training in Hampshire, UK. This policy explains how your personal information is handled when you use shearsperformance.com, contact me, or work with me.',
          'Contact for anything about your data: nathan@shearsperformance.com',
          "Shears Performance is a trading name used by Nathan Shears.",
        ],
      },
      {
        title: 'What information I collect',
        items: [
          'When you use the website contact form: your name, email address, the service you are interested in, and any message you write.',
          'When you message me on WhatsApp: the messages you send, your phone number, and your WhatsApp profile name, as WhatsApp provides them to me.',
          'When you book a discovery call or session: your name, contact details, and any details you choose to share about what you would like help with.',
          'During sessions: information you share about your performance, goals, wellbeing and experiences. This can include information about your health or mental wellbeing. This is special category data under UK GDPR, so it is handled with extra care and only used for the work we agree to do together.',
          "Payments: payments are made by bank transfer. I don't take card details or store any payment card information.",
          "Website use: the website doesn't set analytics or tracking cookies.",
        ],
      },
      {
        title: 'How I use your information',
        items: [
          'To reply to your enquiry and arrange a discovery call or session.',
          'To deliver the sessions and workshops you agree to, and keep a record of them.',
          'To take payment and manage a block of sessions, including expiry and refunds under the block terms.',
          'To meet professional and legal obligations, including my professional standards.',
          'To keep the website working.',
        ],
        paragraphs: [
          'Legal basis: taking steps to enter into a contract with you, or performing one (for sessions and payments). Explicit consent (for health and other sensitive information you share in sessions, and for any optional marketing). Legitimate interests (for running a small practice and replying to enquiries). Legal obligation, where it applies.',
        ],
      },
      {
        title: 'Sharing your information',
        paragraphs: ["I don't sell your information. I share it only where needed:"],
        items: [
          'Supervision: as I am in training, my work is supervised. My supervisor has access to my session notes, which are not anonymised, so that they can support the quality of my work.',
          'Service providers: Vercel (website hosting), Zoho (email, which receives contact form messages), WhatsApp (messaging), Microsoft Teams or another video tool you prefer (online sessions), and Google Drive (storing client records). They handle data under their own terms, and some may process it outside the UK.',
          'Legal requirements: where the law requires it, or where there is a serious risk of harm to you or someone else.',
        ],
      },
      {
        title: 'Keeping your information',
        items: [
          'Enquiries you do not follow up: contact form messages are emailed to me and kept in my email inbox. Deleted after 12 months if there is no follow-up.',
          'Client records and session notes: stored on Google Drive and on my computer. Any paper notes are copied across promptly and then destroyed. Records are kept for 7 years after your last contact with me. For clients under 18, they are kept for 7 years or until the client reaches 25, whichever is longer.',
          'Block payment records: kept for 6 years to meet accounting rules.',
        ],
      },
      {
        title: 'Your rights',
        paragraphs: [
          'Under UK GDPR you can ask to see the information I hold about you, ask me to correct it, ask me to delete it where the law allows, object to some uses, and withdraw consent where I rely on it. To use any of these rights, email nathan@shearsperformance.com. I will reply within one month.',
        ],
      },
      {
        title: 'Links to other sites',
        paragraphs: [
          'The site links to Google reviews, Instagram, TikTok, LinkedIn and X. Those sites have their own privacy policies.',
        ],
      },
      {
        title: 'Complaints',
        paragraphs: [
          "If you're unhappy about how I've handled your information, please contact me first. You can also complain to the Information Commissioner's Office at ico.org.uk.",
        ],
      },
      {
        title: 'Changes to this policy',
        paragraphs: [
          'I may update this policy. The date at the top shows when it was last changed.',
        ],
      },
    ] as {
      title: string;
      paragraphs?: string[];
      items?: string[];
    }[],
  },

  footer: {
    description:
      'Helping athletes, teams and performers elevate their game through sport and performance psychology.',
    columns: [
      {
        title: 'Explore',
        links: [
          { label: 'Home', href: routes.home },
          { label: 'Who I help', href: routes.who },
          { label: 'Services and prices', href: routes.how },
          { label: 'About me', href: routes.about },
          { label: 'Reviews', href: routes.testimonials },
          { label: 'Sport psychology in Hampshire', href: routes.local },
        ] as Cta[],
      },
      {
        title: 'What I help with',
        links: [
          { label: 'Performance anxiety', href: routes.anxiety },
          { label: 'Confidence', href: routes.confidence },
          { label: 'Motivation', href: routes.motivation },
          { label: 'Focus and concentration', href: routes.focus },
        ] as Cta[],
      },
      {
        title: 'Contact',
        links: [
          { label: 'Contact me', href: routes.contact },
          { label: 'Privacy policy', href: routes.privacy },
        ] as Cta[],
        /** Rendered as plain text under the links. */
        note: 'nathan@shearsperformance.com',
      },
      {
        title: 'Follow',
        links: [
          {
            label: 'Instagram',
            href: 'https://www.instagram.com/shearsperformance/',
          },
          { label: 'TikTok', href: 'https://www.tiktok.com/@nathan_shears2' },
          {
            label: 'LinkedIn',
            href: 'https://www.linkedin.com/in/nathanshears/',
          },
          { label: 'X', href: 'https://x.com/@Nathan_Shears2' },
        ] as Cta[],
      },
    ],
    copyright: '© 2026 Shears Performance. All rights reserved.',
    tagline: 'Sport and performance psychology in Hampshire, UK',
  },
} as const;

export type Site = typeof site;
