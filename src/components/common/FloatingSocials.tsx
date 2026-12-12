import React from 'react';
import { filmmaker } from '../../data/filmmaker';
import { InstagramIcon, XIcon } from '../ui/SocialIcons';

const buttonClass =
  'flex h-12 w-12 items-center justify-center rounded-full text-white shadow-lg transition-transform duration-200 hover:-translate-y-0.5 hover:scale-105';

/**
 * Floating X and Instagram buttons, bottom-left so they never collide with the chat assistant.
 * URLs come from VITE_SOCIAL_X and VITE_SOCIAL_INSTAGRAM; a button is hidden when its URL is empty.
 */
const FloatingSocials: React.FC = () => {
  const { x, instagram } = filmmaker.social;
  if (!x && !instagram) return null;

  return (
    <div className="fixed bottom-5 left-5 z-[90] flex flex-col gap-3 print:hidden">
      {x && (
        <a href={x} target="_blank" rel="noopener noreferrer" aria-label="Follow on X" className={`${buttonClass} bg-black`}>
          <XIcon size={20} />
        </a>
      )}
      {instagram && (
        <a
          href={instagram}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Follow on Instagram"
          className={`${buttonClass} bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF]`}
        >
          <InstagramIcon size={22} />
        </a>
      )}
    </div>
  );
};

export default FloatingSocials;
