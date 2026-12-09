import type {
  Affirmation,
  FlagPalette,
  FrolicIdea,
  Hangout,
  JoyNote,
  PastelTint,
  ZineArticle,
} from '../types/frolic';

export const PASTEL_TINT_STYLES: Record<
  PastelTint,
  { bg: string; ink: string; border: string; label: string; swatch: string }
> = {
  sage: {
    bg: '#E7F2EA',
    ink: '#254D32',
    border: 'rgba(37, 77, 50, 0.14)',
    label: 'Meadow Sage',
    swatch: '#7EC89B',
  },
  marigold: {
    bg: '#FDF3D7',
    ink: '#6E5010',
    border: 'rgba(110, 80, 16, 0.15)',
    label: 'Butter Marigold',
    swatch: '#F5D76E',
  },
  coral: {
    bg: '#FCE8EA',
    ink: '#7D2E3B',
    border: 'rgba(125, 46, 59, 0.14)',
    label: 'Coral Blush',
    swatch: '#F07C8E',
  },
  sky: {
    bg: '#EAEFFD',
    ink: '#2D3E75',
    border: 'rgba(45, 62, 117, 0.14)',
    label: 'Periwinkle Sky',
    swatch: '#7EB5E8',
  },
  lavender: {
    bg: '#F1EAFC',
    ink: '#4B3073',
    border: 'rgba(75, 48, 115, 0.14)',
    label: 'Lavender Mist',
    swatch: '#B595E0',
  },
};

export const FLAG_PALETTES: FlagPalette[] = [
  {
    id: 'sunlit-pride',
    name: 'Sunlit Pride',
    shortName: 'Sunlit Pride',
    colors: [
      { name: 'Coral Rose', hex: '#F07C8E' },
      { name: 'Apricot', hex: '#F6B26B' },
      { name: 'Marigold', hex: '#F5D76E' },
      { name: 'Meadow Green', hex: '#7EC89B' },
      { name: 'Sky Blue', hex: '#7EB5E8' },
      { name: 'Iris Violet', hex: '#B595E0' },
    ],
    ribbonStops: ['#F07C8E', '#F6B26B', '#F5D76E', '#7EC89B', '#7EB5E8', '#B595E0'],
    washColors: [
      'rgba(240, 124, 142, 0.22)',
      'rgba(245, 215, 110, 0.26)',
      'rgba(126, 200, 155, 0.22)',
    ],
    accentBg: '#E7F2EA',
    accentInk: '#254D32',
    history:
      'Inspired by Gilbert Baker’s 1978 rainbow banner, rendered in a lush 6-band sunlit prism. A joyful nod to life, warmth, sunlight, nature, serenity, and queer spirit.',
  },
  {
    id: 'sapphic-sunset',
    name: 'Sapphic Sunset',
    shortName: 'Sapphic',
    colors: [
      { name: 'Terracotta', hex: '#EB9C86' },
      { name: 'Peach', hex: '#F6C7A6' },
      { name: 'Cream', hex: '#FFFDF9' },
      { name: 'Rose', hex: '#E8A2BE' },
      { name: 'Berry', hex: '#C280A5' },
    ],
    ribbonStops: ['#EB9C86', '#F6C7A6', '#FFFDF9', '#F2BDD2', '#E8A2BE', '#C280A5'],
    washColors: [
      'rgba(235, 156, 134, 0.26)',
      'rgba(246, 199, 166, 0.28)',
      'rgba(232, 162, 190, 0.24)',
    ],
    accentBg: '#FCE8EA',
    accentInk: '#7D2E3B',
    history:
      'Drawn from the community-designed sunset lesbian flag introduced in 2018. Its warm terracotta-to-berry gradient celebrates independence, tenderness, and shared devotion.',
  },
  {
    id: 'trans-sky',
    name: 'Trans Sky',
    shortName: 'Trans Sky',
    colors: [
      { name: 'Powder Blue', hex: '#A4D4F2' },
      { name: 'Cotton Pink', hex: '#F5B8CA' },
      { name: 'Cloud', hex: '#FFFFFF' },
    ],
    ribbonStops: ['#8ECAEF', '#A4D4F2', '#F5B8CA', '#FFFFFF', '#F5B8CA', '#8ECAEF'],
    washColors: [
      'rgba(164, 212, 242, 0.30)',
      'rgba(245, 184, 202, 0.28)',
      'rgba(164, 212, 242, 0.22)',
    ],
    accentBg: '#EAEFFD',
    accentInk: '#2D3E75',
    history:
      'Created by Monica Helms in 1999 so that no matter which way you fly it, it is always right-side up. A tribute to trans folks finding clarity and home in themselves.',
  },
  {
    id: 'bi-twilight',
    name: 'Bi Twilight',
    shortName: 'Bi Twilight',
    colors: [
      { name: 'Rose', hex: '#E69EBD' },
      { name: 'Periwinkle', hex: '#C1ACE3' },
      { name: 'Cornflower', hex: '#9BB9EA' },
    ],
    ribbonStops: ['#E69EBD', '#E69EBD', '#D2A6D2', '#C1ACE3', '#9BB9EA', '#88ACE8'],
    washColors: [
      'rgba(230, 158, 189, 0.25)',
      'rgba(193, 172, 227, 0.28)',
      'rgba(155, 185, 234, 0.26)',
    ],
    accentBg: '#F1EAFC',
    accentInk: '#4B3073',
    history:
      'Designed by Michael Page in 1998 to celebrate attraction across and beyond binaries. The overlapping periwinkle center symbolizes visibility that refuses to be erased.',
  },
  {
    id: 'nonbinary-meadow',
    name: 'Nonbinary Meadow',
    shortName: 'Nonbinary',
    colors: [
      { name: 'Butter', hex: '#F6E39C' },
      { name: 'Ivory', hex: '#FFFDF9' },
      { name: 'Lilac', hex: '#C7B2E6' },
      { name: 'Charcoal Plum', hex: '#4A3F52' },
    ],
    ribbonStops: ['#F6E39C', '#F8ECB7', '#FFFDF9', '#C7B2E6', '#8E78AD', '#4A3F52'],
    washColors: [
      'rgba(246, 227, 156, 0.30)',
      'rgba(199, 178, 230, 0.26)',
      'rgba(74, 63, 82, 0.10)',
    ],
    accentBg: '#FDF3D7',
    accentInk: '#6E5010',
    history:
      'Created by Kye Rowan in 2014 for everyone whose gender blooms outside or across the binary. Butter gold honors identities beyond neat boxes, anchored by lilac and deep plum.',
  },
  {
    id: 'ace-aro-botanical',
    name: 'Ace & Aro Botanical',
    shortName: 'Ace & Aro',
    colors: [
      { name: 'Sage', hex: '#A6D4B6' },
      { name: 'Soft Gray', hex: '#D8DCE0' },
      { name: 'Lavender', hex: '#C7B4E3' },
      { name: 'Plum', hex: '#5C4B66' },
    ],
    ribbonStops: ['#8DC9A2', '#A6D4B6', '#D8DCE0', '#FFFDF9', '#C7B4E3', '#5C4B66'],
    washColors: [
      'rgba(166, 212, 182, 0.28)',
      'rgba(199, 180, 227, 0.26)',
      'rgba(216, 220, 224, 0.28)',
    ],
    accentBg: '#E7F2EA',
    accentInk: '#254D32',
    history:
      'Unites the botanical green of aromantic pride with the lavender and plum of asexual community flags. A quiet celebration of chosen family, deep friendship, and wholehearted selfhood.',
  },
];

