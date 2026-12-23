/* Every fact and most of the words on the site live here. */
export const ME = {
  name: 'Mahbub Hasan Anik',
  role: 'Business Development Officer, ERP team',
  company: 'Brain Station 23',
  email: 'mahbub.anik02@gmail.com',
  linkedin: 'https://www.linkedin.com/in/mahbubhasananik/',
  github: 'https://github.com/hasanmahbuub-netizen',
};

export const NAV = [['Results', 'shops'], ['Projects', 'projects'], ['Services', 'services'], ['Experience', 'experience'], ['Contact', 'contact']];

export const LEAD = {
  headline: '300 shops said yes. Now he gets stuck companies moving.',
  deck: 'Mahbub Hasan Anik learned to sell standing in pet shops. Today he brings ERP to companies that have outgrown Excel.',
  body: [
    'He learned sales watching shop owners decide whether to trust him with their shelf.',
    'Now he follows one order from the sales rep to the invoice and starts where it stalls.',
    'He also builds his own products. Eight of them are in this edition.',
  ],
};

export const STORIES = [
  { id: 'shops', num: '300+', line: 'shops stocked two pet brands they had never sold before', org: 'Kitty Imports' },
  { id: 'stacks', num: '225%', line: 'sales growth, from one distributor to four', org: 'Kutush pet shop' },
  { id: 'classifieds', num: '350+', line: 'students applied to the accelerator he founded', org: 'Qualifie' },
  { id: 'proof', num: 'Today', line: 'ERP for companies that have outgrown Excel', org: 'Brain Station 23' },
];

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
  role: 'Business Development Officer, ERP team', dates: 'August 2026 to today',
  title: 'I read how a company works, then mark it up in red',
  cols: ['Approvals on paper, stock in spreadsheets, answers in one person’s head. Most companies I meet are not badly run. They are badly edited.', 'So I follow one order from the sales rep to the invoice and mark the place where it stalls.', 'It leads to an Odoo setup shaped around how the company really works. Our ERP team has served 50+ clients across more than 22 industries.'],
};

export const LETTERS = [
  { q: 'Can we implement Odoo and still keep Tally?', a: 'Their accountants learned Tally in free workshops years ago. Familiar became convenient, and convenient became habit. Sometimes what you’re replacing isn’t software. It’s a learned behaviour.', from: 'A B2B company in Bangladesh' },
  { q: 'Can we make Odoo look less like Odoo?', a: 'So we redesigned the demo around the people using it. Housekeeping sees dirty rooms first. The front desk sees today’s arrivals. Underneath, it’s still standard Odoo.', from: 'A client in hospitality' },
];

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
  { need: 'Your work lives in Excel, paper and one person’s memory', what: 'ERP that fits', how: 'I map how an order really moves through your company, then bring in the ERP team at Brain Station 23 to build it in Odoo.', first: 'We follow one order from start to finish.' },
  { need: 'You have a good product and too few places selling it', what: 'A route to market', how: 'Distributors, retailers, pricing and outreach, from someone who has knocked on the doors himself.', first: 'You show me who buys today, and who should.' },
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
  { org: 'Brain Station 23', role: 'Business Development Officer, ERP team', dates: 'Aug 2026 to today' },
  { org: 'Iiana International', role: 'Operations and procurement intern', dates: 'Aug 2025 to Jan 2026' },
  { org: 'Qualifie', role: 'Founder and operator', dates: 'Nov 2024 to Aug 2025' },
  { org: 'Kutush pet shop', role: 'Head of Business Development', dates: 'May 2024 to Jan 2026' },
  { org: 'Kitty Imports', role: 'Sales and marketing coordinator', dates: 'Nov 2023 to Jan 2026' },
  { org: 'Memoir Apparels', role: 'Founder', dates: 'Mar 2023 to Jul 2024' },
  { org: 'NSU YES!', role: 'Program and event operations', dates: 'Aug 2022 to Jul 2023' },
];

/* Tomorrow's front page. {co} becomes the visitor's company. */
export const TOMORROW = [
  { pick: 'Work is stuck in Excel and paper', head: '{co} finds the stuck order', deck: 'Approvals that used to wait on a desk now take a phone. Staff ask what else can be fixed.', ask: 'our work is stuck in Excel and paper' },
  { pick: 'Too few places sell our product', head: '{co} is suddenly in every shop', deck: 'New distributors, new shelves. It began with somebody asking the shopkeepers.', ask: 'too few places sell our product' },
  { pick: 'Sales spends its day typing', head: '{co} gives its sales team the day back', deck: 'Assistants now handle the research and follow-ups. People handle the people.', ask: 'our sales team spends its day on research and typing' },
];
