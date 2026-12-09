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
    swatch: '#9FD3B4',
  },
  marigold: {
    bg: '#FDF3D7',
    ink: '#6E5010',
    border: 'rgba(110, 80, 16, 0.15)',
    label: 'Butter Marigold',
    swatch: '#F7D486',
  },
  coral: {
    bg: '#FCE8EA',
    ink: '#7D2E3B',
    border: 'rgba(125, 46, 59, 0.14)',
    label: 'Coral Blush',
    swatch: '#F29CA3',
  },
  sky: {
    bg: '#EAEFFD',
    ink: '#2D3E75',
    border: 'rgba(45, 62, 117, 0.14)',
    label: 'Periwinkle Sky',
    swatch: '#9EC5EB',
  },
  lavender: {
    bg: '#F1EAFC',
    ink: '#4B3073',
    border: 'rgba(75, 48, 115, 0.14)',
    label: 'Lavender Mist',
    swatch: '#C5B0E6',
  },
};

export const FLAG_PALETTES: FlagPalette[] = [
  {
    id: 'sunlit-pride',
    name: 'Sunlit Pride',
    shortName: 'Sunlit Pride',
    colors: [
      { name: 'Coral', hex: '#F29CA3' },
      { name: 'Marigold', hex: '#F7D486' },
      { name: 'Sage', hex: '#9FD3B4' },
      { name: 'Sky', hex: '#9EC5EB' },
      { name: 'Lavender', hex: '#C5B0E6' },
    ],
    ribbonStops: ['#F29CA3', '#F7D486', '#9FD3B4', '#9EC5EB', '#C5B0E6'],
    washColors: [
      'rgba(242, 156, 163, 0.24)',
      'rgba(247, 212, 134, 0.28)',
      'rgba(159, 211, 180, 0.24)',
    ],
    accentBg: '#E7F2EA',
    accentInk: '#254D32',
    history:
      'Inspired by Gilbert Baker’s 1978 rainbow banner, softened into sunlit picnic hues. A gentle nod to warmth, healing, nature, serenity, and queer spirit.',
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
    ribbonStops: ['#EB9C86', '#F6C7A6', '#FFFDF9', '#E8A2BE', '#C280A5'],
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
    ribbonStops: ['#A4D4F2', '#F5B8CA', '#FFFFFF', '#F5B8CA', '#A4D4F2'],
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
    ribbonStops: ['#E69EBD', '#E69EBD', '#C1ACE3', '#9BB9EA', '#9BB9EA'],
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
    ribbonStops: ['#F6E39C', '#FFFDF9', '#C7B2E6', '#9C88B8', '#4A3F52'],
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
    ribbonStops: ['#A6D4B6', '#D8DCE0', '#FFFDF9', '#C7B4E3', '#5C4B66'],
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
    id: 'hangout-sketchbook-chai',
    title: 'Sunday Sketchbook & Chai Picnic',
    dateSticker: 'SUN · 14 DEC',
    dateTime: 'Sunday, Dec 14 · 3:30 PM – 6:30 PM',
    host: 'Meera & Dev',
    location: 'Cubbon Park Bandstand Lawn',
    format: 'In-Person Park',
    accessibilityNotes: [
      'Step-free grass & paved path access',
      'Quiet drawing blanket set aside',
      'Sober-friendly & dog-welcome',
    ],
    vibes: ['Outdoors & Picnics', 'Low-Sensory / Quiet'],
    description:
      'Bring whatever you like to doodle on—watercolors, sticker journals, knitting, or just a thermos and sunglasses. Zero skill required; bad drawings of park squirrels are actively cheered on.',
    baseAttendees: 14,
    potluckItems: [
      { id: 'pot-1', item: 'Ginger cardamom chai flask' },
      { id: 'pot-2', item: 'Two checkered picnic mats' },
      { id: 'pot-3', item: 'Spare colored pencils & tape' },
    ],
    tint: 'sage',
    createdAt: '2026-12-01T09:00:00.000Z',
  },
  {
    id: 'hangout-board-games',
    title: 'Chaotic Board Games & Homemade Snacks Night',
    dateSticker: 'WED · 17 DEC',
    dateTime: 'Wednesday, Dec 17 · 6:30 PM – 9:45 PM',
    host: 'Tara',
    location: 'Indiranagar Sunroom Studio',
    format: 'Community Living Room',
    accessibilityNotes: [
      'Ground-floor entry',
      'Rules explained gently before round one',
      'Take-a-breather balcony chair available',
    ],
    vibes: ['Board Games & Crafts'],
    description:
      'Friendly betrayal over Codenames, Wavelength, Wingspan, and suspiciously competitive UNO. Come solo or with a pal—we shuffle tables every hour so nobody is stuck on the sidelines.',
    baseAttendees: 11,
    potluckItems: [
      { id: 'pot-4', item: 'Codenames + Dixit decks' },
      { id: 'pot-5', item: 'Spiced roasted makhana' },
    ],
    tint: 'marigold',
    createdAt: '2026-12-02T11:30:00.000Z',
  },
  {
    id: 'hangout-silent-book-club',
    title: 'Silent Queer Book Club + 20-Minute Yapping Session',
    dateSticker: 'SAT · 20 DEC',
    dateTime: 'Saturday, Dec 20 · 10:30 AM – 12:30 PM',
    host: 'Aanya',
    location: 'Banyan Corner Cozy Café',
    format: 'Cozy Café',
    accessibilityNotes: [
      'Soft acoustic playlist only',
      'Optional pronoun stickers at the table',
      'Zero obligation to speak during yapping',
    ],
    vibes: ['Books & Poetry', 'Low-Sensory / Quiet'],
    description:
      'Read whatever is currently on your nightstand—comics, poetry, sci-fi, or a fanfic printout—for a peaceful 50 minutes beside friendly strangers, then swap book recs over filter coffee.',
    baseAttendees: 9,
    potluckItems: [
      { id: 'pot-6', item: 'Mini zine bookmark stack' },
      { id: 'pot-7', item: 'Two queer poetry paperbacks to lend' },
    ],
    tint: 'lavender',
    createdAt: '2026-12-03T15:00:00.000Z',
  },
  {
    id: 'hangout-stargazing-playlist',
    title: 'Late-Evening Stargazing & Playlist Swap',
    dateSticker: 'FRI · 26 DEC',
    dateTime: 'Friday, Dec 26 · 7:30 PM – 10:00 PM',
    host: 'Rohan & Sam',
    location: 'Terrace Garden, Koramangala 4th Block',
    format: 'Rooftop / Terrace',
    accessibilityNotes: [
      'Lift access up to 4th floor + 4 steps',
      'Extra shawls & cushions provided',
      'Sober-friendly evening',
    ],
    vibes: ['Chai & Walks', 'Outdoors & Picnics'],
    description:
      'Bring two songs that feel like a warm summer evening and add them to our collaborative speaker queue while we spot Orion, sip hot cocoa, and trade stories about the best year we haven’t had yet.',
    baseAttendees: 16,
    potluckItems: [
      { id: 'pot-8', item: 'Portable Bluetooth speaker' },
      { id: 'pot-9', item: 'Cinnamon hot chocolate pot' },
    ],
    tint: 'sky',
    createdAt: '2026-12-04T18:00:00.000Z',
  },
];

