/* Every fact and most of the words on the site live here. */
export const ME = {
  name: 'Mahbub Hasan Anik',
  role: 'Business Development Officer, ERP23',
  company: 'Brain Station 23',
  email: 'mahbub.anik02@gmail.com',
  linkedin: 'https://www.linkedin.com/in/mahbubhasananik/',
  github: 'https://github.com/hasanmahbuub-netizen',
};

export const NAV = [['Brain Station 23', 'bs23'], ['Results', 'shops'], ['Odoo', 'odoo'], ['Projects', 'projects'], ['Experience', 'experience'], ['Contact', 'contact']];

export const LEAD = {
  headline: 'From 300 pet shops to Brain\u00a0Station\u00a023',
  deck: 'Mahbub Hasan Anik learned to sell at shop counters. Now the job is helping companies choose software and AI.',
  body: [
    'Brain Station 23 began in Dhaka with two people in 2006. Today it has more than 950.',
    'Mahbub works in its ERP team, ERP23, learning how each business runs before showing it any software.',
    'Before that came a madrasa, a student startup and years of selling. Eight products of Mahbub’s own are in this edition.',
  ],
};

export const STORIES = [
  { id: 'shops', num: '300+', line: 'shops across the country, one network', org: 'Kitty Imports' },
  { id: 'stacks', num: '225%', line: 'sales growth, from one distributor to four', org: 'Kutush pet shop' },
  { id: 'classifieds', num: '350+', line: 'students applied to a startup accelerator', org: 'Qualifie, founder' },
  { id: 'odoo', num: '19', line: 'Odoo courses finished in three months', org: 'Odoo Learn' },
];

/* Company facts: Brain Station 23's own public ERP23 pitch (PITCH.href). They belong to the company, never to Mahbub. */
export const COMPANY = {
  start: { n: 2, line: 'people started Brain Station 23 in Dhaka in 2006.' },
  middle: 'people, and more kept coming.',
  end: { n: 950, line: 'people work there today. Every dot is one of them.' },
  title: 'This is where I work',
  lede: 'Brain Station 23 builds software for companies around the world, from PayPal, HSBC and Toyota to early-stage startups.',
  facts: [
    ['36+', 'countries with clients'],
    ['6', 'offices: Dhaka, Dubai, Kuala Lumpur, Tokyo, Virginia and Bad Zwischenahn in Germany'],
    ['8', 'business units, from health tech and fintech to ERP'],
    ['3', 'standards behind the work: CMMI level 3, ISO 9001 and ISO 27001'],
  ],
  team: {
    title: 'My team is ERP23',
    text: 'It brings Odoo to companies that have outgrown Excel. It has been doing that since 2016 and is an Odoo Gold Partner.',
    facts: [['50+', 'ERP clients'], ['22+', 'industries'], ['20+', 'ERP experts'], ['15 to 19', 'Odoo versions the team is certified in']],
  },
  job: 'I meet the companies, learn how they work, set up the demo and write the proposal. In November 2026 I was at our stand at the Bangladesh AI Business Summit, talking about who answers for an AI agent’s decisions.',
};
export const PITCH = {
  title: 'Our pitch is a small city', text: '23 slides with the whole company in them: the people, the units, Odoo as one building, and seventeen client stories.',
  href: 'https://claude.ai/artifact/9Kp6TdFZ9zU5JKxRhMiNEq', cta: 'Walk through the city',
};

export const KITTY = {
  role: 'Sales and marketing coordinator, co-launched the brand', dates: 'November 2023 to January 2026',
  title: 'Shops said yes, one at a time',
  cols: [
    'Two pet brands, and no shop had ever stocked them. Buying ads would have been the easy answer.',
    'I went to the shops instead, and learned the margins, the doubts and what actually moved off the shelf.',
    'What was left at the end was a nationwide network with pricing and trade terms that held, and more than ৳30 lakh in sales over 24 months.',
  ],
};
export const KUTUSH = {
  role: 'Joined for social media, Head of Business Development from May 2024', dates: 'January 2024 to January 2026',
  title: 'What sales did when one distributor became four',
  cols: ['One active distributor carried the whole business.', 'I opened new channels and backed them with Meta campaigns.', 'It ended with four active distributors and 225% sales growth: 3.25 papers now for every one before.'],
};
export const QUALIFIE = {
  role: 'Founder', dates: 'November 2024 to August 2025',
  title: 'Students asked for a first chance',
  cols: ['Brands needed talent. Students needed somewhere to start. I founded an accelerator to introduce them.', 'I led a team of more than 15, with 8+ university clubs and 16 industry mentors.', 'More than 350 applied, 9 brand partners joined the pilot, and The Business Standard wrote about it.'],
};

