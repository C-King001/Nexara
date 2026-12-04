// Case studies for /studio/work/:slug. Everything here can be checked:
// "before" images are the clients' previous sites (bibire.net and moodring.tech as
// captured in December 2026, and the old wigpa.org homepage from a screenshot), and
// every "what we built" item is visible on the live site. The WIGPA challenge comes
// from Nexara's own audit of the old site (the WIGPA website PRD).
// No outcome figures until the client's real numbers are confirmed: leave
// `outcome` undefined and the section does not render.

export interface CaseShot { src: string; alt: string }

export interface CaseStudy {
  slug: string; // matches PROJECTS in data.ts
  client: string;
  industry: string;
  headline: string;
  summary: string;
  oldUrl?: string;
  before: CaseShot[];
  beforeNote: string;
  after: CaseShot[];
  challenge: string[];
  thinking: string[];
  built: string[];
  outcome?: { figure?: string; text: string }[];
}

const shots = (slug: string, kind: "before" | "after", alts: string[]): CaseShot[] =>
  alts.map((alt, i) => ({ src: `/studio/cases/${slug}/${kind}-${i + 1}.webp`, alt }));

export const CASES: CaseStudy[] = [
  {
    slug: "wigpa",
    client: "Women in God's Prophetic Alliance",
    industry: "Faith community · Nigeria and the diaspora",
    headline: "From a site that said everything at once to one that leads people in.",
    summary: "WIGPA reached its Silver Jubilee with the right content and the wrong website. We rebuilt it so a first-time visitor can tell what WIGPA is, who leads it and how to join.",
    before: shots("wigpa", "before", [
      "Old WIGPA homepage: a dark purple hero with italic gold text",
      "Old WIGPA homepage: the main navigation appears only after the first two sections",
      "Old WIGPA homepage: the four mission pillars, first time",
      "Old WIGPA homepage: the same four pillars again, further down",
    ]),
    beforeNote: "The previous wigpa.org homepage.",
    after: shots("wigpa", "after", [
      "New WIGPA homepage hero: Women in God's Prophetic Alliance, with Join the Alliance",
      "25 Years of Emergence, with the jubilee recap film",
      "Pastor Martha Kure introduced as visionary lead",
      "Two pathways into the Alliance: member and gatekeeper",
    ]),
    challenge: [
      "Every section of the old homepage was the same dark purple, so nothing stood out. The main navigation only appeared after the first two sections, and the four mission pillars were shown twice in different layouts.",
      "Long passages were set in italic gold on purple, which is hard to read. There were seven calls to action with no order between them, and the separate ways to join all led to the same Google Form. Shared links had no preview and browser tabs had no icon.",
    ],
    thinking: [
      "A 25-year-old organisation at its jubilee should look established. And within 30 seconds, a first-time visitor should understand what WIGPA is, who leads it and how to join.",
      "So the pages became light by default, with purple kept for the moments that matter and gold kept for actions. Each page has one main thing to do.",
    ],
    built: [
      "Light, editorial pages that keep WIGPA's purple and gold, but use them deliberately",
      "The jubilee story up front, with the 25-year recap film",
      "Pastor Martha Kure introduced as visionary lead, with her own page",
      "Two routes in, member and gatekeeper, each with its own application form on the site",
      "Pages for leadership, the jubilee, messages, books, partnership and the academy",
      "A favicon and branded link previews for WhatsApp and Facebook",
    ],
  },
  {
    slug: "bibire",
    client: "BIBIRÉ",
    industry: "Activewear · United Kingdom",
    headline: "From one photo and an email box to a store that shows the brand moving.",
    summary: "BIBIRÉ had campaign photography, a founder with a story, private movement sessions and a wellness club. Its old homepage showed almost none of that. The new one leads with all of it.",
    oldUrl: "https://bibire.net/",
    before: shots("bibire", "before", [
      "Old BIBIRÉ homepage: a single photo with the line Update your activewear wardrobe",
      "The rest of the old homepage: a one-line tagline, an email box and the footer",
    ]),
    beforeNote: "bibire.net, the homepage before the redesign.",
    after: shots("bibire", "after", [
      "New BIBIRÉ homepage: Elevated for everyday motion, over a strip of campaign photography",
      "The campaign film, full width",
      "Find your fit: the five pieces, filtered by womenswear and menswear",
      "Move with BIBIRÉ: private movement sessions",
      "Behind BIBIRÉ: founder Georgina Adesanya",
      "Join the club: the Wellness Club sign-up and closing call to action",
    ]),
    challenge: [
      "The old homepage was a photo carousel, a one-line tagline and an email box. There were no products on it, and nothing about the founder, the movement sessions or what the wellness club gives you.",
      "A first-time visitor had to go looking for the reasons to buy.",
    ],
    thinking: [
      "Activewear is bought on how it looks in motion and whether it fits. So the homepage shows the clothes being worn and puts every piece and size within the first scroll.",
      "It also gives the brand's story and the club a clear place, so there's a reason to come back even if they don't buy today.",
    ],
    built: [
      "A Collection 003 opening built from the campaign photography, with the full brand film one tap away",
      "Find your fit: all five pieces on the homepage, filtered by womenswear and menswear, with sizes S to XL and a size guide",
      "Move with BIBIRÉ: the private movement sessions given their own section",
      "Behind BIBIRÉ: founder Georgina Adesanya's story in her own words",
      "A Wellness Club sign-up that spells out what members get: new drops first, member discounts, exclusive designs and session tickets 48 hours early",
      "A bag, account and help pages",
    ],
  },
  {
    slug: "moodring",
    client: "Moodring",
    industry: "Women's health technology · United States",
    headline: "From a list of features to a day she recognises.",
    summary: "Moodring is a smart ring built around women's lives. The old site described its features. The new one shows one woman's day, so visitors see themselves in it before they see the product.",
    oldUrl: "https://moodring.tech",
    before: shots("moodring", "before", [
      "Old Moodring homepage: Your Smart Moodring, a coach at your fingertips",
      "Three features: release bad moods, track joyful moments, get relaxation guidance",
      "The founder's letter, set as long paragraphs of text",
      "Reserve your spot: limited releases",
    ]),
    beforeNote: "moodring.tech, the site before the redesign.",
    after: shots("moodring", "after", [
      "New Moodring opening: Your body is talking. Are you listening?",
      "Her day, hour by hour: 8:45 am, awake before the alarm",
      "Your body kept a different record",
      "Same number, completely different night: two nights with the same sleep score",
      "Jewellery first: the ring itself",
      "Know what drains you. Know what restores you.",
      "You don't need another job",
      "Lauren's story: I never want to feel that way again",
    ]),
    challenge: [
      "The old site explained Moodring as a list of features: log moods, track joyful moments, get relaxation guidance. The most powerful thing on it, founder Lauren Tracy's account of a panic attack in a team meeting, sat in a long letter most visitors would never reach.",
    ],
    thinking: [
      "Nobody buys a wellness ring for its sensors. They buy it because it seems to understand a day like theirs. So the site starts with a day, not a spec sheet.",
      "The founder's story stays, in her own words, at the point where a visitor is ready for it.",
    ],
    built: [
      "A scroll-led day: one woman's hours from before the alarm to midnight, with the ring noticing what she doesn't say",
      "Same number, completely different night: two sleeps with the same score, to show why context matters",
      "The ring shown as jewellery first, something you'd wear anyway",
      "How it works in four steps: sense, context, learn, respond",
      "Lauren's story kept in her words, then a waitlist sign-up",
      "A seven-email welcome series and a product film, in the same voice",
    ],
  },
];

export const caseFor = (slug: string) => CASES.find((c) => c.slug === slug);

export const caseHref = (slug: string) => `/studio/work/${slug}`;
