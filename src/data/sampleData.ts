import type { PolicyDocument, User } from '../types';

export const DEFAULT_QUESTION = 'How many days of annual leave do I get?';

export const SAMPLE_USERS: User[] = [
  {
    id: 'user-asha',
    name: 'Asha',
    email: 'asha@acme.example',
    role: 'employee',
    department: 'Engineering',
  },
  {
    id: 'user-priya',
    name: 'Priya',
    email: 'priya@acme.example',
    role: 'hr',
    department: 'HR',
  },
];

export const SAMPLE_DOCUMENTS: PolicyDocument[] = [
  {
    id: 'doc-leave-policy',
    title: 'Leave Policy',
    scope: 'general',
    lastUpdated: 'January 2026',
    sections: [
      {
        id: 'sec-annual-leave',
        heading: 'Annual leave',
        answerText:
          'Every employee gets 24 days of paid annual leave in a calendar year.',
        excerpt:
          'Every employee gets 24 days of paid annual leave in a calendar year. Leave accrues at 2 days per month and should be requested in the leave portal at least 5 working days before the planned absence.',
        keywords: [
          'annual',
          'leave',
          'vacation',
          'pto',
          'paid',
          'time',
          'off',
          'days',
          'entitlement',
          'allowance',
          'holiday',
          'holidays',
        ],
        phrases: [
          'annual leave',
          'paid leave',
          'days of leave',
          'vacation days',
          'paid time off',
          'how many days',
        ],
      },
      {
        id: 'sec-carry-over',
        heading: 'Carry-over and unused leave',
        answerText:
          'Up to 5 unused annual leave days may be carried over into the next calendar year and must be used by 31 March.',
        excerpt:
          'Up to 5 unused annual leave days may be carried over into the next calendar year and must be used by 31 March. Unused days above the 5-day limit expire on 31 December and are not paid out except where required by law on termination.',
        keywords: [
          'carry',
          'carryover',
          'rollover',
          'unused',
          'expire',
          'march',
          'encash',
          'payout',
          'remaining',
        ],
        phrases: [
          'carry over',
          'roll over',
          'unused leave',
          'unused days',
          'leave expire',
        ],
      },
      {
        id: 'sec-sick-leave',
        heading: 'Sick leave',
        answerText:
          'Employees are entitled to up to 12 days of paid sick leave per calendar year, with a medical note required for absences of 3 or more consecutive working days.',
        excerpt:
          'Employees are entitled to up to 12 days of paid sick leave per calendar year. Please notify your manager as early as possible on the first day of absence. A medical note is required for absences of 3 or more consecutive working days.',
        keywords: [
          'sick',
          'ill',
          'illness',
          'medical',
          'doctor',
          'note',
          'unwell',
          'health',
          'absence',
        ],
        phrases: ['sick leave', 'sick days', 'medical note', 'off sick'],
      },
      {
        id: 'sec-parental-leave',
        heading: 'Parental leave',
        answerText:
          'Employees with at least 6 months of continuous service receive 16 weeks of paid parental leave following the birth or adoption of a child.',
        excerpt:
          'Employees with at least 6 months of continuous service receive 16 weeks of paid parental leave following the birth or adoption of a child. Leave may be taken in one block or split into two periods within 12 months of the birth or placement.',
        keywords: [
          'parental',
          'maternity',
          'paternity',
          'baby',
          'child',
          'adoption',
          'birth',
          'weeks',
        ],
        phrases: [
          'parental leave',
          'maternity leave',
          'paternity leave',
          'adoption leave',
        ],
      },
    ],
  },
  {
    id: 'doc-code-of-conduct',
    title: 'Code of Conduct',
    scope: 'general',
    lastUpdated: 'February 2026',
    sections: [
      {
        id: 'sec-working-hours',
        heading: 'Working hours and hybrid work',
        answerText:
          'Standard working hours are 40 hours per week (Monday to Friday) with core hours from 10:00 to 15:00 local time, and employees may work remotely up to 2 days per week.',
        excerpt:
          'Standard working hours are 40 hours per week, Monday to Friday, with core collaboration hours from 10:00 to 15:00 local time. Eligible employees may work remotely up to 2 days per week with manager agreement.',
        keywords: [
          'working',
          'hours',
          'hybrid',
          'remote',
          'wfh',
          'home',
          'core',
          'schedule',
          'office',
          'flex',
        ],
        phrases: [
          'working hours',
          'core hours',
          'work from home',
          'remote work',
          'hybrid work',
        ],
      },
      {
        id: 'sec-gifts-conflicts',
        heading: 'Gifts and conflicts of interest',
        answerText:
          'Employees must not accept gifts or hospitality valued above $50 from vendors, clients, or partners, and must disclose any potential conflict of interest in writing to Compliance.',
        excerpt:
          'Employees must not accept gifts, meals, or hospitality valued above $50 from vendors, clients, or business partners. Any actual or potential conflict of interest—such as outside consulting or a financial interest in a supplier—must be disclosed in writing to Compliance.',
        keywords: [
          'gift',
          'gifts',
          'conflict',
          'conflicts',
          'interest',
          'vendor',
          'bribe',
          'hospitality',
          'client',
          'outside',
          'consulting',
          'compliance',
          'conduct',
        ],
        phrases: [
          'conflicts of interest',
          'conflict of interest',
          'accept gifts',
          'vendor gift',
          'code of conduct',
        ],
      },
      {
        id: 'sec-respectful-workplace',
        heading: 'Respectful workplace and reporting',
        answerText:
          'Harassment, discrimination, and retaliation are strictly prohibited, and concerns can be reported confidentially to a manager, HR, or the Ethics Helpline.',
        excerpt:
          'Acme maintains a respectful workplace where harassment, bullying, discrimination, and retaliation are strictly prohibited. Employees may report concerns confidentially to their manager, HR, or the Ethics Helpline without fear of retaliation.',
        keywords: [
          'harassment',
          'discrimination',
          'bullying',
          'retaliation',
          'respectful',
          'ethics',
          'helpline',
          'report',
          'concern',
          'misconduct',
        ],
        phrases: [
          'respectful workplace',
          'report harassment',
          'ethics helpline',
          'report misconduct',
        ],
      },
      {
        id: 'sec-confidentiality',
        heading: 'Confidentiality and company devices',
        answerText:
          'Company data, source code, and customer information must remain on managed company devices and must not be shared externally or entered into unapproved tools.',
        excerpt:
          'Confidential company data, source code, and customer records must be stored only on approved, company-managed devices. Employees must not share confidential information with unauthorized third parties or paste internal records into unapproved external services.',
        keywords: [
          'confidential',
          'confidentiality',
          'device',
          'devices',
          'laptop',
          'security',
          'data',
          'source',
          'code',
          'customer',
          'nda',
        ],
        phrases: [
          'company devices',
          'confidential data',
          'customer data',
          'source code',
        ],
      },
    ],
  },
  {
    id: 'doc-salary-bands',
    title: 'Salary Bands',
    scope: 'department',
    department: 'HR',
    lastUpdated: 'March 2026',
    sections: [
      {
        id: 'sec-eng-bands',
        heading: 'Engineering salary bands (L3–L6)',
        answerText:
          'Engineering annual base salary bands are L3 ($95,000–$118,000), L4 ($120,000–$148,000), L5 ($152,000–$188,000), and L6 ($192,000–$235,000).',
        excerpt:
          'HR Restricted — Engineering annual base salary bands effective 2026: L3 ($95,000–$118,000), L4 ($120,000–$148,000), L5 ($152,000–$188,000), and L6 ($192,000–$235,000). Band midpoints are benchmarked annually by HR Compensation.',
        keywords: [
          'salary',
          'salaries',
          'band',
          'bands',
          'pay',
          'compensation',
          'grade',
          'grades',
          'range',
          'ranges',
          'l3',
          'l4',
          'l5',
          'l6',
          'level',
          'base',
        ],
        phrases: [
          'salary band',
          'salary bands',
          'pay band',
          'pay bands',
          'pay grade',
          'compensation band',
          'salary range',
          'engineering salary',
        ],
      },
      {
        id: 'sec-merit-review',
        heading: 'Annual compensation review',
        answerText:
          'Annual merit adjustments take effect on 1 April, with standard in-band increases between 3% and 7% depending on performance rating and band position.',
        excerpt:
          'HR Restricted — Annual compensation reviews conclude in March and merit adjustments take effect on 1 April. Standard in-band merit increases range from 3% to 7% based on performance rating and current compa-ratio.',
        keywords: [
          'merit',
          'raise',
          'raises',
          'increment',
          'compensation',
          'review',
          'april',
          'compa',
          'salary',
          'increase',
        ],
        phrases: [
          'compensation review',
          'merit increase',
          'salary review',
          'annual raise',
          'pay review',
        ],
      },
      {
        id: 'sec-promotion-increase',
        heading: 'Promotion increases',
        answerText:
          'Promotions to the next level receive at least a 10% base salary increase or adjustment to the minimum of the new salary band, whichever is higher.',
        excerpt:
          'HR Restricted — Employees promoted to the next job level receive a minimum 10% base salary increase or movement to the bottom of the new level salary band, whichever is greater, subject to HR Compensation sign-off.',
        keywords: [
          'promotion',
          'promoted',
          'increase',
          'raise',
          'band',
          'salary',
          'level',
          'pay',
        ],
        phrases: [
          'promotion increase',
          'promotion raise',
          'promoted salary',
          'promotion pay',
        ],
      },
    ],
  },
];

export const EXAMPLE_QUESTIONS = [
  {
    label: 'Annual leave',
    question: DEFAULT_QUESTION,
  },
  {
    label: 'Gifts & conflicts',
    question: 'What is the policy on vendor gifts and conflicts of interest?',
  },
  {
    label: 'Salary bands (HR only)',
    question: 'What are the engineering salary bands?',
  },
  {
    label: 'Office parking (not found)',
    question: 'Does the company reimburse office parking or bicycle costs?',
  },
];