export const STARTER_HANGOUTS: Hangout[] = [
  {
    id: 'event-sketchbook-squirrels-chai',
    title: 'Sunday Sketchbook, Squirrels & Chai Picnic',
    tone: 'frolic',
    dateSticker: 'SUN · 14 DEC',
    dateTime: 'Sunday, Dec 14 · 3:30 PM – 6:30 PM',
    host: 'Meera & Dev',
    location: 'Cubbon Park Bandstand Lawn',
    format: 'In-Person Park',
    nearestMetro: { line: 'purple', label: 'Cubbon Park Metro · 5 min walk' },
    rainPlan: 'Rain backup: Press Club covered steps',
    accessibilityNotes: [
      'Step-free paved path & shaded grass',
      'Quiet drawing blanket set aside',
      'Sober-friendly & dog-welcome',
    ],
    vibes: ['Outdoors & Picnics', 'Low-Sensory / Quiet'],
    description:
      'Zero drawing skill required—questionable doodles of park dogs and overly confident Cubbon squirrels are actively celebrated. Bring watercolors, sticker journals, or just a thermos and good gossip.',
    baseAttendees: 16,
    potluckItems: [
      { id: 'pot-1', item: 'Ginger cardamom chai flask' },
      { id: 'pot-2', item: 'Two checkered picnic mats' },
      { id: 'pot-3', item: 'Spare pastel markers & washi tape' },
    ],
    tint: 'sage',
    createdAt: '2026-12-01T09:00:00.000Z',
  },
  {
    id: 'event-queer-flatmates-housing',
    title: 'Queer Flatmates & Safe Housing: An Honest Chai Circle',
    tone: 'hold-space',
    dateSticker: 'TUE · 16 DEC',
    dateTime: 'Tuesday, Dec 16 · 6:30 PM – 8:30 PM',
    host: 'Kavya & Rohan',
    location: 'Indiranagar Community Loft',
    format: 'Community Living Room',
    nearestMetro: { line: 'purple', label: 'Indiranagar Metro · 6 min walk' },
    accessibilityNotes: [
      'Lift access to 2nd floor',
      'Confidential Chatham House guidelines',
      'Sober-friendly · Hot tea provided',
    ],
    vibes: ['Peer Support & Civic', 'Chai & Walks'],
    description:
      'A practical, judgment-free roundtable on navigating broker bias, identifying genuinely queer-friendly neighborhoods, setting roommate boundaries, and swapping vetted flatmate leads across Bengaluru.',
    baseAttendees: 13,
    potluckItems: [
      { id: 'pot-4', item: 'Printed tenant-rights checklist' },
      { id: 'pot-5', item: 'Homemade lemon tea cake' },
    ],
    tint: 'lavender',
    createdAt: '2026-12-02T10:00:00.000Z',
  },
  {
    id: 'event-bi-the-book-reading',
    title: 'Bi the Book: Silent Reading + 20-Minute Chaotic Book Swap',
    tone: 'frolic',
    dateSticker: 'THU · 18 DEC',
    dateTime: 'Thursday, Dec 18 · 5:30 PM – 7:45 PM',
    host: 'Aanya',
    location: 'Church Street Indie Café',
    format: 'Cozy Café',
    nearestMetro: { line: 'purple', label: 'MG Road Metro · 4 min walk' },
    accessibilityNotes: [
      'Ground-floor seating with cushioned chairs',
      'Optional pronoun badges on the table',
      'Zero pressure to speak during swap',
    ],
    vibes: ['Books & Poetry', 'Low-Sensory / Quiet'],
    description:
      'Fifty minutes of peaceful parallel reading beside friendly strangers (comics, sci-fi, poetry, or printed fanfic all welcome), followed by passionate book swaps over strong filter kaapi.',
    baseAttendees: 11,
    potluckItems: [
      { id: 'pot-6', item: 'Two queer poetry paperbacks to swap' },
      { id: 'pot-7', item: 'Hand-stamped zine bookmarks' },
    ],
    tint: 'marigold',
    createdAt: '2026-12-03T12:00:00.000Z',
  },
  {
    id: 'event-unpacking-burnout',
    title: 'Unpacking Burnout: A Slow Evening for Queer Creatives & Overthinkers',
    tone: 'hold-space',
    dateSticker: 'SAT · 20 DEC',
    dateTime: 'Saturday, Dec 20 · 5:00 PM – 7:00 PM',
    host: 'Samira & Jo',
    location: 'Jayanagar Garden Studio',
    format: 'Garden Studio',
    nearestMetro: { line: 'green', label: 'Jayanagar Metro · 7 min walk' },
    rainPlan: 'Covered veranda—bring a light sweater',
    accessibilityNotes: [
      'Step-free garden courtyard entry',
      'Warm lamp lighting, no overhead glare',
      'Listening-only participation always welcome',
    ],
    vibes: ['Low-Sensory / Quiet', 'Peer Support & Civic'],
    description:
      'A facilitated, low-sensory peer circle with gentle journaling prompts, floor cushions, zero pressure to introduce yourself with a job title, and bottomless warm ginger-tulsi tea.',
    baseAttendees: 9,
    potluckItems: [
      { id: 'pot-8', item: 'Blank journaling cards & gel pens' },
      { id: 'pot-9', item: 'Warm ginger-tulsi infusion pot' },
    ],
    tint: 'sky',
    createdAt: '2026-12-04T14:00:00.000Z',
  },
  {
    id: 'event-board-games-betrayal',
    title: 'Board Games, Friendly Betrayal & Homemade Snacks',
    tone: 'frolic',
    dateSticker: 'SUN · 21 DEC',
    dateTime: 'Sunday, Dec 21 · 4:30 PM – 8:00 PM',
    host: 'Tara',
    location: 'Koramangala Sunroom',
    format: 'Community Living Room',
    nearestMetro: { line: 'bus', label: 'Sony World / Quick auto from Indiranagar Metro' },
    accessibilityNotes: [
      'Ground-floor entry',
      'Rules taught kindly before round one',
      'Quiet balcony breather chair available',
    ],
    vibes: ['Board Games & Crafts'],
    description:
      'Codenames, Wavelength, Wingspan, and dangerously competitive UNO where alliances last approximately four minutes. Coming solo? We pair newcomers warmly right at arrival.',
    baseAttendees: 14,
    potluckItems: [
      { id: 'pot-10', item: 'Codenames + UNO No Mercy decks' },
      { id: 'pot-11', item: 'Peri-peri roasted makhana tin' },
    ],
    tint: 'coral',
    createdAt: '2026-12-05T16:00:00.000Z',
  },
  {
    id: 'event-know-your-rights-qa',
    title: 'Know Your Rights & Chosen Family: A Grounded Legal & Civic Q&A',
    tone: 'hold-space',
    dateSticker: 'WED · 24 DEC',
    dateTime: 'Wednesday, Dec 24 · 6:30 PM – 8:15 PM',
    host: 'Nisha & Collective Organizers',
    location: 'Online + Shantinagar Community Room',
    format: 'Online + Community Room',
    nearestMetro: { line: 'purple', label: 'MG Road Metro · 10 min auto' },
    accessibilityNotes: [
      'Live captions on Zoom stream',
      'Anonymous question drop-box available',
      'Wheelchair-accessible community room',
    ],
    vibes: ['Peer Support & Civic'],
    description:
      'A clear, accessible evening with local community organizers and legal volunteers covering workplace inclusion policies, tenant rights, medical proxy paperwork, and mutual care networks.',
    baseAttendees: 22,
    potluckItems: [
      { id: 'pot-12', item: 'Resource zine PDF + printed copies' },
      { id: 'pot-13', item: 'Spiced filter coffee thermos' },
    ],
    tint: 'lavender',
    createdAt: '2026-12-06T18:00:00.000Z',
  },
];