export const STARTER_ARTICLES: ZineArticle[] = [
  {
    id: 'article-unstructured-joy',
    title: 'In Defense of Unstructured Queer Joy',
    subtitle: 'Why some of our truest community memories happen on crooked picnic blankets with zero agenda.',
    author: 'Nisha K.',
    category: 'Queer Joy',
    readTime: '4 min read',
    publishedDate: 'December 2026',
    pullQuote:
      'Joy does not need a velvet rope, a dress code, or a curated hashtag to count as history.',
    tint: 'coral',
    illustration: 'meadow-sun',
    baseWarmHearts: 38,
    baseNeededThis: 21,
    bodyMarkdown: `For a long time, I thought queer community only existed in two modes: intense organizing meetings held under fluorescent tube lights, or loud midnight dance floors where you had to shout your pronouns over a bassline. Both of those spaces saved my life in different seasons. Yet somewhere in my mid-twenties, I began craving a third tempo—something bathed in four o’clock sunlight, where nobody had to prove how cool or how exhausted they were.

It started almost by accident. Four of us met under a rain tree with a dented steel flask of ginger chai, a half-finished crossword puzzle, and a single packet of salted biscuits. No one pitched a startup. Nobody drafted a manifesto. We spent forty-five minutes debating which neighborhood cat had the strongest bisexual aura, traded paperback recommendations, and watched an overly ambitious crow steal a samosa crust.

## The Gentle Power of Nowhere to Be

When your days are spent translating yourself for workplaces, landlords, or family group chats, unstructured leisure becomes a kind of medicine. There is a subtle nervous-system exhale that happens when you sit beside people who do not require a footnote before you laugh. You do not need to optimize a Sunday afternoon. You only need to arrive as you are—sleepy, overdressed, shy, or mid-haircut—and let the hours stretch.

> Joy does not need a velvet rope, a dress code, or a curated hashtag to count as history.

## Making Room for Small Rituals

Slow hangouts scale in surprisingly tender ways. A sketchbook picnic turns into a monthly sticker swap. A shared playlist turns into a carpool to the botanical garden. When we treat playfulness as a real community practice rather than an afterthought, people who never felt at home in nightlife finally find a front porch waiting for them.

- Invite one acquaintance you only ever talk to in replies.
- Keep the gathering under three hours so introverts can leave happily without sneaking out.
- Bring one extra snack or blanket—generosity is the easiest icebreaker on earth.

Next Sunday, leave the itinerary at home. Pack a mat, a thermos, and your favorite weird hat. The sunlit meadow is already open.`,
  },
  {
    id: 'article-introvert-hangouts',
    title: 'A Field Guide to Hosting Hangouts Where Introverts Actually Feel Safe',
    subtitle: 'Tiny logistical kindnesses that turn anxious arrivals into easy, lingering conversations.',
    author: 'Samira & Jo',
    category: 'Slow Living',
    readTime: '5 min read',
    publishedDate: 'November 2026',
    pullQuote:
      'Clarity is hospitality. Telling someone where the bathroom is and what the lighting feels like lowers the door threshold by half.',
    tint: 'sage',
    illustration: 'quiet-teacup',
    baseWarmHearts: 44,
    baseNeededThis: 33,
    bodyMarkdown: `Every host knows the tiny flutter of hoping people feel welcome, yet most event invitations accidentally leave out the exact details anxious guests quietly scan for. Will I have to make small talk while holding a drink? Can I step outside if the room gets loud? Is it weird if I show up alone ten minutes late?

Over the last two years of hosting park picnics, craft nights, and silent reading mornings, we learned that warm spaces rarely happen by chance. They are built out of small, transparent promises kept before anyone even puts on their shoes.

## Write the Arrival Script Out Loud

The hardest ninety seconds of any gathering are walking up to a group of strangers. Solve that moment directly in your event note: describe the exact landmark ("look for the mustard-yellow tote bag near the stone bench"), name who will greet newcomers, and offer a low-stakes first task like pouring yourself a cup of tea or choosing a name sticker.

> Clarity is hospitality. Telling someone where the bathroom is and what the lighting feels like lowers the door threshold by half.

## Give People Something to Do With Their Hands

Pure mingling puts all the pressure on eye contact and clever banter. Parallel play changes everything. Put out blank postcards and colored pencils, a jigsaw puzzle, origami paper, or a potluck snack table that needs arranging. Suddenly, two shy folks can trade a marker, compliment a doodle, and slip into a real conversation without ever enduring an awkward elevator pitch.

## Normalize the Soft Exit

- Build a dedicated quiet corner with cushions and zero obligation to socialize.
- Post clear start and end times, and celebrate the Irish goodbye—leaving while your battery is still at thirty percent means you will actually want to come back next month.
- Include honest accessibility notes every single time: steps, seating, noise level, and whether the gathering is sober-friendly.

When we host with tenderness for the quietest person in the room, everyone ends up breathing a little deeper.`,
  },
  {
    id: 'article-playfulness-radical',
    title: 'Why Playfulness Is a Quietly Radical Act',
    subtitle: 'Sticker swaps, chaotic trivia, and reclaiming our right to be delightfully silly together.',
    author: 'Kavi V.',
    category: 'Creative Mischief',
    readTime: '4 min read',
    publishedDate: 'November 2026',
    pullQuote:
      'Silliness is not the opposite of seriousness—it is proof that we still own our imagination.',
    tint: 'marigold',
    illustration: 'paper-kites',
    baseWarmHearts: 29,
    baseNeededThis: 19,
    bodyMarkdown: `Somewhere between high school and filing our first tax return, many of us absorb the rumor that adulthood means retiring our weird little hobbies unless we can monetize them. For queer folks, the pressure can feel doubly sharp: we are often asked to be endlessly articulate, endlessly resilient, and perpetually composed just to earn basic dignity.

Yet look at any corner where queer people gather on their own terms and you will find mischief blooming through the cracks. Hand-lettered zines stapled crookedly at midnight. Elaborate PowerPoint nights ranking fictional frogs. Thrift-store outfit challenges where a neon scarf becomes high couture for forty-five glorious minutes.

## Rehearsing a Lighter World

Play is not escapism; it is rehearsal. When you let yourself be gloriously mediocre at badminton, or laugh until your ribs ache over a board game bluff, you practice taking up space without shrinking yourself. You remember that your body is not just a site of debate or productivity—it is an instrument for delight, curiosity, and connection.

> Silliness is not the opposite of seriousness—it is proof that we still own our imagination.

## Low-Budget Mischief Starter Pack

You do not need a grand budget to invite creative play back into your week. Some of our favorite frolics cost less than a single bus ticket:

- Host a ten-minute bad-poetry slam where every line must include the name of a kitchen appliance.
- Trade disposable-camera style photo prompts on a neighborhood walk—hunt for the roundest cloud, the oldest painted shop sign, and the sleepiest street dog.
- Make tiny compliment zines out of a single folded sheet of printer paper and leave them for friends at the next hangout.

Keep your serious convictions close, yes—and right next to them, keep a pocket full of stickers and a willingness to look delightfully ridiculous.`,
  },
];

