export interface BrandProfile {
  id: string;
  name: string;
  domain: string;
  url: string;
  categoryLabel: string;
  /** One short sentence. No prices or payment details. */
  summary: string;
  /** Website screenshot in public/brand-images/ (1200×675). */
  image: string;
}

export const brands: BrandProfile[] = [
  {
    id: 'vibemedianetworks',
    name: 'Vibe Media Networks',
    domain: 'vibemedianetworks.in',
    url: 'https://www.vibemedianetworks.in/',
    categoryLabel: 'Talent & Media Agency',
    summary: 'Digital talent scouting and media agency connecting video creators with brands.',
    image: '/brand-images/vibemedia.jpg',
  },
  {
    id: 'vkgold',
    name: 'VK Gold',
    domain: 'vkgold.in',
    url: 'https://vkgold.in/',
    categoryLabel: 'Gold Guidance',
    summary: 'Simple guidance on gold purity, hallmarking and jewellery care.',
    image: '/brand-images/vkgold.jpg',
  },
  {
    id: 'vkiasacademy',
    name: 'VK IAS Academy',
    domain: 'vkiasacademy.com',
    url: 'https://vkiasacademy.com/',
    categoryLabel: 'Education',
    summary: 'Civil services academy for UPSC and TNPSC preparation. Website coming soon.',
    image: '/brand-images/vkiasacademy.jpg',
  },
  {
    id: 'vkperfumes',
    name: 'VK Perfumes',
    domain: 'vkperfumes.in',
    url: 'https://www.vkperfumes.in/',
    categoryLabel: 'Fragrance House',
    summary: 'Tamil Nadu fragrance house with its own collections and private-label manufacturing.',
    image: '/brand-images/vkperfumes.jpg',
  },
  {
    id: 'vksfilm',
    name: 'VKS Film Production',
    domain: 'vksfilm.com',
    url: 'https://www.vksfilm.com/',
    categoryLabel: 'Film Production',
    summary: 'Film production and visual storytelling studio led by producer S. Vijay Krishnan.',
    image: '/brand-images/vksfilm.jpg',
  },
  {
    id: 'vktime',
    name: 'VK Time',
    domain: 'vktime.in',
    url: 'https://vktime.in/',
    categoryLabel: 'Wristwatches',
    summary: 'Wristwatch brand with automatic, chronograph and minimalist collections.',
    image: '/brand-images/vktime.jpg',
  },
  {
    id: 'vkvacations',
    name: 'VK Vacations',
    domain: 'vkvacations.in',
    url: 'https://www.vkvacations.in/',
    categoryLabel: 'Travel',
    summary: 'Chennai travel agency for India and international holidays and South Indian temple tours.',
    image: '/brand-images/vkvacations.jpg',
  },
  {
    id: 'youpeak',
    name: 'YouPeak',
    domain: 'youpeak.in',
    url: 'https://www.youpeak.in/',
    categoryLabel: 'Video Platform',
    summary: 'Watch videos and Bites and follow creators.',
    image: '/brand-images/youpeak.jpg',
  },
  {
    id: 'youpeaktech',
    name: 'Youpeak Tech',
    domain: 'youpeaktech.com',
    url: 'https://www.youpeaktech.com/',
    categoryLabel: 'Software & Web',
    summary: 'Bangalore technology company building websites, apps and software, led by CEO S Vijay Krishnan.',
    image: '/brand-images/youpeaktech.jpg',
  },
];