export const STARTER_ARTICLES: ZineArticle[] = [
  {
    id: 'blog-canceling-plans-cubbon',
    title: 'In Defense of Canceling Plans (Except for Cubbon Park Picnics)',
    subtitle:
      'A love letter to queer introverts who treat RSVP buttons like extreme sports—and the one sunlit exception.',
    author: 'Nisha K.',
    tone: 'light-punny',
    category: 'Queer Joy',
    readTime: '4 min read · half a filter kaapi',
    publishedDate: 'December 2026',
    pullQuote:
      'There is no high on earth quite like both of you mutually agreeing to reschedule—except realizing a park picnic lets you wear stretchy pants and leave at 5:45 PM.',
    tint: 'coral',
    illustration: 'meadow-sun',
    baseLoved: 42,
    baseLocalOrResonant: 29,
    baseNeededToday: 18,
    bodyMarkdown: `Let us be honest with each other in broad daylight: half of queer adulthood is enthusiastically agreeing to Friday plans on Tuesday morning, then staring at your wardrobe on Friday at 7 PM wondering who that wildly extroverted stranger was who typed "count me in!!" with two exclamation marks.

For years I treated social flaking as a minor moral failing. Then I realized most of the plans I dreaded had the exact same anatomy: fluorescent lighting, ₹900 entry covers, music loud enough to rattle your molars, and the unspoken pressure to deliver a charming personality synopsis while balancing a flimsy glass. Of course my nervous system wanted to stay home with dal khichdi and a six-hour video essay.

## Why Park Picnics Cheat the Introvert Algorithm

Somewhere along the way, a friend invited me to a Sunday afternoon gathering near the Cubbon Park bandstand. The rules were disarmingly humane: sit on a crooked bedsheet, doodle terribly if you want to, pet passing dogs, and disappear whenever the four o’clock clouds start looking dramatic.

> There is no high on earth quite like both of you mutually agreeing to reschedule—except realizing a park picnic lets you wear stretchy pants and leave at 5:45 PM.

Nobody demanded an elevator pitch. You could stare thoughtfully at a rain tree for ten solid minutes and people just assumed you were having a deep artistic moment. Even better, if the sky opened up at 4:15 PM—as Bengaluru skies love to do right when you put on good shoes—everyone simply scrambled under the nearest covered veranda and bonded instantly over shared damp umbrellas.

## A Gentle Code for Flaking With Grace

If you need to cancel tonight, cancel honestly and early. Real friends do not want a version of you who is secretly calculating the earliest polite moment to book an auto home. Save your energy for rooms—and lawns—where showing up half-charged still feels like exhaling.

- Text "my battery hit 8%, rain check for filter kaapi next week?" instead of inventing a fictional dentist.
- Pick daytime hangouts with soft exit ramps and zero velvet ropes.
- Always bring one spare snack; generosity bypasses awkward small talk in under twelve seconds.

Cancel the loud bar guilt-free. Keep the Sunday picnic blanket on the calendar.`,
  },
  {
    id: 'blog-safe-space-real-cost',
    title: "What 'Safe Space' Actually Costs to Build—And Why Aesthetic Isn't Enough",
    subtitle:
      'Fairy lights and inclusive captions are easy. Accessibility, class awareness, and repairing conflict are the real work.',
    author: 'Samira Rao',
    tone: 'real-talk',
    category: 'Community Care',
    readTime: '6 min read',
    publishedDate: 'December 2026',
    pullQuote:
      'Safety is not a pastel banner on an event poster. It is what happens the first time someone cannot afford the cover charge, cannot climb the stairs, or feels harmed in the room.',
    tint: 'lavender',
    illustration: 'candle-hearth',
    baseLoved: 31,
    baseLocalOrResonant: 47,
    baseNeededToday: 36,
    bodyMarkdown: `It has become remarkably easy to borrow the visual vocabulary of queer inclusion. A curated café with warm Edison bulbs, a rainbow sticker near the register, and an Instagram caption promising "all vibes welcome" can generate genuine excitement within hours. Yet anyone who has spent more than a season organizing queer gatherings knows how fragile that promise becomes the moment real friction arrives.

Real community safety is slow, unglamorous infrastructure. It begins long before anyone arrives at the door, in quiet questions that rarely make it onto promotional graphics.

## Looking Honestly at Who Gets Priced or Designed Out

In rapidly gentrifying cities, the easiest venues to book are often the hardest for many queer people to enter comfortably. A ₹600 minimum order feels casual to a salaried designer and completely prohibitive to a college student, a freelancer between invoices, or a trans worker navigating unstable employment. Similarly, a charming third-floor walk-up loft immediately excludes disabled community members before the evening even starts.

> Safety is not a pastel banner on an event poster. It is what happens the first time someone cannot afford the cover charge, cannot climb the stairs, or feels harmed in the room.

Naming these realities clearly is not cynicism; it is basic hospitality. Choosing public parks, sliding-scale rooms, ground-floor studios, and transit-accessible neighborhoods widens the door far more than any slogan ever could.

## Accountability When Things Get Messy

Every living community eventually encounters misunderstanding, boundary crossings, or hurt feelings. Spaces that rely purely on "good vibes only" tend to shatter at the first disagreement—either sweeping harm under the rug to preserve a pleasant mood, or erupting into public pile-ons that leave everyone exhausted and wary.

- Write clear, plain-language community agreements and designate who people can quietly speak to if they feel uncomfortable.
- Normalize step-free access notes, budget transparency, and sober-friendly defaults on every invitation.
- Treat conflict repair as ongoing maintenance rather than proof that a community has failed.

Warm aesthetics can invite people in. Only steady, accountable care gives them a reason to trust the room.`,
  },
  {
    id: 'blog-yearning-filter-kaapi',
    title: "A Totally Scientific Ranking of Bengaluru's Best Places to Yearn Over Filter Kaapi",
    subtitle:
      'Field notes on rain-streaked café windows, secondhand bookshops, and pink Tabebuia afternoons.',
    author: 'Kavi V.',
    tone: 'light-punny',
    category: 'City Guides',
    readTime: '4 min read · half a filter kaapi',
    publishedDate: 'November 2026',
    pullQuote:
      'Nothing says romantic lead in an indie coming-of-age film quite like holding a steel davara tumbler while a sudden 4:10 PM drizzle ruins your hair.',
    tint: 'marigold',
    illustration: 'rainy-window',
    baseLoved: 54,
    baseLocalOrResonant: 49,
    baseNeededToday: 22,
    bodyMarkdown: `Yearning is not merely an emotion; in queer circles, it is a respected recreational sport. And while you can certainly gaze wistfully into the middle distance anywhere on earth, Bengaluru offers unusually elite terrain—provided you pair your longing with sufficiently strong decoction and an unreliable afternoon sky.

After months of rigorous, deeply unserious fieldwork (mostly avoiding spreadsheets), here is our completely peer-reviewed guide to the finest spots in town to sigh dramatically over a hot tumbler.

## 1. The Window Counter Behind a Secondhand Bookshop on Church Street

Bonus points if you are holding a slim poetry collection you definitely intend to finish this month. The lighting hits just right around 4 PM, the foot traffic provides excellent people-watching, and the aroma of roasted chicory makes even checking your email feel vaguely literary.

> Nothing says romantic lead in an indie coming-of-age film quite like holding a steel davara tumbler while a sudden 4:10 PM drizzle ruins your hair.

## 2. Under a Blooming Pink Tabebuia Tree in March (With a Takeaway Cup)

For three glorious weeks every spring, whole avenues turn into a Studio Ghibli storyboard. Grab a friend—or go solo with wired earphones—and let pink petals drift onto your shoulder while pretending you are waiting for a mysterious letter that will change your entire trajectory.

## 3. A Quiet Jayanagar Corner Darshini at 7:45 AM

Early-morning yearning hits differently. There is zero pretense here: just crisp masala dosa, stainless-steel tumblers clinking in rhythm, and aunties and uncles debating local politics beside sleepy queer creatives sketching in pocket notebooks.

- Pair your tumbler with a shared plate of hot kesari bath if you are yearning with company.
- Keep a foldable umbrella in your tote; optimism about Bengaluru clouds is charming but historically unwise.
- Remember that texting your crush "want to split a coffee?" beats staring out the window for a fourth consecutive week.

Take your tumbler, claim the corner stool, and yearn responsibly.`,
  },
  {
    id: 'blog-renting-while-queer',
    title: 'Renting While Queer: Quiet Math, Closed Doors, and the Relief of Chosen Family',
    subtitle:
      'Navigating coded broker questions, sudden lease refusals, and the informal networks that help us find a real home.',
    author: 'Rohan & Meera',
    tone: 'real-talk',
    category: 'Housing & Rights',
    readTime: '6 min read',
    publishedDate: 'November 2026',
    pullQuote:
      'Finding a roof should be a logistical chore, not an audition where you edit your pronouns, your partner, and your bookshelves before the broker arrives.',
    tint: 'sky',
    illustration: 'quiet-teacup',
    baseLoved: 39,
    baseLocalOrResonant: 52,
    baseNeededToday: 44,
    bodyMarkdown: `House hunting in any major Indian metro tests everyone’s patience, from sky-high security deposits to mysteriously vanishing callbacks. For queer and trans renters, however, every apartment tour carries a second, quieter layer of calculation that rarely shows up on property portals.

You learn to read micro-expressions in doorways. You notice how quickly a landlord’s posture shifts when two people of the same gender ask for a one-bedroom flat, or when your legal ID does not match the name and presentation you live in every day. Sometimes the refusal is blunt; more often it arrives dressed in polite euphemisms about "family buildings" or "association rules."

## The Exhaustion of Pre-Emptive Editing

Even when a lease goes through, carrying that vigilance indoors takes a subtle toll. Many queer renters spend months keeping curtains drawn, lowering their voices in hallways, or rehearsing quick explanations for visiting friends so neighbors do not start asking intrusive questions. A home is supposed to be the one place where your shoulders drop; living on guard inside your own walls quietly drains your capacity for everything else.

> Finding a roof should be a logistical chore, not an audition where you edit your pronouns, your partner, and your bookshelves before the broker arrives.

## How Community Word-of-Mouth Becomes Shelter

What has kept so many of us housed is rarely a slick corporate app—it is each other. Quiet spreadsheets passed between trusted friends, group chats where someone flags a genuinely chill owner in Indiranagar or Cooke Town before a room hits the open market, and older queer folks sharing leases so younger community members do not have to face predatory brokers alone.

- Document every rent payment, deposit receipt, and written agreement clearly before handing over keys.
- Ask trusted local circles for broker-free leads before signing into an isolating building.
- When you move out of a safe, respectful flat, pass the landlord’s contact directly to another queer renter.

Every honest conversation about housing—and every warm handoff of a safe key—turns survival into collective shelter.`,
  },
  {
    id: 'blog-uno-attachment-style',
    title: "Queer Board Game Night: How UNO Exposes Everyone's True Attachment Style",
    subtitle:
      'Forget birth charts and personality quizzes—watch who hoards a Draw Four for twenty minutes with a serene smile.',
    author: 'Tara M.',
    tone: 'light-punny',
    category: 'Creative Mischief',
    readTime: '4 min read · half a filter kaapi',
    publishedDate: 'November 2026',
    pullQuote:
      'Nothing tests the strength of chosen family quite like your gentlest friend softly sliding a +4 across the rug and whispering, "Nothing personal, bestie."',
    tint: 'lavender',
    illustration: 'paper-kites',
    baseLoved: 46,
    baseLocalOrResonant: 34,
    baseNeededToday: 19,
    bodyMarkdown: `People spend hundreds of rupees on astrology apps trying to figure out whether they are compatible with a new friend or date. Save your money. Invite them to a living-room floor, hand them seven UNO cards, put a bowl of spiced makhana in the middle, and wait twelve minutes. The truth will reveal itself in crisp primary colors.

Every queer game night eventually sorts the room into four unmistakable archetypes—none of whom have ever read the official rulebook, and all of whom will defend their house rules like constitutional scholars.

## The Four Archetypes Around the Living-Room Rug

First, there is **The Diplomatic Peacemaker**, who genuinely apologizes every time they play a Skip card and immediately offers you a brownie to soften the emotional blow. Beside them sits **The Chaotic Strategist**, who has been quietly collecting Reverse cards since round two purely for theatrical timing.

> Nothing tests the strength of chosen family quite like your gentlest friend softly sliding a +4 across the rug and whispering, "Nothing personal, bestie."

Across the snacks, you will find **The Cooperative Codenames Poet**, trying to connect "lavender," "umbrella," and "opera" with a single wildly niche pop-culture clue—and somehow their partner guesses all three on the first try. Finally, there is **The Snack Guardian**, who forgot whose turn it is four rounds ago because they are busy refilling everyone’s chai cups.

## Why Silly Games Build Real Belonging

Underneath all the mock outrage and dramatic gasps, tabletop games do something quietly magical for shy newcomers: they give your hands a job and the room a shared rhythm. You do not need to invent clever small talk when you can bond immediately over teaming up against whoever is down to one card.

- Teach the rules out loud with zero smugness—nobody remembers how Wavelength scoring works anyway.
- Rotate tables halfway through the evening so solo folks meet more than three people.
- Always award an unofficial trophy to whoever brought homemade snacks.

Shuffle the deck, declare your house rules early, and may the kindest betrayal win.`,
  },
  {
    id: 'blog-holding-joy-and-grief',
    title: 'Holding Joy and Grief in the Same Week',
    subtitle:
      'Why celebrating queer delight is never escapism—it is how we stay whole enough to show up for what matters.',
    author: 'Devika S.',
    tone: 'real-talk',
    category: 'Community Care',
    readTime: '5 min read',
    publishedDate: 'October 2026',
    pullQuote:
      'Laughing on a Sunday lawn does not mean we forgot what hurts. It means we refuse to let grief own every room in our house.',
    tint: 'sage',
    illustration: 'notebook-botanical',
    baseLoved: 48,
    baseLocalOrResonant: 41,
    baseNeededToday: 53,
    bodyMarkdown: `There are weeks when the distance between headlines and ordinary life feels impossible to cross. You read painful news before breakfast, sit through a tense family phone call at lunch, and then look at a calendar invite for a friend’s potluck or sketchbook evening and wonder whether it feels strangely inappropriate to go laugh in a park while so much remains heavy.

That guilt is familiar to almost every queer person I know. When you care deeply about justice, dignity, and the wellbeing of your community, softness can sometimes masquerade as avoidance. We start believing that seriousness requires constant exhaustion—that unless we are visibly braced for impact, we are not paying close enough attention.

## Joy as Fuel, Not Detour

Yet listen to elders who have sustained organizing, caregiving, and survival across decades, and they almost always tell a different story. Nobody endures for the long haul on adrenaline and anger alone. The dinners cooked together after hard meetings, the shared playlists during lonely months, the silly inside jokes that crack open a tense room—those moments are not distractions from the real work. They are the very thing that keeps people alive and connected enough to keep showing up.

> Laughing on a Sunday lawn does not mean we forgot what hurts. It means we refuse to let grief own every room in our house.

## Making Space for Both Truths at Once

Healthy queer communities do not force a false choice between playfulness and honesty. We need spaces where we can organize, ask hard legal questions, mourn what we have lost, and check on each other’s burnout without putting on a brave face. And right beside them, we need spaces where we can trade bad drawings, eat warm cake, and remember the sheer beauty of being ourselves together.

- Let yourself feel both gratitude and sorrow without demanding that one cancel out the other.
- Check in on the friend who usually organizes everything—caretakers need soft landings too.
- Remember that resting and playing are part of how communities last across seasons, not just weekends.

We hold space for the heavy things precisely so more of us get to step back out into the sun.`,
  },
];

