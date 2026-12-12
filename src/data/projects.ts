/**
 * Projects, copied from youpeaktech.com (Youpeak_Tech/src/data/projectsData.js), plus Youpeak Tech itself.
 * Screenshots live in public/projects/.
 *
 * `link` is only set for sites that are online. For a "Coming Soon" project, add the link and
 * change the status to "Live" once its domain is deployed.
 */
export interface Project {
  year: string;
  title: string;
  desc: string;
  link?: string;
  image: string;
  tech: string[];
  status: 'Live' | 'Coming Soon';
}

export const projects: Project[] = [
  {
    year: '2026',
    title: 'Youpeak Tech',
    desc: 'Website of Youpeak Tech, the Bangalore technology company building websites, web and mobile apps, custom software, e-commerce and automation.',
    link: 'https://www.youpeaktech.com/',
    image: '/projects/youpeaktech.jpg',
    tech: ['React', 'Vite', 'Tailwind CSS'],
    status: 'Live',
  },
  {
    year: '2026',
    title: 'YouPeak',
    desc: 'Video rewards app and creator platform: watch videos and Bites, follow creators and earn rewards.',
    link: 'https://www.youpeak.org/',
    image: '/projects/youpeak.jpg',
    tech: ['React', 'Vite', 'Firebase'],
    status: 'Live',
  },
  {
    year: '2026',
    title: 'SI Coin',
    desc: 'Platform for the SI Token on Solana, covering tokenomics, wallets, roadmap and whitepaper.',
    link: 'https://www.sicoinx.com/',
    image: '/projects/sicoin.jpg',
    tech: ['React', 'TypeScript', 'Firebase', 'React Native'],
    status: 'Live',
  },
  {
    year: '2026',
    title: 'VK Vacations',
    desc: 'Travel agency website for domestic and international holidays, honeymoon packages and South Indian temple tours.',
    link: 'https://www.vkvacations.in/',
    image: '/projects/vkvacations.jpg',
    tech: ['React', 'TypeScript', 'Firebase'],
    status: 'Live',
  },
  {
    year: '2026',
    title: 'VKS Film Production',
    desc: 'Cinematic website for a film production house offering film production, cinematography and post-production.',
    link: 'https://www.vksfilm.com/',
    image: '/projects/vksfilm.jpg',
    tech: ['React', 'Tailwind CSS', 'GSAP'],
    status: 'Live',
  },
  {
    year: '2026',
    title: 'VK Gold',
    desc: 'Plain-language guide to gold purity, BIS hallmarking in India and caring for gold jewellery.',
    link: 'https://www.vkgold.in/',
    image: '/projects/vkgold.jpg',
    tech: ['React', 'TypeScript', 'Vite'],
    status: 'Live',
  },
  {
    year: '2026',
    title: 'S Vijay Krishnan',
    desc: 'Official website of S Vijay Krishnan, CEO of Youpeak Tech and film producer.',
    link: 'https://vijaykrishnan.in/',
    image: '/projects/vijaykrishnan.jpg',
    tech: ['React', 'TypeScript', 'Firebase'],
    status: 'Live',
  },
  {
    year: '2026',
    title: 'Fairclaim Foundation',
    desc: 'Foundation website presenting its mission, vision and proposed initiatives on fairness and public education, with a donation section.',
    image: '/projects/fairclaim.jpg',
    tech: ['React', 'TypeScript', 'Tailwind CSS'],
    status: 'Coming Soon',
  },
  {
    year: '2026',
    title: 'VK IAS Academy',
    desc: 'Civil services academy website for UPSC CSE and TNPSC preparation, with courses, test series and admission enquiries.',
    image: '/projects/vkiasacademy.jpg',
    tech: ['React', 'TypeScript', 'Express'],
    status: 'Coming Soon',
  },
  {
    year: '2026',
    title: 'VK Perfumes',
    desc: 'Brand website for a Tamil Nadu fragrance manufacturer, showcasing its collections and private-label manufacturing.',
    image: '/projects/vkperfumes.jpg',
    tech: ['React', 'TypeScript', 'Tailwind CSS'],
    status: 'Coming Soon',
  },
  {
    year: '2026',
    title: 'VK Time',
    desc: 'Luxury wristwatch e-commerce store with curated collections, product pages and a watch finder.',
    image: '/projects/vktime.jpg',
    tech: ['React', 'TypeScript', 'Express', 'Prisma'],
    status: 'Coming Soon',
  },
  {
    year: '2026',
    title: 'Vibe Media Networks',
    desc: 'Digital talent scouting and influencer marketing agency website with job applications for work-from-home and freelance roles.',
    image: '/projects/vibemedia.jpg',
    tech: ['React', 'Tailwind CSS', 'Express'],
    status: 'Coming Soon',
  },
];
