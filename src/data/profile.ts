export interface NavItem {
  label: string;
  href: string;
  match: 'home' | 'blog' | 'section';
}

export interface ProfileLink {
  label: string;
  href: string;
  icon: 'scholar' | 'github' | 'linkedin' | 'rss';
}

export interface NewsItem {
  date: string;
  parts: Array<
    | { type: 'text'; value: string }
    | { type: 'strong'; value: string }
    | { type: 'link'; label: string; href: string }
  >;
}

export interface ExperienceItem {
  dates: string;
  organization: string;
  role: string;
  detail?: string;
  advisor?: {
    label: string;
    name: string;
    href: string;
  };
}

export const SITE = {
  title: 'Jiaao Wu',
  chineseName: '吴嘉骜',
  fullTitle: 'Jiaao Wu — Tsinghua University',
  description:
    'Jiaao Wu, Ph.D. student in Computer Science and Technology at the College of AI, Tsinghua University. Research on AI agents, verification, and automated alignment.',
  author: 'Jiaao Wu',
  affiliation: 'Ph.D. Student · College of AI, Tsinghua University',
  emailUser: 'wuja25',
  emailDomain: 'mails.tsinghua.edu.cn',
  emailDisplay: 'wuja25 [at] mails.tsinghua.edu.cn',
  // Place your portrait in website/public/assets/ and set portraitSrc (empty string hides it)
  portraitSrc: '/assets/portrait.jpg' as string,
  portraitWebpSrc: '/assets/portrait.webp' as string,
  portraitAlt: 'Portrait of Jiaao Wu',
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'Research', href: '/#research', match: 'section' },
  { label: 'Publications', href: '/#publications', match: 'section' },
  { label: 'Background', href: '/#background', match: 'section' },
  { label: 'Blog', href: '/blog/', match: 'blog' },
];

export const PROFILE_LINKS: ProfileLink[] = [
  {
    label: 'Google Scholar',
    href: 'https://scholar.google.com/citations?user=hEwlzIIAAAAJ&hl=en',
    icon: 'scholar',
  },
  {
    label: 'GitHub',
    href: 'https://github.com/Julius-Woo',
    icon: 'github',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/jiaao-wu-396731324',
    icon: 'linkedin',
  },
  {
    label: 'RSS',
    href: '/rss.xml',
    icon: 'rss',
  },
];

export const RESEARCH_TOPICS = [
  'AI Agents',
  'Mathematical & Formal Verification',
  'Automated Alignment',
  'Recursive Self-Improvement',
];

export const NEWS_ITEMS: NewsItem[] = [
  {
    date: '2026',
    parts: [
      { type: 'link', label: 'STAR-PólyaMath', href: '#star-polya' },
      { type: 'text', value: ' accepted to NeurIPS ' },
      { type: 'strong', value: '(Spotlight)' },
      { type: 'text', value: ', and ' },
      { type: 'link', label: 'Euclean', href: '#euclean' },
      { type: 'text', value: ' accepted to ICML.' },
    ],
  },
  {
    date: 'Sept. 2025',
    parts: [{ type: 'text', value: 'Started my Ph.D. at Tsinghua University.' }],
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    dates: '2025–present',
    organization: 'Tsinghua University',
    role: 'Ph.D. student',
    detail: 'Computer Science and Technology, College of AI',
    advisor: {
      label: 'Advisor',
      name: 'Prof. Yinpeng Dong',
      href: 'https://collegeai.tsinghua.edu.cn/rydw/qzpi/dongyinpeng.htm',
    },
  },
  {
    dates: 'June 2025–Sept. 2026',
    organization: 'Microsoft Research Asia',
    role: 'Research Intern',
    detail: 'System Research Group · Mentor: Xian Zhang; Group Lead: Fan Yang',
  },
  {
    dates: '2021–2025',
    organization: 'Fudan University',
    role: 'B.S. in Data Science',
  },
];

export const HONORS: string[] = [
  'Minghong Scholarship, Tsinghua University, 2026.',
  'Huanlan Dream Scholarship, College of AI, Tsinghua University, 2025.',
  'Outstanding Graduate of Shanghai, 2025.',
  'Outstanding Student of Fudan University.',
];

export const SERVICE = {
  reviewing: 'NeurIPS 2026, ICLR 2027',
};
