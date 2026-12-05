export type Tier = 'Russell Group' | 'London' | 'Career-Focused';
export type Intake = 'Sep' | 'Jan' | 'May';

export interface University {
  name: string;
  city: string;
  tier: Tier;
  intakes: Intake[];
  moi: boolean;
  tuition: string; // indicative yearly postgraduate fees
  scholarship: string;
  courses: string[];
}

// Fees and scholarships are indicative; always confirm with the university and X-Axis counsellor.
export const universities: University[] = [
  { name: 'University of Manchester', city: 'Manchester', tier: 'Russell Group', intakes: ['Sep'], moi: false, tuition: '£27,000 – £35,000', scholarship: 'Merit awards on selected courses', courses: ['Data Science', 'Engineering', 'Management'] },
  { name: 'University of Birmingham', city: 'Birmingham', tier: 'Russell Group', intakes: ['Sep', 'Jan'], moi: false, tuition: '£26,000 – £32,000', scholarship: 'Up to £5,000 (Global Masters)', courses: ['Computer Science', 'Finance', 'Civil Engineering'] },
  { name: 'University of Leeds', city: 'Leeds', tier: 'Russell Group', intakes: ['Sep'], moi: false, tuition: '£26,000 – £33,000', scholarship: 'Selected merit scholarships', courses: ['Business Analytics', 'Mechanical Engineering', 'Public Health'] },
  { name: 'University of Glasgow', city: 'Glasgow', tier: 'Russell Group', intakes: ['Sep'], moi: false, tuition: '£25,000 – £30,000', scholarship: 'Up to £10,000 (Global Leader)', courses: ['Cyber Security', 'Accounting & Finance', 'Law'] },
  { name: 'University of Sheffield', city: 'Sheffield', tier: 'Russell Group', intakes: ['Sep'], moi: false, tuition: '£25,000 – £31,000', scholarship: 'Merit awards available', courses: ['Data Science', 'Mechanical Engineering', 'Management'] },
  { name: 'University of Nottingham', city: 'Nottingham', tier: 'Russell Group', intakes: ['Sep'], moi: false, tuition: '£26,000 – £33,000', scholarship: 'Selected merit scholarships', courses: ['Computer Science', 'Finance', 'Engineering'] },
  { name: 'Queen Mary University of London', city: 'London', tier: 'Russell Group', intakes: ['Sep'], moi: false, tuition: '£27,000 – £34,000', scholarship: 'Merit awards on selected courses', courses: ['Artificial Intelligence', 'Banking & Finance', 'Law'] },
  { name: 'Cardiff University', city: 'Cardiff', tier: 'Russell Group', intakes: ['Sep'], moi: false, tuition: '£23,000 – £28,000', scholarship: 'Up to £2,500 – £5,000', courses: ['Computing', 'Business', 'Civil Engineering'] },
  { name: 'University of Westminster', city: 'London', tier: 'London', intakes: ['Sep', 'Jan'], moi: true, tuition: '£16,000 – £19,000', scholarship: 'Up to £3,000 – £5,000', courses: ['Data Science', 'Marketing', 'Construction Management'] },
  { name: 'University of Greenwich', city: 'London', tier: 'London', intakes: ['Sep', 'Jan', 'May'], moi: true, tuition: '£15,000 – £18,000', scholarship: 'Up to £4,000', courses: ['Cyber Security', 'MBA', 'Project Management'] },
  { name: 'University of East London', city: 'London', tier: 'London', intakes: ['Sep', 'Jan'], moi: true, tuition: '£15,000 – £17,000', scholarship: 'Up to £3,500', courses: ['Data Science', 'Business', 'Civil Engineering'] },
  { name: 'Middlesex University London', city: 'London', tier: 'London', intakes: ['Sep', 'Jan'], moi: true, tuition: '£15,000 – £17,500', scholarship: 'Up to £3,000', courses: ['Computer Science', 'Finance', 'Public Health'] },
  { name: 'Brunel University of London', city: 'London', tier: 'London', intakes: ['Sep', 'Jan'], moi: false, tuition: '£20,000 – £25,000', scholarship: 'Merit awards available', courses: ['Engineering', 'Data Science', 'Management'] },
  { name: 'Kingston University London', city: 'London', tier: 'London', intakes: ['Sep', 'Jan'], moi: true, tuition: '£16,000 – £19,000', scholarship: 'Up to £3,000', courses: ['Computing', 'Business', 'Mechanical Engineering'] },
  { name: 'Coventry University', city: 'Coventry', tier: 'Career-Focused', intakes: ['Sep', 'Jan', 'May'], moi: true, tuition: '£15,000 – £18,000', scholarship: 'Up to £3,000 – £5,000', courses: ['Automotive Engineering', 'Data Analytics', 'MBA'] },
  { name: 'De Montfort University (DMU)', city: 'Leicester', tier: 'Career-Focused', intakes: ['Sep', 'Jan'], moi: true, tuition: '£15,000 – £17,000', scholarship: 'Up to £4,000', courses: ['Cyber Security', 'Business', 'Engineering'] },
  { name: 'University of Hertfordshire', city: 'Hatfield', tier: 'Career-Focused', intakes: ['Sep', 'Jan'], moi: true, tuition: '£15,000 – £17,500', scholarship: 'Up to £3,000 – £5,000', courses: ['Artificial Intelligence', 'MBA', 'Aerospace'] },
  { name: 'Northumbria University', city: 'Newcastle', tier: 'Career-Focused', intakes: ['Sep', 'Jan'], moi: true, tuition: '£17,000 – £20,000', scholarship: 'Up to £4,000', courses: ['Computer Science', 'Business', 'Construction'] },
  { name: 'Aston University', city: 'Birmingham', tier: 'Career-Focused', intakes: ['Sep'], moi: false, tuition: '£20,000 – £24,000', scholarship: 'Up to £5,000 (selected)', courses: ['Business Analytics', 'Engineering', 'Pharmacy'] },
  { name: 'Teesside University', city: 'Middlesbrough', tier: 'Career-Focused', intakes: ['Sep', 'Jan'], moi: true, tuition: '£14,000 – £16,500', scholarship: 'Up to £3,000', courses: ['Digital & Computing', 'Business', 'Engineering'] },
  { name: 'Anglia Ruskin University', city: 'Cambridge / Chelmsford', tier: 'Career-Focused', intakes: ['Sep', 'Jan', 'May'], moi: true, tuition: '£15,000 – £17,000', scholarship: 'Up to £3,500', courses: ['Computer Science', 'MBA', 'Public Health'] },
  { name: 'Ulster University', city: 'Belfast', tier: 'Career-Focused', intakes: ['Sep', 'Jan'], moi: true, tuition: '£15,000 – £17,500', scholarship: 'Up to £3,000', courses: ['Data Science', 'Business', 'Engineering'] },
  { name: 'University of Strathclyde', city: 'Glasgow', tier: 'Career-Focused', intakes: ['Sep', 'Jan'], moi: false, tuition: '£22,000 – £26,000', scholarship: 'Merit awards available', courses: ['Engineering', 'Finance', 'Computer Science'] },
  { name: 'Swansea University', city: 'Swansea', tier: 'Career-Focused', intakes: ['Sep', 'Jan'], moi: true, tuition: '£19,000 – £22,000', scholarship: 'Up to £5,000', courses: ['Computer Science', 'Civil Engineering', 'Management'] },
  { name: 'University of Leicester', city: 'Leicester', tier: 'Career-Focused', intakes: ['Sep', 'Jan'], moi: true, tuition: '£21,400 – £24,250', scholarship: 'Up to £5,000 (International Merit)', courses: ['Data Science', 'Business Analytics', 'Computer Science'] },
  { name: 'University of Sussex', city: 'Brighton', tier: 'Career-Focused', intakes: ['Sep', 'Jan'], moi: true, tuition: '£23,500 – £27,000', scholarship: 'Up to £5,000 (Sussex India Scholarship)', courses: ['Data Science', 'Artificial Intelligence', 'Finance'] },
  { name: 'University of Surrey', city: 'Guildford', tier: 'Career-Focused', intakes: ['Sep'], moi: true, tuition: '£20,000 – £29,000', scholarship: 'Up to £5,000 (International Excellence)', courses: ['Data Science', 'Artificial Intelligence', 'Engineering'] },
  { name: 'University of East Anglia (UEA)', city: 'Norwich', tier: 'Career-Focused', intakes: ['Sep', 'Jan'], moi: true, tuition: '£23,850 – £30,650', scholarship: 'Up to £6,000 – £7,000 (India Merit)', courses: ['Data Science', 'Business Analytics', 'Public Health'] },
  { name: 'Newcastle University', city: 'Newcastle', tier: 'Russell Group', intakes: ['Sep'], moi: true, tuition: '£22,000 – £33,000', scholarship: 'Up to £10,000 (India Future Leaders)', courses: ['Computer Science', 'Finance', 'Engineering'] },
  { name: 'Harper Adams University', city: 'Newport, Shropshire', tier: 'Career-Focused', intakes: ['Sep', 'Jan'], moi: false, tuition: '£16,500 – £20,500', scholarship: '5% early payment & trust awards', courses: ['Data Science', 'Agri-Food & Business', 'Engineering'] },
  { name: 'Birmingham Newman University', city: 'Birmingham', tier: 'Career-Focused', intakes: ['Sep', 'Jan'], moi: false, tuition: '£13,500 – £16,000', scholarship: 'Up to £5,500 (International Excellence)', courses: ['Business Management', 'Education', 'Psychology & Health'] },
  { name: 'University of Brighton', city: 'Brighton', tier: 'Career-Focused', intakes: ['Sep', 'Jan'], moi: true, tuition: '£17,750 – £21,100', scholarship: 'Vice-Chancellor International & early discounts', courses: ['Data Analytics', 'Civil Engineering', 'Business Management'] },
  { name: 'University of Hull (London Campus)', city: 'London', tier: 'London', intakes: ['Sep', 'Jan'], moi: true, tuition: '£17,000 – £18,500', scholarship: 'Up to £3,000 (Fairer Future Global)', courses: ['Business Management', 'Data Science & AI', 'Digital Marketing'] },
  { name: 'University College Birmingham (UCB)', city: 'Birmingham', tier: 'Career-Focused', intakes: ['Sep', 'Jan'], moi: true, tuition: '£17,000 – £20,750', scholarship: 'Up to £4,500 (Early Action & Merit)', courses: ['MBA & Business', 'Hospitality & Tourism', 'Computer Science'] },
  { name: 'University of Wolverhampton', city: 'Wolverhampton', tier: 'Career-Focused', intakes: ['Sep', 'Jan', 'May'], moi: true, tuition: '£18,450 – £19,900', scholarship: 'Up to £5,000 (Academic Excellence)', courses: ['Cyber Security', 'MBA', 'Finance'] },
  { name: 'University of Roehampton', city: 'London', tier: 'London', intakes: ['Sep', 'Jan'], moi: true, tuition: '£15,000 – £20,750', scholarship: 'Up to £4,000 (International Excellence)', courses: ['AI & Data Science', 'Global Business', 'Public Health'] },
  { name: 'Edinburgh Napier University', city: 'Edinburgh', tier: 'Career-Focused', intakes: ['Sep', 'Jan'], moi: true, tuition: '£18,000 – £21,000', scholarship: 'Up to £3,000 (South Asia Scholarship)', courses: ['Computing & Data Science', 'International Business', 'Cyber Security'] },
  { name: 'University of Wales Trinity Saint David (UWTSD)', city: 'Swansea / London / Birmingham', tier: 'Career-Focused', intakes: ['Sep', 'Jan', 'May'], moi: true, tuition: '£14,500 – £17,500', scholarship: 'Up to £3,000 (International Bursary)', courses: ['MBA & Management', 'Computing', 'Engineering'] },
  { name: 'The University of Law', city: 'London / Manchester / Birmingham', tier: 'London', intakes: ['Sep', 'Jan', 'May'], moi: true, tuition: '£18,250 – £19,600', scholarship: 'International bursaries & merit awards', courses: ['Law & LLM', 'Business Analytics', 'Project Management'] },
  { name: 'Solent University', city: 'Southampton', tier: 'Career-Focused', intakes: ['Sep', 'Jan'], moi: false, tuition: '£15,500 – £19,500', scholarship: 'Up to £1,500 (PG International Excellence)', courses: ['AI & Data Science', 'MBA & Business', 'Maritime & Engineering'] },
  { name: 'Ravensbourne University London', city: 'London', tier: 'London', intakes: ['Sep', 'Jan', 'May'], moi: true, tuition: '£18,500 – £20,000', scholarship: 'Up to £3,500 (Automatic International)', courses: ['Design & Digital Media', 'MBA & Management', 'Cyber Security'] },
  { name: 'University of Huddersfield (London Campus)', city: 'London', tier: 'London', intakes: ['Sep', 'Jan', 'May'], moi: true, tuition: '£18,700 – £19,500', scholarship: 'Up to £2,500 – £4,000 (Merit & Automatic)', courses: ['Computing', 'Finance & FinTech', 'Management'] },
  { name: 'University of West London (UWL)', city: 'London', tier: 'London', intakes: ['Sep', 'Jan'], moi: false, tuition: '£15,500 – £19,500', scholarship: 'Up to £3,500 (International Bursary)', courses: ['Data Science & Cyber', 'MBA & Business', 'Public Health'] },
  { name: 'Bangor University', city: 'Bangor, Wales', tier: 'Career-Focused', intakes: ['Sep', 'Jan', 'May'], moi: true, tuition: '£17,000 – £24,000', scholarship: 'Up to £6,000 (International) / £10,000 VC', courses: ['Banking & Finance', 'Computer Science', 'MBA & Management'] },
  { name: 'University of Lancashire (formerly UCLan)', city: 'Preston', tier: 'Career-Focused', intakes: ['Sep', 'Jan', 'May'], moi: true, tuition: '£17,900 – £19,250', scholarship: 'Up to £5,500 (International Bursary)', courses: ['Data Science', 'Engineering', 'MBA & Business'] },
  { name: 'Cardiff Metropolitan University', city: 'Cardiff', tier: 'Career-Focused', intakes: ['Sep', 'Jan'], moi: true, tuition: '£17,600 – £19,500', scholarship: 'Up to £3,500 – £4,000 (Automatic Merit)', courses: ['MBA', 'Data Science', 'Project Management'] },
];