/* The proofreading section. Plain strings stay; { cut, put } is struck out in red and corrected by hand. */
export const PROOF = [
  'The sales rep ', { cut: 'phones in', put: 'enters' }, ' the order. ',
  'The price ', { cut: 'is in somebody’s Excel file', put: 'is already there' }, '. ',
  'The approval ', { cut: 'waits on a desk', put: 'takes a phone' }, '. ',
  'The stock ', { cut: 'is whatever the storekeeper remembers', put: 'is on the screen' }, '. ',
  'The invoice goes out ', { cut: 'when everyone has been asked', put: 'from the same order' }, '.',
];
export const BS23 = {
  role: 'Business Development Officer, ERP23', dates: 'August 2026 to today',
  title: 'I read how a company works, then mark it up in red',
  cols: ['Approvals on paper, stock in spreadsheets, answers in one person’s head. Most companies I meet are not badly run. They are badly edited.', 'So I follow one order from the sales rep to the invoice and mark the place where it stalls.', 'Then I show that same order running in Odoo. If it would help, the ERP23 team builds it.'],
};

export const LETTERS = [
  { q: 'Can we implement Odoo and still keep Tally?', a: 'Their accountants learned Tally in free workshops years ago. Familiar became convenient, and convenient became habit. Sometimes what you’re replacing isn’t software. It’s a learned behaviour.', from: 'A B2B company in Bangladesh' },
  { q: 'If we implement an ERP, won’t our actual tax liability become visible?', a: 'I had answers ready for cost, training and time. This one caught me off guard. An ERP saves work, and it also puts a clearer picture of the business in front of everyone. Selling technology means understanding how that feels from the other side of the table.', from: 'A prospect, December 2026' },
  { q: 'Can we make Odoo look less like Odoo?', a: 'So we redesigned the demo around the people using it. Housekeeping sees dirty rooms first. The front desk sees today’s arrivals. Underneath, it’s still standard Odoo.', from: 'A client in hospitality' },
];

/* The crossword. Hours are the course lengths shown on Odoo Learn. x, y, across: where the word sits in the 13 by 10 grid. */
export const ODOO = {
  title: 'Nearly 100 hours of Odoo, in one crossword',
  cols: [
    'I began with the training videos, one app at a time. After CRM I could tell you what every button does. I couldn’t tell you why a company would pay for it.',
    'So I followed a single order instead, from the sales rep to the invoice, to see where it stalls and who feels it. The clues below run in that order.',
    'I have finished 19 courses, including Masterclass Accounting 19. I also keep Odoo 20 running on my own laptop, to follow an order all the way into the books.',
  ],
  words: [
    { w: 'WEBSITE', x: 2, y: 8, across: true, clue: 'Where a customer can place the order without calling anyone', note: 'Website and eCommerce, 3 hour course' },
    { w: 'CRM', x: 10, y: 8, across: true, clue: 'Where a stranger becomes a customer', note: 'CRM, 3 hour course' },
    { w: 'SALES', x: 5, y: 4, across: false, clue: 'Turns the quotation into an order' },
    { w: 'INVENTORY', x: 11, y: 1, across: false, clue: 'Knows what is on the shelf, and on which shelf', note: 'Inventory, 5 hour course' },
    { w: 'PURCHASE', x: 1, y: 0, across: false, clue: 'Buys what the shelf is missing' },
    { w: 'MANUFACTURING', x: 0, y: 5, across: true, clue: 'Makes what nobody sells' },
    { w: 'POS', x: 1, y: 0, across: true, clue: 'The same order, taken at a shop counter' },
    { w: 'ACCOUNTING', x: 3, y: 2, across: true, clue: 'Where the order finally becomes money', note: 'Accounting and Invoicing, 4 hour course, then the masterclass' },
  ],
};

export const PERSON = {
  title: 'Twelve years in a madrasa, then the market',
  cols: [
    'I spent twelve years in a madrasa before moving into mainstream education and studying marketing at North South University. Most of what I know about business came from real problems.',
    'I founded Qualifie, sold for two pet brands, worked on government tenders and organised events. In 2025 I stepped down as Qualifie’s CEO.',
    'Along the way I taught myself to work with AI and modern development tools, and shipped products of my own. I still build after work. It keeps me close to what I talk about all day.',
  ],
};