export const STARTER_JOY_NOTES: JoyNote[] = [
  {
    id: 'note-1',
    text: 'Wore my thrifted floral linen shirt to the Indiranagar bakery and the auntie at the counter told me I looked like a sunny Sunday morning. Floating all week.',
    mood: 'Euphoria Moments',
    tint: 'marigold',
    author: 'Sunny in Indiranagar',
    createdAt: '2026-12-08T10:20:00.000Z',
    baseLikes: 19,
    rotation: -1.4,
  },
  {
    id: 'note-2',
    text: 'Finally cooked a whole pot of dal tadka without burning the garlic AND remembered to water my pothos. Tiny domestic victory counts!',
    mood: 'Small Wins',
    tint: 'sage',
    author: 'Anonymous Fern',
    createdAt: '2026-12-07T16:45:00.000Z',
    baseLikes: 12,
    rotation: 1.2,
  },
  {
    id: 'note-3',
    text: 'To the person in the sage overalls reading Ocean Vuong near the Cubbon Park fountain on Saturday—your mushroom tote bag was iconic and I hope your iced coffee was immaculate.',
    mood: 'Missed Connections',
    tint: 'coral',
    author: 'Shy Sketcher',
    createdAt: '2026-12-06T18:10:00.000Z',
    baseLikes: 24,
    rotation: -0.9,
  },
  {
    id: 'note-4',
    text: 'Grateful for my chosen family who turned a BESCOM power cut into a two-hour candlelit karaoke session with a steel spoon as our microphone.',
    mood: 'Gratitude',
    tint: 'lavender',
    author: 'R.',
    createdAt: '2026-12-05T21:00:00.000Z',
    baseLikes: 31,
    rotation: 1.5,
  },
  {
    id: 'note-5',
    text: 'Got my first short haircut at a friendly neighborhood salon in Jayanagar today. Kept catching my reflection in shop windows on the walk home and grinning like an idiot.',
    mood: 'Euphoria Moments',
    tint: 'sky',
    author: 'Noor',
    createdAt: '2026-12-04T14:30:00.000Z',
    baseLikes: 28,
    rotation: -1.6,
  },
  {
    id: 'note-6',
    text: 'Sent the scary text asking an old friend to split filter kaapi after six months of hiding in my shell. They replied in thirty seconds with three exclamation marks.',
    mood: 'Small Wins',
    tint: 'marigold',
    author: 'Gentle Rebel',
    createdAt: '2026-12-03T09:15:00.000Z',
    baseLikes: 16,
    rotation: 0.8,
  },
];