export const STARTER_JOY_NOTES: JoyNote[] = [
  {
    id: 'note-1',
    text: 'Wore my thrifted floral linen shirt to the neighborhood bakery and the auntie at the counter told me I looked like a sunny Sunday morning. Floating all week.',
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
    text: 'To the person in the sage overalls reading Ocean Vuong near the park fountain on Saturday—your mushroom tote bag was iconic and I hope your iced coffee was immaculate.',
    mood: 'Missed Connections',
    tint: 'coral',
    author: 'Shy Sketcher',
    createdAt: '2026-12-06T18:10:00.000Z',
    baseLikes: 24,
    rotation: -0.9,
  },
  {
    id: 'note-4',
    text: 'Grateful for my chosen family who turned a power cut into a two-hour candlelit karaoke session with a steel spoon as our microphone.',
    mood: 'Gratitude',
    tint: 'lavender',
    author: 'R.',
    createdAt: '2026-12-05T21:00:00.000Z',
    baseLikes: 31,
    rotation: 1.5,
  },
  {
    id: 'note-5',
    text: 'Got my first short haircut at a friendly neighborhood salon today. Kept catching my reflection in shop windows on the walk home and grinning like an idiot.',
    mood: 'Euphoria Moments',
    tint: 'sky',
    author: 'Noor',
    createdAt: '2026-12-04T14:30:00.000Z',
    baseLikes: 28,
    rotation: -1.6,
  },
  {
    id: 'note-6',
    text: 'Sent the scary text asking an old friend to get filter coffee after six months of hiding in my shell. They replied in thirty seconds with three exclamation marks.',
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
      'Take a slow 30-minute walk around your neighborhood without checking your phone, photographing five interesting shadows and inventing dramatic soap-opera names for the oldest trees.',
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
      'Visit a free local gallery or botanical garden, pick one artwork or plant that reminds you of your date, and write them a tiny postcard explaining why over shared samosas.',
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
      'Drape bedsheets over two chairs, put on the coziest animated film you know by heart, and make a ridiculously loaded pot of ginger-garlic noodle soup while the rain taps the glass.',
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
      'Order your fanciest pastry or iced drink, sit by the sunniest window with a real paper book, and pretend you are a beloved eccentric character in an indie film.',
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
    title: 'Zero-Rupee Public Library Time Capsule',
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
    title: 'Sunrise Filter Coffee & Bakery Crawl',
    prompt:
      'Meet early before the city wakes up, split one bun maska and one warm sweet puff at two classic neighborhood bakeries, and rate every cup of coffee out of ten daisies.',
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
      'Give each other a ₹400 budget in an indie bookshop to pick a surprise book for the other person, wrap it in newspaper with three cheeky clues, and swap over gelato.',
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
      'Stroll three unfamiliar lanes with a pocket notebook and log every sleepy dog, dramatic cat, and potted hibiscus you spot, awarding imaginary medals.',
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
      'Pool together for artisan sourdough, fancy dips, strawberries, sparkling lemonade, and a giant bunch of sunflowers—turn an ordinary park Tuesday into a painting.',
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
    text: 'May your chai always stay warm until the last sip and your playlists always hit the right mood.',
    stickerTag: 'TINY BLESSING',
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
