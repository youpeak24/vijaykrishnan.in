import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { brands, type BrandProfile } from '../data/brands';

const BrandCard: React.FC<{ brand: BrandProfile }> = ({ brand }) => (
  <article className="group flex flex-col overflow-hidden bg-cinemaBlack border border-ivory/10 hover:border-gold/60 transition-colors duration-300">
    <div className="aspect-video overflow-hidden bg-graphite">
      <img
        src={brand.image}
        alt={`${brand.name} website`}
        width={1200}
        height={675}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
      />
    </div>

    <div className="flex flex-1 flex-col p-6">
      <p className="font-body text-[10px] font-semibold uppercase tracking-[0.2em] text-gold mb-3">{brand.categoryLabel}</p>
      <h2 className="font-display text-3xl text-ivory tracking-tight leading-none mb-3">{brand.name}</h2>
      <p className="body-text flex-1 text-sm leading-relaxed">{brand.summary}</p>
      <a
        href={brand.url}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor="VISIT"
        className="mt-5 pt-4 border-t border-ivory/10 inline-flex items-center gap-1.5 font-body text-xs font-semibold uppercase tracking-wider text-crimson hover:text-gold transition-colors"
      >
        Visit {brand.domain}
        <ArrowUpRight size={14} />
      </a>
    </div>
  </article>
);

const Brands: React.FC = () => (
  <>
    <section className="bg-cinemaBlack pt-36 pb-14">
      <div className="container-wide">
        <h1 className="font-display text-[64px] sm:text-[90px] md:text-[130px] leading-[0.88] text-ivory tracking-tight">
          OUR{' '}
          <span className="text-transparent" style={{ WebkitTextStroke: '1.5px rgba(173,118,30,0.85)' }}>
            BRANDS.
          </span>
        </h1>
      </div>
    </section>

    <section className="py-14 bg-charcoal" aria-label="Brand list">
      <div className="container-wide grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {brands.map((brand) => (
          <BrandCard key={brand.id} brand={brand} />
        ))}
      </div>
    </section>
  </>
);

export default Brands;
