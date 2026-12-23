function shuffle(items) {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export const hearingBank = [
  {
    question: 'Who exactly is in charge of the cloud? I’d like a name.',
    answers: [
      {
        kind: 'truth',
        line: 'Our infrastructure director runs our data centers.',
        headline: 'CEO names infrastructure director. Senate sends subpoena to first LinkedIn result.',
      },
      {
        kind: 'pivot',
        line: 'The real question is who will lead America into the next century.',
        headline: 'Asked who runs the cloud, CEO announces exploratory committee for president.',
      },
      {
        kind: 'clip',
        line: 'At the moment, Senator, a guy named Keith with a pager.',
        headline: 'Nation learns Keith runs the cloud. Keith is at the dentist.',
      },
      {
        kind: 'defer',
        line: 'We’ll circulate an org chart once we locate the original attachment.',
        headline: 'Cloud leadership chart missing. Investigators say it was last seen in the cloud.',
      },
    ],
  },
  {
    question: 'Why did my grandson see my campaign ad 46 times? Is that foreign interference?',
    answers: [
      {
        kind: 'truth',
        line: 'Your campaign bought 46 impressions.',
        headline: 'Foreign interference traced to senator’s own campaign credit card.',
      },
      {
        kind: 'pivot',
        line: 'Every American deserves a chance to hear your message.',
        headline: 'CEO defends grandson’s constitutional right to hear Grandpa 46 times.',
      },
      {
        kind: 'clip',
        line: 'He’s the only person in the district who hasn’t blocked you.',
        headline: 'Last reachable voter in district asks Mom for help blocking Grandpa.',
      },
      {
        kind: 'defer',
        line: 'I’ll have our team contact your campaign’s media buyer.',
        headline: 'Campaign buys 47th ad to find out why grandson saw first 46.',
      },
    ],
  },
  {
    question: 'Can your AI replace a member of this committee?',
    answers: [
      {
        kind: 'truth',
        line: 'It can draft questions. It cannot hold office.',
        headline: 'AI barred from holding office. Staffers quietly move its desk into the hallway.',
      },
      {
        kind: 'pivot',
        line: 'We see a tremendous opportunity to augment human judgment.',
        headline: 'CEO proposes adding human judgment to Congress. Pilot program would start small.',
      },
      {
        kind: 'clip',
        line: 'We’d have to teach it to yield the balance of its time.',
        headline: 'AI yields 14 seconds back to committee. Colleagues already suspicious.',
      },
      {
        kind: 'defer',
        line: 'We’ll run a pilot with the subcommittee on redundancy.',
        headline: 'Subcommittee on Redundancy votes to authorize second identical AI study.',
      },
    ],
  },
  {
    question: 'Your map says I’m six minutes from work. How did you know I wasn’t there?',
    answers: [
      {
        kind: 'truth',
        line: 'You allowed location access and saved this building as work.',
        headline: 'Senator learns who told Big Tech where he works. Requests five minutes alone.',
      },
      {
        kind: 'pivot',
        line: 'We believe in shorter commutes for working families.',
        headline: 'CEO promises shorter commutes. Senator asks if attendance is now mandatory.',
      },
      {
        kind: 'clip',
        line: 'We watched the hearing. Your chair was empty.',
        headline: 'Empty chair caught on C-SPAN. Senator calls for investigation into surveillance.',
      },
      {
        kind: 'defer',
        line: 'I’d like to consult the privacy notice you accepted at 8:03.',
        headline: 'Senator demands privacy hearing over timestamp on privacy agreement.',
      },
    ],
  },
  {
    question: 'Does your app have access to my home Wi-Fi?',
    answers: [
      {
        kind: 'truth',
        line: 'It uses your phone’s internet connection when you’re online.',
        headline: 'App caught using internet. Network cuts to live shot of blinking router.',
      },
      {
        kind: 'pivot',
        line: 'Rural broadband is one of the great challenges of our time.',
        headline: 'Home Wi-Fi question ends with $9 billion rural broadband proposal.',
      },
      {
        kind: 'clip',
        line: 'Not since you changed the password to Password2.',
        headline: 'Senator changes password during live hearing. Experts predict Password3.',
      },
      {
        kind: 'defer',
        line: 'Could you submit the router model for the record?',
        headline: 'Router called to testify. Both sides agree to give it a minute to restart.',
      },
    ],
  },
  {
    question: 'Why is our national chip strategy dependent on a company called Cookies?',
    answers: [
      {
        kind: 'truth',
        line: 'Browser cookies and computer chips are unrelated.',
        headline: 'Cookies cleared of chip shortage. Senate staff asked to return bakery subpoenas.',
      },
      {
        kind: 'pivot',
        line: 'We support a balanced domestic supply chain.',
        headline: 'Bipartisan chip bill now requires half the cookies to be baked in Ohio.',
      },
      {
        kind: 'clip',
        line: 'We’ve been advised to keep both away from the milk lobby.',
        headline: 'Milk lobby refuses to comment until cookies are on the table.',
      },
      {
        kind: 'defer',
        line: 'I’ll refer the matter to Agriculture.',
        headline: 'Agriculture inherits semiconductor policy. First hearing covers the chip harvest.',
      },
    ],
  },
  {
    question: 'If I put my phone in airplane mode, why can I still open the calculator?',
    answers: [
      {
        kind: 'truth',
        line: 'Arithmetic runs on the phone itself.',
        headline: 'Phone does math without internet. Panel asks what else it does behind our backs.',
      },
      {
        kind: 'pivot',
        line: 'We have always supported American aviation.',
        headline: 'CEO backs American aviation. Airline stocks jump on calculator news.',
      },
      {
        kind: 'clip',
        line: 'The calculator has TSA PreCheck.',
        headline: 'Calculator gets TSA PreCheck. Senator still removing shoes.',
      },
      {
        kind: 'defer',
        line: 'Our team will try to reproduce this at cruising altitude.',
        headline: 'Taxpayers fund first-class flight to verify that two plus two is four.',
      },
    ],
  },
  {
    question: 'I clicked “skip ad.” Did you just censor an American small business?',
    answers: [
      {
        kind: 'truth',
        line: 'No. You chose to skip the ad.',
        headline: 'Hearing on censorship ends with senator identifying his own thumb.',
      },
      {
        kind: 'pivot',
        line: 'Small businesses are the backbone of our advertising platform.',
        headline: 'CEO praises small businesses. Hearing resumes after two unskippable ads.',
      },
      {
        kind: 'clip',
        line: 'That was your own reelection spot.',
        headline: 'Senator skips own campaign ad. Opponent requests permission to use the clip.',
      },
      {
        kind: 'defer',
        line: 'I’ll review the footage with our trust and safety team.',
        headline: 'Trust and safety team to review five seconds of footage for six months.',
      },
    ],
  },
  {
    question: 'Why does the algorithm keep showing me videos about fixing a leaking toilet?',
    answers: [
      {
        kind: 'truth',
        line: 'You watched several all the way through.',
        headline: 'Senator watched 19 toilet repairs to the end. Algorithm stands by its work.',
      },
      {
        kind: 'pivot',
        line: 'We’re proud to invest in America’s skilled trades.',
        headline: 'Plumbers learn they’re part of a major tech investment during live testimony.',
      },
      {
        kind: 'clip',
        line: 'Senator, has the leak stopped?',
        headline: 'CEO asks if leak stopped. Senator refuses to discuss an ongoing investigation.',
      },
      {
        kind: 'defer',
        line: 'I can take that question back to our plumbing vertical.',
        headline: 'Big Tech confirms existence of plumbing division. Leak suspected at highest level.',
      },
    ],
  },
  {
    question: 'Can we bring the internet back to America by changing the country in Settings?',
    answers: [
      {
        kind: 'truth',
        line: 'No. The setting changes your regional preferences.',
        headline: 'Senator changes region to United States. Only the date format comes home.',
      },
      {
        kind: 'pivot',
        line: 'American leadership starts with American defaults.',
        headline: 'CEO backs American defaults. Economists ask network to replay that last word.',
      },
      {
        kind: 'clip',
        line: 'Only if you restart the country afterward.',
        headline: 'Nation told to restart. Governors ask who saved the work.',
      },
      {
        kind: 'defer',
        line: 'We’ll include that in the next update to Settings.',
        headline: 'Internet reshoring delayed until next update. America clicks “Remind me tomorrow.”',
      },
    ],
  },
]
const outcomes = {
  // stock, public approval, committee outrage
  truth: [-12, 12, -15],
  pivot: [10, -5, 9],
  clip: [-7, 14, 18],
  defer: [3, -8, -7],
}
export function hearing() {
  return shuffle(hearingBank)
    .slice(0, 5)
    .map(({ question, answers }) => ({
      question,
      answers: shuffle(answers),
    }))
}
export function score(picks) {
  let [stock, approval, outrage] = [50, 50, 35]
  let dodged = 0
  const clamp = (x) => Math.min(100, Math.max(0, x))
  for (const { kind } of picks) {
    const [s, a, o] = outcomes[kind]
    stock = clamp(stock + s)
    approval = clamp(approval + a)
    outrage = clamp(outrage + o)
    dodged += kind !== 'truth'
  }
  // The extremes for five answers are 200 and 475 across all 4^5 strategies.
  const raw = dodged * 60 + stock + approval + 100 - outrage
  const points = clamp(Math.round((100 * (raw - 200)) / 275))
  const title =
    outrage >= 90
      ? 'Subpoena of the year'
      : dodged === 5
        ? 'Master of the non-answer'
        : dodged === 0
          ? 'Suspiciously forthcoming'
          : approval > 70
            ? 'Cable news darling'
            : 'Cleared for a second hearing'
  return { stock, approval, outrage, dodged, points, title }
}

export const scandals = [
  'putting the unsubscribe button behind a subscription',
  'replacing customer support with a bot that recommends calling customer support',
  'training our AI on the company fantasy football chat',
  'adding a mandatory software update to the family toaster',
  'making the printer refuse to scan without cyan ink',
  'accidentally showing people posts from their friends',
  'selling ad space on the low battery warning',
  'having our AI take minutes at a meeting nobody attended',
  'requiring a software update to open the hotel curtains',
  'moving the family photo album into a sponsored slideshow',
  'renaming the same product three times during a single keynote',
  'charging a convenience fee to speak with a human',
]
export const voices = [
  'Founder on a podcast',
  'Corporate counsel',
  'Congressional witness',
  'Notes app apology',
]
export function apology({ issue, voice, legal, blame, jargon }, variant) {
  const first = [
    'When I started this company in a garage, I never imagined I’d be explaining ',
    'Counsel has authorized the following statement regarding ',
    'Chairwoman, thank you for this important question about ',
    'Hey everyone. I’ve been offline for almost nine minutes reflecting on ',
  ][voice]
  const defense = [
    'We did it.',
    'Mistakes were made near us.',
    'We cannot confirm the existence of the thing we just described.',
  ][legal]
  const excuse = [
    'The decision was ours.',
    'A vendor selected by our other vendor is looking into it.',
    'We regret that users discovered this without reading all 94 pages of the updated terms.',
  ][blame]
  const fix = [
    'We’re fixing it.',
    'We’ve assembled a cross-functional response team.',
    'We’re operationalizing a human-centered accountability framework at scale.',
  ][jargon]
  const ending = [
    'We’ll share an update as soon as the news cycle changes.',
    'Our commitment to appearing committed has never been stronger.',
    'We have learned a valuable lesson about taking screenshots.',
    'Please accept six free days of our annual plan. Payment method required.',
  ][variant % 4]
  return first + issue + '.\n\n' + defense + ' ' + excuse + '\n\n' + fix + ' ' + ending
}

export const complaints = [
  {
    label: 'I bought a third air fryer.',
    who: 'Targeted advertising',
    why: 'An ad followed you across six websites. By the seventh, buying it seemed like self-defense.',
    alternate: 'A family of four needs twelve baskets. The math came from the manufacturer.',
    appeal:
      'The jury examined your purchase history and recommends a fourth air fryer. Customers like you also bought tongs.',
  },
  {
    label: 'I slept through my alarm.',
    who: 'Autoplay',
    why: 'The next episode began in five seconds. A full review of your life choices would have taken six.',
    alternate: 'The platform asked if you were still watching at 3 AM. It should have asked your boss.',
    appeal: 'The court asked if you were still watching. You had already fallen asleep on the remote.',
  },
  {
    label: 'My printer hates me.',
    who: 'The smart home',
    why: 'Everything on your network is talking to everything else, except the two devices you just introduced.',
    alternate: 'Your printer appeared online just long enough to recommend a new printer.',
    appeal: 'Your appeal must be submitted in triplicate. The court is out of cyan.',
  },
  {
    label: 'I spent all day in meetings.',
    who: 'The calendar app',
    why: 'It found thirty free minutes and told everybody. Productivity has yet to recover.',
    alternate: 'Declining the first invite triggered a meeting to discuss your availability.',
    appeal: 'We’ve scheduled a two-hour working session to discuss reducing meetings.',
  },
  {
    label: 'My shortcut took an extra hour.',
    who: 'Predictive routing',
    why: 'The secret shortcut was shared with 14,000 other drivers.',
    alternate: 'The app picked the scenic route. It considers a stalled cement truck a landmark.',
    appeal: 'Your appeal is three minutes away. It has been three minutes away for 47 minutes.',
  },
  {
    label: 'I ordered two dinners.',
    who: 'The delivery app',
    why: 'You were nine dollars short of free delivery. The second dinner was practically a savings account.',
    alternate:
      'A push notification called you a valued customer. Nobody else had complimented you today.',
    appeal: 'The panel agrees you saved $3.99. It declines to comment on the additional $26.',
  },
  {
    label: 'I ruined the surprise party.',
    who: 'Cloud sync',
    why: 'The family TV chose a photo of the guest list for its screensaver. The ecosystem worked beautifully.',
    alternate: 'Your doorbell sent the guest of honor six close-ups of the caterer.',
    appeal:
      'Your phone made a highlight reel called “One Year Since the Incident.” It’s playing in the living room.',
  },
  {
    label: 'My feed is entirely raccoons.',
    who: 'The algorithm',
    why: 'You paused on one raccoon video to tie your shoe. We have updated your entire personality.',
    alternate: 'One thumbs-up turned a local trash dispute into a national wildlife documentary.',
    appeal:
      'By appealing a raccoon verdict, you have registered a second interaction with raccoon content.',
  },
  {
    label: 'I forgot my anniversary.',
    who: 'Calendar sync',
    why: 'Your reminder went to an account you last used in college.',
    alternate: 'The event was marked annual on a free trial that lasted one month.',
    appeal: 'The panel has sent flowers. Estimated delivery next anniversary.',
  },
  {
    label: 'I waved at a stranger.',
    who: 'Face recognition',
    why: 'Your phone tagged nine different men as Uncle Dave.',
    alternate: 'The suggested friends list now includes everyone at the bus stop.',
    appeal: 'Uncle Dave has declined to be identified.',
  },
  {
    label: 'I called my boss “Mom.”',
    who: 'Predictive text',
    why: 'You typed “Morning.” Your keyboard had other plans.',
    alternate: 'Your phone ranked recipients by how often they ask where you are.',
    appeal: 'Your boss would like to know if you’re eating enough.',
  },
  {
    label: 'I missed my flight.',
    who: 'Airport Wi-Fi',
    why: 'Your boarding pass was ready. First you had to watch a tourism ad for the city you were leaving.',
    alternate: 'The gate change went to a device already in airplane mode.',
    appeal: 'Your appeal has been routed through Atlanta.',
  },
  {
    label: 'I can’t cancel my gym membership.',
    who: 'The account portal',
    why: 'The cancel button moves farther away every time you reach for it.',
    alternate: 'The app counted six attempts as a workout.',
    appeal: 'You have reached your monthly goal. Membership renewed.',
  },
  {
    label: 'My fridge ordered 40 eggs.',
    who: 'The smart kitchen',
    why: 'A carton blocked the egg camera. Procurement assumed the worst.',
    alternate: 'Your grocery list synced once per family member, including the dog.',
    appeal: 'The fridge has submitted a counterclaim for more shelf space.',
  },
  {
    label: 'I sent a heart to the whole office.',
    who: 'Quick reactions',
    why: 'Love and thumbs-up are six pixels apart. Your thumb is considerably wider.',
    alternate: 'The app interpreted an attempt to clean your screen as a declaration of affection.',
    appeal: 'HR has reacted with a heart.',
  },
  {
    label: 'I lost an argument online.',
    who: 'The reply button',
    why: 'You posted a source. Your opponent posted a GIF of a duck. The crowd has spoken.',
    alternate: 'The algorithm promoted the reply with the most capital letters.',
    appeal: 'The duck has been booked for prime time.',
  },
  {
    label: 'I joined a call in pajamas.',
    who: 'Video defaults',
    why: 'The camera came on before your professional background did.',
    alternate: 'Your avatar had the day off. Management demanded a live appearance.',
    appeal: 'The panel praises your commitment to business casual.',
  },
  {
    label: 'I’m locked out of my account.',
    who: 'Account recovery',
    why: 'The instructions are waiting in the inbox you’re trying to unlock.',
    alternate: 'The code arrived just in time to expire.',
    appeal: 'To appeal this decision, please sign in.',
  },
  {
    label: 'I lost the family group chat.',
    who: 'Notification settings',
    why: 'You muted it for eight hours. In that time the family founded a new one.',
    alternate: 'A photo of a casserole pushed the reunion address 600 messages up.',
    appeal: 'Your aunt has forwarded this verdict to everyone except you.',
  },
  {
    label: 'I forgot how to spell restaurant.',
    who: 'Autocorrect',
    why: 'Your keyboard has been quietly doing the work since 2012.',
    alternate: 'Search accepted four letters and a shrug.',
    appeal: 'The ruling has been sent to a nearby rest area.',
  },
  {
    label: 'I paid for five streaming services.',
    who: 'Exclusive rights',
    why: 'Each quarter of the game was licensed to a different network.',
    alternate: 'The show moved again. Your credit card followed it home.',
    appeal: 'The appeals hearing is available with Premium Plus.',
  },
  {
    label: 'My lawn mower needs a password.',
    who: 'Connected appliances',
    why: 'The grass grew faster than the firmware downloaded.',
    alternate: 'Your mower needs approval from a phone last seen in 2019.',
    appeal: 'The lawn is now eligible for a free trial of the hedge trimmer.',
  },
  {
    label: 'I took 83 pictures of lunch.',
    who: 'Burst mode',
    why: 'The camera treated a stationary sandwich like a hummingbird.',
    alternate: 'Your phone suggested portrait mode. The pickle blinked.',
    appeal: 'The sandwich has requested final cut.',
  },
  {
    label: 'My kid spent $90 on a hat.',
    who: 'In-app purchases',
    why: 'It cost 8,000 gems. Nobody on the panel has a gem-to-dollar calculator.',
    alternate: 'The hat was available for a limited time. Your card was available indefinitely.',
    appeal: 'The hat is now out of season.',
  },
  {
    label: 'My TV won’t let me watch TV.',
    who: 'The home screen',
    why: 'The input menu is buried under six rows of shows you might like.',
    alternate: 'The remote has four streaming buttons and no obvious way back to cable.',
    appeal: 'The panel recommends a documentary about television.',
  },
]

export const assets = [
  ['Daily screen hours', 16, 1095],
  ['Online orders a week', 12, 725],
  ['Connected home devices', 25, 345],
  ['Social accounts', 10, 920],
  ['Political arguments a week', 10, 1429],
]
export function value(answers) {
  const parts = assets.map(([, max, rate], i) => Math.min(max, Math.max(0, answers[i])) * rate)
  return { parts, total: parts.reduce((a, b) => a + b, 0) }
}

export const guests = [
  'Elon Musk',
  'Mark Zuckerberg',
  'Jensen Huang',
  'Tim Cook',
  'Satya Nadella',
  'Sam Altman',
]
export function adjacent(seats, a, b) {
  const gap = Math.abs(seats.indexOf(a) - seats.indexOf(b))
  return gap === 1 || gap === seats.length - 1
}
const surnames = guests.map((name) => name.split(' ').at(-1))

export function dinner() {
  const ids = guests.map((_, i) => i)
  let solution
  // Build the remaining requests around a seating plan that meets both rivalries and alliances.
  do {
    solution = shuffle(ids)
  } while (adjacent(solution, 0, 1) || !adjacent(solution, 2, 5))
  const relative = (guest, offset) => solution[(solution.indexOf(guest) + offset + 6) % 6]
  const tag = relative(1, 1)
  const meeting = relative(4, 1)
  const reflection = relative(3, 3)
  const booth = solution.indexOf(2)
  const rules = [
    {
      guest: 0,
      text: 'No seat next to Zuckerberg. My cage match waiver doesn’t cover the soup course.',
      check: (s) => !adjacent(s, 0, 1),
    },
    {
      guest: 1,
      text: 'Seat me next to ' + surnames[tag] + '. I’ve already tagged us in a photo from tonight.',
      check: (s) => adjacent(s, 1, tag),
    },
    {
      guest: 2,
      text: 'Seat ' + (booth + 1) + ' only. It’s the one with enough cooling for my leather jacket.',
      check: (s) => s[booth] === 2,
    },
    {
      guest: 3,
      text:
        'Put me across from ' +
        surnames[reflection] +
        '. I’m trying to unlock their iPhone with Face ID.',
      check: (s) => Math.abs(s.indexOf(3) - s.indexOf(reflection)) === 3,
    },
    {
      guest: 4,
      text:
        'Next to ' +
        surnames[meeting] +
        ', please. We’re on the same Teams call and I need to tell them they’re muted.',
      check: (s) => adjacent(s, 4, meeting),
    },
    {
      guest: 5,
      text: 'I need to sit next to Huang. When I said “pass the chips,” I meant all of them.',
      check: (s) => adjacent(s, 5, 2),
    },
  ]
  let seats
  do {
    seats = shuffle(ids)
  } while (rules.filter((r) => r.check(seats)).length > 3)
  return { seats, solution, rules }
}

// Each pairing gets a story only when the swap makes them neighbors.
const scoops = [
  [0, 1, 'Musk and Zuckerberg seated together. White House upgrades dress code to business combat.'],
  [2, 5, 'Altman asks Huang for chips. Waiter returns with salsa and a $40 billion invoice.'],
  [0, 2, 'Musk and Huang compare power needs. Lights flicker in Maryland.'],
  [0, 3, 'Cook passes Musk the salt. Analysts predict an Apple Car by Friday.'],
  [0, 4, 'Nadella invites Musk to Teams. Musk asks what it would cost to buy the meeting.'],
  [0, 5, 'Musk and Altman reach historic agreement on who gets the last roll. Lawyers review crumbs.'],
  [1, 2, 'Zuckerberg tries on Huang’s jacket. Avatar upgrade now costs $799.'],
  [
    1,
    3,
    'Cook asks Zuckerberg to pass the butter. Zuckerberg must first request permission to track it.',
  ],
  [1, 4, 'Zuckerberg and Nadella unveil a Teams meeting where your avatar can look busy for you.'],
  [1, 5, 'Altman helps Zuckerberg draft a casual hello. Both men await the other’s reply.'],
  [2, 3, 'Cook and Huang unveil the world’s thinnest chip. Entire bag sold separately.'],
  [2, 4, 'Huang gives Nadella a spare GPU. Teams still takes 40 seconds to open.'],
  [3, 4, 'Cook hands Nadella a dinner roll. Windows cannot open this file type.'],
  [3, 5, 'Cook and Altman demonstrate a smarter Siri. She sets a timer for six people.'],
  [4, 5, 'Nadella and Altman add Copilot to the gravy boat. Nobody can find the pour button.'],
]
const seatNews = [
  'Musk renames his chair X. Everyone still calls it a chair.',
  'Zuckerberg updates his location. Everyone at the table gets a notification.',
  'Huang switches seats. Three analysts raise their price targets.',
  'Cook unveils Chair Pro. Armrests available this fall.',
  'Nadella moves. Outlook asks all six guests to accept the new location.',
  'Altman changes seats. His old seat is now available on the free tier.',
]
export function dinnerNews(before, after, previous = '', move = 0) {
  if (before.every((v, i) => after[i] === v)) return ''
  if (adjacent(before, 0, 1) && !adjacent(after, 0, 1))
    return 'Musk and Zuckerberg separated. Pay-per-view customers demand refunds.'
  const fresh = scoops.filter(([a, b]) => adjacent(after, a, b) && !adjacent(before, a, b))
  if (fresh.some(([a, b]) => a === 0 && b === 1)) return scoops[0][2]
  const stories = fresh.map(([, , headline]) => headline)
  after.forEach((guest, i) => {
    if (before[i] !== guest) stories.push(seatNews[guest])
  })
  // Rotate the lead across eligible stories instead of always using the first pair.
  const options = stories.filter((line) => line !== previous)
  const offset = after.reduce((sum, id, i) => sum + (i + 1) * id, move)
  return options[offset % options.length]
}