export const FROLIC_IDEAS: FrolicIdea[] = [
  {
    id: 'frolic-1',
    title: 'Chaotic Thrift Accessory Swap + Masala Chai',
    prompt:
      'Thrift-store outfit swap where everyone picks one gloriously chaotic accessory for someone else under ₹200, followed by steaming masala chai on a park bench.',
    vibe: 'Group Picnic',
    energy: 'Chaotic Good',
    budget: 'Under ₹500',
    duration: '2.5 hrs',
    tint: 'coral',
  },
  {
    id: 'frolic-2',
    title: 'Golden Hour Tree-Naming Walk',
    prompt:
      'Take a slow 30-minute walk around your neighborhood without checking your phone, photographing five interesting shadows and inventing dramatic soap-opera names for the oldest rain trees.',
    vibe: 'Solo Reset',
    energy: 'Breezy',
    budget: 'Free',
    duration: '40 mins',
    tint: 'sage',
  },
  {
    id: 'frolic-3',
    title: 'Two-Person Postcard Museum Date',
    prompt:
      'Visit a free local gallery or Lalbagh glasshouse, pick one artwork or plant that reminds you of your date, and write them a tiny postcard explaining why over shared samosas.',
    vibe: 'Two-Person Date',
    energy: 'Breezy',
    budget: 'Under ₹500',
    duration: '2 hrs',
    tint: 'sky',
  },
  {
    id: 'frolic-4',
    title: 'Blanket Fort & Studio Ghibli Soup Night',
    prompt:
      'Drape bedsheets over two chairs, put on the coziest animated film you know by heart, and make a ridiculously loaded pot of ginger-garlic noodle soup while the 4 PM rain taps the glass.',
    vibe: 'Rainy Day Indoors',
    energy: 'Potato',
    budget: 'Under ₹500',
    duration: '2.5 hrs',
    tint: 'lavender',
  },
  {
    id: 'frolic-5',
    title: 'Eight-Page Pocket Zine Jam',
    prompt:
      'Fold one blank A4 sheet into an 8-page mini zine about something wonderfully niche—like "Top 5 Chairs I Have Sat In" or "Ode to Cardamom"—and trade copies with a friend.',
    vibe: 'Zero-Rupee Adventure',
    energy: 'Potato',
    budget: 'Free',
    duration: '45 mins',
    tint: 'marigold',
  },
  {
    id: 'frolic-6',
    title: 'Breezy Fruit Chaat & Poetry Blanket',
    prompt:
      'Everyone brings one seasonal fruit and one poem (written by a favorite poet or scribbled on a receipt). Mix a giant bowl of spiced fruit chaat and read aloud in turns.',
    vibe: 'Group Picnic',
    energy: 'Breezy',
    budget: 'Under ₹500',
    duration: '2 hrs',
    tint: 'sage',
  },
  {
    id: 'frolic-7',
    title: 'Solo Café Main-Character Hour',
    prompt:
      'Order your fanciest pastry or iced filter kaapi, sit by the sunniest window with a real paper book, and pretend you are a beloved eccentric character in an indie film.',
    vibe: 'Solo Reset',
    energy: 'Potato',
    budget: 'Treat Yourself',
    duration: '1.5 hrs',
    tint: 'marigold',
  },
  {
    id: 'frolic-8',
    title: 'Blind Playlist DJ Duel',
    prompt:
      'Sit on the floor with snacks and take turns playing songs for wildly specific prompts: "Theme song for a lesbian raccoon heist" or "Driving into the sunset in a pastel auto-rickshaw."',
    vibe: 'Rainy Day Indoors',
    energy: 'Chaotic Good',
    budget: 'Free',
    duration: '1.5 hrs',
    tint: 'coral',
  },
  {
    id: 'frolic-9',
    title: 'Color-Walk Scavenger Hunt',
    prompt:
      'Pick one queer flag palette before stepping outside and race gently with your date to spot every single shade in doorways, flowers, saris, and murals along the street.',
    vibe: 'Two-Person Date',
    energy: 'Breezy',
    budget: 'Free',
    duration: '1 hr',
    tint: 'lavender',
  },
  {
    id: 'frolic-10',
    title: 'Zero-Rupee Book Lane Time Capsule',
    prompt:
      'Wander into a public library or secondhand book lane, open a random book from the year you were born to page 42, and read the first sentence as your silly fortune for the month.',
    vibe: 'Zero-Rupee Adventure',
    energy: 'Breezy',
    budget: 'Free',
    duration: '1 hr',
    tint: 'sky',
  },
  {
    id: 'frolic-11',
    title: 'PowerPoint Night of Absurd Passions',
    prompt:
      'Gather four friends and give 5-minute slideshows on wonderfully useless topics—like "Ranking Fictional Witches by How Likely They Are to Host a Good Potluck."',
    vibe: 'Group Picnic',
    energy: 'Chaotic Good',
    budget: 'Free',
    duration: '2 hrs',
    tint: 'lavender',
  },
  {
    id: 'frolic-12',
    title: 'Herb & Window-Sill Repotting Party',
    prompt:
      'Buy tiny terracotta pots and mint or basil cuttings, paint little faces on the pots with leftover acrylics, and give each plant an overly formal Victorian title.',
    vibe: 'Two-Person Date',
    energy: 'Breezy',
    budget: 'Under ₹500',
    duration: '1.5 hrs',
    tint: 'sage',
  },
  {
    id: 'frolic-13',
    title: 'Gentle Kitchen Floor Listening Session',
    prompt:
      'Lie on a soft rug with cushions, put on one album from start to finish without skipping a single track, and let yourself stare at the ceiling fan with zero guilt.',
    vibe: 'Solo Reset',
    energy: 'Potato',
    budget: 'Free',
    duration: '50 mins',
    tint: 'sky',
  },
  {
    id: 'frolic-14',
    title: 'Rainy Afternoon Watercolor-on-Scrap-Mail',
    prompt:
      'Turn junk mail envelopes and brown delivery paper into tiny hand-painted greeting cards for friends you haven’t hugged in a while.',
    vibe: 'Rainy Day Indoors',
    energy: 'Potato',
    budget: 'Free',
    duration: '1 hr',
    tint: 'marigold',
  },
  {
    id: 'frolic-15',
    title: 'Sunrise Filter Kaapi & Bakery Crawl',
    prompt:
      'Meet early before the traffic wakes up, split one bun maska and one warm sweet puff at two classic neighborhood bakeries, and rate every tumbler out of ten daisies.',
    vibe: 'Two-Person Date',
    energy: 'Breezy',
    budget: 'Under ₹500',
    duration: '1.5 hrs',
    tint: 'coral',
  },
  {
    id: 'frolic-16',
    title: 'Cloud-Watching & Bad Horoscopes',
    prompt:
      'Spread a sheet on a rooftop or park lawn and invent hyper-specific horoscopes for each other based solely on what the clouds look like.',
    vibe: 'Zero-Rupee Adventure',
    energy: 'Potato',
    budget: 'Free',
    duration: '1 hr',
    tint: 'sky',
  },
  {
    id: 'frolic-17',
    title: 'DIY Mocktail & Garnish Lab',
    prompt:
      'Grab ginger ale, kokum syrup, fresh mint, lime, and fancy ice cubes. Invent signature queer house drinks named after your group chat inside jokes.',
    vibe: 'Rainy Day Indoors',
    energy: 'Breezy',
    budget: 'Treat Yourself',
    duration: '1.5 hrs',
    tint: 'coral',
  },
  {
    id: 'frolic-18',
    title: 'Midnight-Free Daytime Craft Picnic',
    prompt:
      'Bring beads, embroidery floss, or air-dry clay to the park and make ridiculously charming mismatched friendship bracelets or tiny clay frogs.',
    vibe: 'Group Picnic',
    energy: 'Potato',
    budget: 'Under ₹500',
    duration: '2.5 hrs',
    tint: 'marigold',
  },
  {
    id: 'frolic-19',
    title: 'Bookshop Blind-Date Exchange',
    prompt:
      'Give each other a ₹400 budget on Church Street to pick a surprise book for the other person, wrap it in newspaper with three cheeky clues, and swap over gelato.',
    vibe: 'Two-Person Date',
    energy: 'Chaotic Good',
    budget: 'Treat Yourself',
    duration: '2 hrs',
    tint: 'lavender',
  },
  {
    id: 'frolic-20',
    title: 'Wardrobe Runway & Tailor Pin-Up',
    prompt:
      'Put on your most joyful dance playlist, try on pieces from the back of your closet you forgot existed, and style three new gender-euphoric outfits with zero shopping.',
    vibe: 'Solo Reset',
    energy: 'Chaotic Good',
    budget: 'Free',
    duration: '1 hr',
    tint: 'coral',
  },
  {
    id: 'frolic-21',
    title: 'Neighborhood Dog & Cat Census',
    prompt:
      'Stroll three tree-lined lanes with a pocket notebook and log every sleepy dog, dramatic cat, and potted hibiscus you spot, awarding imaginary medals.',
    vibe: 'Zero-Rupee Adventure',
    energy: 'Breezy',
    budget: 'Free',
    duration: '1 hr',
    tint: 'sage',
  },
  {
    id: 'frolic-22',
    title: 'Grand Treat-Yourself Picnic Feast',
    prompt:
      'Pool together for artisan sourdough, fancy dips, strawberries, sparkling lemonade, and a giant bunch of sunflowers—turn an ordinary park afternoon into a painting.',
    vibe: 'Group Picnic',
    energy: 'Breezy',
    budget: 'Treat Yourself',
    duration: '3 hrs',
    tint: 'marigold',
  },
  {
    id: 'frolic-23',
    title: 'Analog Letter-to-Future-Me Evening',
    prompt:
      'Brew herbal tea, write a kind letter to yourself six months from now celebrating everything you survived and everything soft you want to invite in, and seal it with washi tape.',
    vibe: 'Solo Reset',
    energy: 'Potato',
    budget: 'Free',
    duration: '45 mins',
    tint: 'lavender',
  },
  {
    id: 'frolic-24',
    title: 'Indoor Baking Chaos: Ugly Cupcake Edition',
    prompt:
      'Bake a batch of vanilla cupcakes and decorate them with the most unhinged pastel frosting designs imaginable. Best "horribly endearing" cupcake wins the golden spatula.',
    vibe: 'Rainy Day Indoors',
    energy: 'Chaotic Good',
    budget: 'Treat Yourself',
    duration: '2 hrs',
    tint: 'coral',
  },
];