export const PROJECTS = [
  { name: 'Meek', kind: 'Islamic learning', line: 'Islamic learning built for depth, not screen time.', more: 'Feedback on Quran recitation, fiqh guidance and tafsir in one calm place. Most apps compete for your attention. This one is built to make you more thoughtful.', pic: 'meek', href: 'https://joinmeek.vercel.app', cta: 'Visit Meek' },
  { name: 'KUMO', kind: 'Online shop', line: 'A shop for a friend’s handmade crochet plushies.', more: 'Most shop templates bury the craft. This one puts it on display, with a 3D squeeze so you can feel how soft a plushie is before you buy it.', pic: 'kumoo', href: 'https://kumooshop.vercel.app', cta: 'Visit KUMO' },
  { name: 'Bishod', kind: 'Finance', line: 'Compares Bangladeshi banks side by side.', more: 'Real rates and real fees for loans, cards and savings, so people can choose a bank without the sales talk.', pic: 'bishod', href: 'https://bishod.lovable.app', cta: 'Visit Bishod' },
  { name: 'Khao San', kind: 'Restaurant', line: 'Bangkok street food, dressed up for Dhaka.', more: 'A proposed website for a Thai restaurant, with an interactive menu, table reservations and digital gift cards.', pic: 'khao_san', href: 'https://khao-san.vercel.app', cta: 'Visit Khao San' },
  { name: 'Lead Agent', kind: 'AI for sales', line: 'An AI agent that finds and scores B2B leads.', more: 'It finds companies, looks up who makes the decisions, scores each lead and flags the ones worth a call. Built with OpenRouter and Supabase.', pic: 'agent', href: 'https://github.com/hasanmahbuub-netizen/Agent', cta: 'See the code' },
  { name: 'Work OS', kind: 'AI for sales', line: 'The assistant that plans my sales day.', more: 'Every morning it briefs me on priorities and meetings, finds prospects and drafts how to approach them. I built it by connecting Claude and Notion, with no separate backend.', pic: 'workos', href: 'https://www.linkedin.com/in/mahbubhasananik/recent-activity/all/', cta: 'Read about it on LinkedIn' },
  { name: 'Pipeline', kind: 'Data', line: 'Six months of messy data, straightened out.', more: 'For Shuttle BD, I used Python and Playwright to collect B2B leads automatically, then turned six months of tangled rental records into something the team could act on.', pic: 'pipeline', href: 'https://github.com/hasanmahbuub-netizen/Data-automation', cta: 'See the code' },
  { name: 'Hustl', kind: 'Careers', line: 'Internships, jobs and scholarships in one place.', more: 'Students miss opportunities they never hear about. Hustl gathers internships, competitions, jobs and scholarships so they can stop searching and start applying.', pic: 'hustl' /* add back when the domain works: href: 'https://hustl.now', cta: 'Visit Hustl' */ },
];

export const SERVICES = [
  { need: 'Your work lives in Excel, paper and one person’s memory', what: 'ERP that fits', how: 'I map how an order really moves through your company, show it working in Odoo, and bring in the ERP23 team to build it.', first: 'We follow one order from start to finish.' },
  { need: 'Your product reaches shops, but you can’t see what happens there', what: 'Sales in the field', how: 'ERP23 also has a sales product for distribution teams. I sell it, and I have been the person at the counter asking for the order.', first: 'You show me how one shop orders today.' },
  { need: 'Your sales team spends its day on research and typing', what: 'AI for sales teams', how: 'Assistants that find leads, prepare calls and handle follow-ups, with a person still making the decisions.', first: 'We list what your team repeats every week.' },
];

export const RULES = [
  ['Solve real problems only', 'I build things because I have had the problem, or watched someone else suffer through it.'],
  ['Build systems, not jobs', 'If I am the only one who can make it work, it is not a business. It is a job.'],
  ['Measure revenue, not vanity', 'Reach is comforting. The question is whether anybody bought.'],
  ['Move fast, never break trust', 'One broken promise to a retailer takes months to earn back.'],
];

/* Newest first. */
export const JOBS = [
  { org: 'Brain Station 23', role: 'Business Development Officer, ERP23', dates: 'Aug 2026 to today' },
  { org: 'Iiana International', role: 'Operations and procurement intern', dates: 'Aug 2025 to Jan 2026' },
  { org: 'Qualifie', role: 'Founder and operator', dates: 'Nov 2024 to Aug 2025' },
  { org: 'Kutush pet shop', role: 'Social media manager, then Head of Business Development', dates: 'Jan 2024 to Jan 2026' },
  { org: 'Kitty Imports', role: 'Sales and marketing coordinator', dates: 'Nov 2023 to Jan 2026' },
  { org: 'Memoir Apparels', role: 'Founder', dates: 'Mar 2023 to Jul 2024' },
  { org: 'Events', role: 'Operations for Tickify, TEDx NSU and others', dates: '2022 to 2025' },
  { org: 'NSU YES!', role: 'Program and event operations', dates: 'Aug 2022 to Jul 2023' },
];

export const ALSO = [
  ['Guest lecturer', 'MKT 330 Digital Marketing, North South University: two sessions on AI in marketing'],
  ['Millennium Fellow 2025', 'United Nations Academic Impact and MCN, for a project on responsible pet care'],
  ['Education', 'Marketing, North South University'],
];

/* Tomorrow's front page. {co} becomes the visitor's company. */
export const TOMORROW = [
  { pick: 'Work is stuck in Excel and paper', head: '{co} finds the stuck order', deck: 'Approvals that used to wait on a desk now take a phone. Staff ask what else can be fixed.', ask: 'our work is stuck in Excel and paper' },
  { pick: 'Too few places sell our product', head: '{co} is suddenly in every shop', deck: 'New distributors, new shelves. It began with somebody asking the shopkeepers.', ask: 'too few places sell our product' },
  { pick: 'Sales spends its day typing', head: '{co} gives its sales team the day back', deck: 'Assistants now handle the research and follow-ups. People handle the people.', ask: 'our sales team spends its day on research and typing' },
];
