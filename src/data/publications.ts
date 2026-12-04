export interface PublicationAuthor {
  name: string;
  isSelf?: boolean;
  isCorresponding?: boolean;
}

export interface PublicationLink {
  label: string;
  href: string;
}

export interface Publication {
  id: string;
  title: string;
  primaryUrl: string;
  authors: PublicationAuthor[];
  authorNote?: string;
  venue: string;
  year: number;
  highlight?: string;
  links: PublicationLink[];
  summary: string;
  figure: {
    src: string;
    alt: string;
    caption: string;
    width: number;
    height: number;
    tall?: boolean;
  };
  bibtex: string;
}

export const PUBLICATIONS: Publication[] = [
  {
    id: 'star-polya',
    title:
      'STAR-PólyaMath: Multi-Agent Reasoning under Persistent Meta-Strategic Supervision',
    primaryUrl: 'https://arxiv.org/html/2605.19338v1',
    authors: [
      { name: 'Jiaao Wu', isSelf: true },
      { name: 'Xian Zhang', isCorresponding: true },
      { name: 'Hanzhang Liu' },
      { name: 'Sophia Zhang' },
      { name: 'Fan Yang' },
      { name: 'Yinpeng Dong', isCorresponding: true },
    ],
    venue: 'NeurIPS',
    year: 2026,
    highlight: 'Spotlight',
    links: [
      { label: 'paper', href: 'https://arxiv.org/html/2605.19338v1' },
      { label: 'pdf', href: 'https://arxiv.org/pdf/2605.19338v1' },
      { label: 'neurips', href: 'https://neurips.cc/virtual/2026/loc/sydney/poster/150935' },
      { label: 'code', href: 'https://github.com/Julius-Woo/STAR-PolyaMath' },
    ],
    summary:
      'Persistent strategic supervision and reasoner–verifier debate help agents detect errors and revise their approach on challenging mathematics problems.',
    figure: {
      src: '/assets/star-workflow.png',
      alt: 'STAR-PólyaMath workflow: a meta-strategist supervises a reasoner–verifier loop with replanning.',
      caption:
        'STAR-PólyaMath workflow: a persistent meta-strategist supervises a reasoner–verifier debate loop with structured replanning.',
      width: 1600,
      height: 900,
    },
    bibtex: `@misc{wu2026starpolyamath,
  title = {{STAR-P{\\'o}lyaMath}: Multi-Agent Reasoning under Persistent Meta-Strategic Supervision},
  author = {Jiaao Wu and Xian Zhang and Hanzhang Liu and Sophia Zhang and Fan Yang and Yinpeng Dong},
  year = {2026},
  eprint = {2605.19338},
  archivePrefix = {arXiv},
  url = {https://arxiv.org/abs/2605.19338}
}`,
  },
  {
    id: 'argus',
    title:
      'Argus: A General-Purpose Agentic Reasoning Runtime for Long-Horizon Tasks',
    primaryUrl: 'https://arxiv.org/abs/2608.05144',
    authors: [],
    authorNote: 'Argus Team (including Jiaao Wu)',
    venue: 'arXiv',
    year: 2026,
    links: [
      { label: 'paper', href: 'https://arxiv.org/abs/2608.05144' },
      { label: 'pdf', href: 'https://arxiv.org/pdf/2608.05144' },
      { label: 'project', href: 'https://argusbot.cn/' },
    ],
    summary:
      'A research agent that distinguishes user intent from evolving goals and verification criteria. My work combines natural-language, Python, and Lean verification, contributing to progress on mathematical conjectures.',
    figure: {
      src: '/assets/argus-overview.png',
      alt: 'Argus overview showing manager, planner, engineer, and reviewer roles over a shared workspace.',
      caption:
        'Argus runtime overview showing manager, planner, engineer, and reviewer roles operating over a shared workspace.',
      width: 2030,
      height: 873,
    },
    bibtex: `@misc{argusteam2026argus,
  title = {{Argus}: A General-Purpose Agentic Reasoning Runtime for Long-Horizon Tasks},
  author = {{Argus Team}},
  year = {2026},
  eprint = {2608.05144},
  archivePrefix = {arXiv},
  url = {https://arxiv.org/abs/2608.05144}
}`,
  },
  {
    id: 'vibe-reasoning',
    title:
      'Vibe Reasoning: Eliciting Frontier AI Mathematical Capabilities — A Case Study on IMO 2025 Problem 6',
    primaryUrl: 'https://arxiv.org/abs/2512.19287',
    authors: [
      { name: 'Jiaao Wu', isSelf: true },
      { name: 'Xian Zhang', isCorresponding: true },
      { name: 'Fan Yang' },
      { name: 'Yinpeng Dong', isCorresponding: true },
    ],
    venue: 'arXiv',
    year: 2025,
    links: [
      { label: 'paper', href: 'https://arxiv.org/abs/2512.19287' },
      { label: 'pdf', href: 'https://arxiv.org/pdf/2512.19287' },
      { label: 'code & traces', href: 'https://github.com/Julius-Woo/Vibe-Reasoning/' },
    ],
    summary:
      'Human–AI collaboration to solve IMO 2025 Problem 6, which frontier models at the time could not solve autonomously. Joint review of reasoning trajectories and harness refinement helped elicit stronger reasoning.',
    figure: {
      src: '/assets/vibe-reasoning.png',
      alt: 'The Four Pillars of Vibe Reasoning: AI as primary reasoner, Socratic meta-prompts, agentic grounding, and model orchestration.',
      caption:
        'The Four Pillars of Vibe Reasoning: AI performs substantive reasoning, guided by generic human meta-prompts, grounded through code execution and persistent memory, with models orchestrated by complementary strengths.',
      width: 1552,
      height: 1032,
    },
    bibtex: `@misc{wu2025vibereasoning,
  title = {{Vibe Reasoning}: Eliciting Frontier AI Mathematical Capabilities -- A Case Study on {IMO 2025 Problem 6}},
  author = {Jiaao Wu and Xian Zhang and Fan Yang and Yinpeng Dong},
  year = {2025},
  eprint = {2512.19287},
  archivePrefix = {arXiv},
  url = {https://arxiv.org/abs/2512.19287}
}`,
  },
  {
    id: 'euclean',
    title:
      'Euclean: Automated Geometry Problem Formalization with Unified Verification in Lean',
    primaryUrl: 'https://proceedings.mlr.press/v306/tang26ac.html',
    authors: [
      { name: 'Linbin Tang' },
      { name: 'Jingyan You' },
      { name: 'Zilin Kang' },
      { name: 'Hanzhang Liu' },
      { name: 'Sophia Zhang' },
      { name: 'Zenan Li' },
      { name: 'Chenrui Cao' },
      { name: 'Liangcheng Song' },
      { name: 'Jiaao Wu', isSelf: true },
      { name: 'Xian Zhang', isCorresponding: true },
      { name: 'Fan Yang' },
    ],
    venue: 'ICML',
    year: 2026,
    links: [
      { label: 'paper', href: 'https://proceedings.mlr.press/v306/tang26ac.html' },
      { label: 'pdf', href: 'https://arxiv.org/pdf/2607.19374' },
      { label: 'icml', href: 'https://icml.cc/virtual/2026/poster/64350' },
      { label: 'code & data', href: 'https://github.com/tlb-22/Euclean' },
    ],
    summary:
      'Making geometry problems amenable to machine verification through explicit constraints and formalization in Lean.',
    figure: {
      src: '/assets/euclean-pipeline.png',
      alt: 'Euclean pipeline translating a geometry statement into explicit constraints and a Lean formalization.',
      caption:
        'Euclean pipeline translating a geometry problem statement into explicit geometric constraints and a verified Lean formalization.',
      width: 1184,
      height: 625,
    },
    bibtex: `@inproceedings{pmlr-v306-tang26ac,
  title = {{Euclean}: Automated Geometry Problem Formalization with Unified Verification in {Lean}},
  author = {Linbin Tang and Jingyan You and Zilin Kang and Hanzhang Liu and Sophia Zhang and Zenan Li and Chenrui Cao and Liangcheng Song and Jiaao Wu and Xian Zhang and Fan Yang},
  booktitle = {Proceedings of the 43rd International Conference on Machine Learning},
  pages = {119351--119371},
  year = {2026},
  volume = {306},
  series = {Proceedings of Machine Learning Research},
  publisher = {PMLR},
  url = {https://proceedings.mlr.press/v306/tang26ac.html}
}`,
  },
];