export const GACHAPON_AFFIRMATIONS: Affirmation[] = [
  {
    id: 'aff-1',
    text: 'Your softness is not a flaw in the armor; it is the whole reason people feel safe around you.',
    stickerTag: 'SOFT POWER',
    tint: 'sage',
  },
  {
    id: 'aff-2',
    text: 'You do not have to earn rest by exhausting yourself first. Uncurl your shoulders and sip some water.',
    stickerTag: 'GENTLE REMINDER',
    tint: 'sky',
  },
  {
    id: 'aff-3',
    text: 'Somewhere out there, a future friend is going to be ridiculously relieved that you exist exactly as you are.',
    stickerTag: 'CHOSEN KIN',
    tint: 'marigold',
  },
  {
    id: 'aff-4',
    text: 'Being a little loud, a little awkward, and deeply yourself is actually peak charisma.',
    stickerTag: 'CHARM SPELL',
    tint: 'coral',
  },
  {
    id: 'aff-5',
    text: 'You are allowed to outgrow old versions of yourself without owing anyone a formal press release.',
    stickerTag: 'BLOOMING',
    tint: 'lavender',
  },
  {
    id: 'aff-6',
    text: 'Your queer joy is not frivolous—it is sunlit proof that another way of living is already here.',
    stickerTag: 'SUNLIT PROOF',
    tint: 'marigold',
  },
  {
    id: 'aff-7',
    text: 'Even on potato-energy days, showing up with a kind heart is more than enough.',
    stickerTag: 'COZY PACE',
    tint: 'sage',
  },
  {
    id: 'aff-8',
    text: 'The outfit you are hesitating to wear? Wear it. You look genuinely electric when you dress for your own delight.',
    stickerTag: 'EUPHORIA BOOST',
    tint: 'coral',
  },
  {
    id: 'aff-9',
    text: 'Take credit for the quiet bravery it took to become someone your younger self would hug immediately.',
    stickerTag: 'PROUD OF YOU',
    tint: 'lavender',
  },
  {
    id: 'aff-10',
    text: 'You are not "too much"—you were just standing in rooms with ceilings built too low.',
    stickerTag: 'OPEN SKY',
    tint: 'sky',
  },
  {
    id: 'aff-11',
    text: 'May your filter kaapi stay warm until the last sip and your auto driver always agree to go by meter.',
    stickerTag: 'BLR BLESSING',
    tint: 'marigold',
  },
  {
    id: 'aff-12',
    text: 'Your curiosity, your weird little playlists, and your tenderness make the internet a warmer place.',
    stickerTag: 'RARE GEM',
    tint: 'sage',
  },
  {
    id: 'aff-13',
    text: 'It is completely okay to leave the party early, text "made it home!", and wrap yourself in a blanket.',
    stickerTag: 'INTROVERT CROWN',
    tint: 'lavender',
  },
  {
    id: 'aff-14',
    text: 'You deserve friendships that feel like sitting on a sunny porch—unhurried, honest, and easy to breathe in.',
    stickerTag: 'WARM PORCH',
    tint: 'coral',
  },
];
