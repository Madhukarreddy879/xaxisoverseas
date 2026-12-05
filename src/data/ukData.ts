export { universities, type Intake, type Tier, type University } from './universities';

export const courseStreams = [
  { title: 'Data Science & AI', query: 'Data', blurb: 'Analytics, machine learning & AI master\'s with placement options.' },
  { title: 'Cyber Security & Cloud', query: 'Cyber', blurb: 'NCSC-recognised programmes with strong employer links.' },
  { title: 'MBA & Business', query: 'MBA', blurb: 'One-year MBAs and global management degrees.' },
  { title: 'Project Management', query: 'Management', blurb: 'Accredited routes into UK infrastructure & consulting.' },
  { title: 'Finance & FinTech', query: 'Finance', blurb: 'London-linked finance, banking and fintech pathways.' },
  { title: 'Public Health', query: 'Health', blurb: 'Public health and healthcare management courses.' },
  { title: 'Engineering', query: 'Engineering', blurb: 'Civil, mechanical, automotive & EV specialisations.' },
  { title: 'Law & LLM', query: 'Law', blurb: 'International, commercial and corporate law master\'s.' },
];

export const intakes = [
  { name: 'September', tag: 'Main Intake • Most Popular', featured: true, deadline: 'Apply Dec – Jun', detail: 'Widest course and scholarship choice across Russell Group and modern universities.', pros: ['Maximum course availability', 'Highest scholarship pools', 'Full campus orientation'] },
  { name: 'January', tag: 'Secondary Intake', featured: false, deadline: 'Apply Jul – Nov', detail: 'Ideal for mid-year graduates with wide MOI-friendly and fast-track options.', pros: ['Quicker offer turnaround', 'Smaller class sizes', 'Flexible for fresh graduates'] },
  { name: 'May', tag: 'Spring Intake', featured: false, deadline: 'Apply Jan – Mar', detail: 'Select career-focused universities and programmes if you missed January.', pros: ['Fast admission window', 'Selected business & IT courses', 'Strong backup intake'] },
];

export const services = [
  { title: 'Profile Evaluation & Gap Analysis', desc: 'Free assessment of your academics, backlogs, gaps and goals to map realistic UK options.' },
  { title: 'Course & University Shortlisting', desc: 'A curated shortlist balanced across ambitious, target and safe universities.' },
  { title: 'SOP, LOR & CV Crafting', desc: 'Personalised statements and references that tell your story honestly and strongly.' },
  { title: 'MOI Waiver & Pre-CAS Interview Prep', desc: 'Guidance on English waiver routes and mock credibility interviews with universities.' },
  { title: 'Scholarships & Education Loans', desc: 'Help applying for university scholarships and assistance with leading banks and NBFC lenders.' },
  { title: 'UKVI Financial Documentation', desc: 'Checking the 28-day fund rule, bank statements and loan letters before you file.' },
  { title: 'Student Visa & Biometrics Support', desc: 'Application filing, document checklist and biometrics appointment preparation.' },
  { title: 'Accommodation & Pre-Departure', desc: 'Housing guidance, forex, flights, SIM and a pre-departure briefing before you fly.' },
];

export const processSteps = [
  { title: 'Free Counselling', desc: 'Meet us at our Ameerpet office or online to discuss your goals.' },
  { title: 'Profile & Shortlist', desc: 'We evaluate your profile and shortlist suitable UK universities.' },
  { title: 'Apply & Offer', desc: 'We prepare SOP/LORs, submit applications and track offers.' },
  { title: 'Funds & CAS', desc: 'Pay tuition deposit, clear Pre-CAS checks and receive your CAS.' },
  { title: 'Visa Filing', desc: 'Complete the UK student visa application and VFS biometrics.' },
  { title: 'Fly & Settle', desc: 'Pre-departure briefing, accommodation and UK arrival support.' },
];

export const trustHighlights = [
  { icon: 'compass', title: 'UK-Only Counsellors', desc: 'Dedicated solely to the UK—current on entry criteria, MOI waivers and UKVI rules.' },
  { icon: 'calculator', title: 'Clear Fee & Loan Plan', desc: 'Honest GBP-to-INR budgets, scholarship checks and bank loan guidance upfront.' },
  { icon: 'shield', title: 'Pre-CAS Mock Prep', desc: 'One-on-one credibility interview practice so you answer university calls confidently.' },
  { icon: 'map', title: 'Walk-In Ameerpet Office', desc: 'Meet our team in person at KVR Enclave—2 mins from Ameerpet Metro Station.' },
];

export const faqs = [
  { q: 'Can I study in the UK without IELTS?', a: 'Several UK universities accept a Medium of Instruction (MOI) letter or your English marks in 12th/degree in place of IELTS. Acceptance depends on the university and course, and UKVI may still require an English test or interview in some cases. We check this for each shortlisted university.' },
  { q: 'How much bank balance do I need to show for the UK student visa?', a: 'You must show first-year tuition fee balance (minus any deposit paid) plus living costs for up to 9 months, held for 28 consecutive days ending within 31 days of your visa application. Effective 30 November 2026, official GOV.UK living costs are £1,570/month in London (£14,130 total) and £1,203/month outside London (£10,827 total). Always verify the latest amounts on gov.uk.' },
  { q: 'What is the Graduate Route (post-study work) visa?', a: 'Under official GOV.UK rules, Bachelor\'s and Master\'s graduates applying on or after 1 January 2027 can stay and work in the UK for 18 months (2 years only if applying on or before 31 December 2026). PhD graduates receive 3 years. Always verify current rules on gov.uk.' },
  { q: 'Which intake is best — September or January?', a: 'September offers the widest choice and scholarships. January is a good alternative if you graduate mid-year or need more preparation time. May is available at selected universities.' },
  { q: 'Are study gaps and backlogs accepted?', a: 'Many universities accept gaps of a few years with valid explanation and supporting documents, and some allow a limited number of backlogs. Policies vary, so we assess your profile for free.' },
  { q: 'How much does it cost to study in the UK?', a: 'A one-year master\'s typically costs roughly £15,000 – £30,000+ in tuition plus living costs. In Indian rupees the full first-year budget usually ranges from about ₹25 lakh to ₹45 lakh depending on city and university.' },
  { q: 'Can I work while studying?', a: 'Students on a degree-level course can generally work up to 20 hours per week during term time and full-time during official vacations. Always check your visa conditions.' },
  { q: 'What is the Pre-CAS / credibility interview?', a: 'Some universities hold a short interview to check that you are a genuine student before issuing your CAS. We run mock sessions covering your course, university choice, finances and plans.' },
  { q: 'Do you charge for counselling?', a: 'Initial counselling and profile evaluation are free. Our team will explain any service fees transparently before you begin.' },
  { q: 'Can I get an education loan?', a: 'Yes. We help you prepare documents and approach public and private banks and NBFC lenders for UK education loans, and guide you on the UKVI loan-letter requirements.' },
  { q: 'Do you offer scholarships help?', a: 'Many UK universities give partial tuition scholarships based on academic merit. We identify those you are eligible for and handle the applications.' },
  { q: 'Where is your office?', a: '1st Floor, KVR Enclave, above Bata showroom, beside AAA theatre, Swathi Avenue, Ameerpet, Hyderabad, Telangana 500016. Walk-ins are welcome during office hours.' },
];
