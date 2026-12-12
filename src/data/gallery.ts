/** Real photographs only. Files live in public/producer, public/chairman, public/ceo and public/moments. */
export interface GalleryItem {
  id: string;
  src: string;
  category: 'producer' | 'chairman' | 'ceo' | 'moments';
  caption: string;
  aspectRatio: 'square' | 'portrait' | 'landscape' | 'wide';
}

const NAME = 'S Vijay Krishnan';

export const gallery: GalleryItem[] = [
  { id: 'ceo-1', src: '/ceo/ceo-01.jpg', category: 'ceo', caption: `${NAME} by a boardroom window`, aspectRatio: 'portrait' },
  { id: 'ceo-2', src: '/ceo/ceo-02.jpg', category: 'ceo', caption: `${NAME} in a maroon suit`, aspectRatio: 'portrait' },
  { id: 'ceo-3', src: '/ceo/ceo-03.jpg', category: 'ceo', caption: `${NAME} in a navy suit`, aspectRatio: 'portrait' },
  { id: 'ceo-4', src: '/ceo/ceo-04.jpg', category: 'ceo', caption: `${NAME} at a conference panel`, aspectRatio: 'portrait' },
  { id: 'chairman-1', src: '/chairman/chairman-01.jpg', category: 'chairman', caption: `${NAME} at sunset in his office`, aspectRatio: 'portrait' },
  { id: 'chairman-2', src: '/chairman/chairman-02.jpg', category: 'chairman', caption: `${NAME} at the boardroom table`, aspectRatio: 'portrait' },
  { id: 'chairman-3', src: '/chairman/chairman-03.jpg', category: 'chairman', caption: `${NAME} walking through a lobby`, aspectRatio: 'portrait' },
  { id: 'chairman-4', src: '/chairman/chairman-04.jpg', category: 'chairman', caption: `${NAME} in a leather armchair`, aspectRatio: 'portrait' },
  { id: 'producer-1', src: '/producer/producer-01.jpg', category: 'producer', caption: `${NAME} beside a cinema camera`, aspectRatio: 'portrait' },
  { id: 'producer-2', src: '/producer/producer-02.jpg', category: 'producer', caption: `${NAME} in a director's chair`, aspectRatio: 'portrait' },
  { id: 'producer-3', src: '/producer/producer-03.jpg', category: 'producer', caption: `${NAME} on a film set`, aspectRatio: 'portrait' },
  { id: 'producer-4', src: '/producer/producer-04.jpg', category: 'producer', caption: `${NAME}, studio portrait`, aspectRatio: 'portrait' },
  { id: 'moments-1', src: '/moments/moment-01.jpg', category: 'moments', caption: `${NAME} seated in a charcoal suit`, aspectRatio: 'portrait' },
  { id: 'moments-2', src: '/moments/moment-02.jpg', category: 'moments', caption: `${NAME} in aviator sunglasses and a dark blazer`, aspectRatio: 'portrait' },
  { id: 'moments-3', src: '/moments/moment-03.jpg', category: 'moments', caption: `${NAME} seated at a public event`, aspectRatio: 'portrait' },
  { id: 'moments-4', src: '/moments/moment-04.jpg', category: 'moments', caption: `${NAME} at a Trichypreneurs event`, aspectRatio: 'portrait' },
  { id: 'moments-5', src: '/moments/moment-05.jpg', category: 'moments', caption: 'Delegate pass, 17th Indian Cooperative Congress, New Delhi, July 2023', aspectRatio: 'portrait' },
  { id: 'moments-6', src: '/moments/moment-06.jpg', category: 'moments', caption: `${NAME} taking a mirror selfie in a black jacket`, aspectRatio: 'portrait' },
  { id: 'moments-7', src: '/moments/moment-07.jpg', category: 'moments', caption: `${NAME} with a cup of coffee on a balcony`, aspectRatio: 'portrait' },
  { id: 'moments-8', src: '/moments/moment-08.jpg', category: 'moments', caption: `${NAME} in front of a rally banner`, aspectRatio: 'portrait' },
  { id: 'moments-9', src: '/moments/moment-09.jpg', category: 'moments', caption: `${NAME} with a companion beside a rally banner`, aspectRatio: 'portrait' },
  { id: 'moments-10', src: '/moments/moment-10.jpg', category: 'moments', caption: `${NAME} at a night market`, aspectRatio: 'portrait' },
  { id: 'moments-11', src: '/moments/moment-11.jpg', category: 'moments', caption: `${NAME} taking a mirror selfie under red light`, aspectRatio: 'portrait' },
  { id: 'moments-12', src: '/moments/moment-12.jpg', category: 'moments', caption: `${NAME} on a railway track`, aspectRatio: 'portrait' },
];
