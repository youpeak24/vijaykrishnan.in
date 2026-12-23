import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Globe,
  Info,
  Mail,
  MapPin,
  Phone,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import {
  brands,
  BRAND_CATEGORIES,
  type BrandCategory,
  type BrandProfile,
} from '../data/brands';
import SectionHeading from '../components/ui/SectionHeading';

const BrandDossierCard: React.FC<{ brand: BrandProfile }> = ({ brand }) => {
  return (
    <article
      id={brand.id}
      aria-labelledby={`${brand.id}-heading`}
      className="scroll-mt-40 relative bg-cinemaBlack border border-ivory/10 hover:border-ivory/25 transition-colors duration-300 overflow-hidden"
    >
      {/* Top accent hairline */}
      <div
        aria-hidden="true"
        className="h-1 w-full"
        style={{ background: `linear-gradient(90deg, ${brand.accent}, ${brand.accent}33 65%, transparent)` }}
      />

      <div className="p-6 sm:p-8 lg:p-10">
        {/* Top Metadata Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-ivory/10">
          <div className="flex flex-wrap items-center gap-3">
            <span
              className="font-display text-2xl leading-none tracking-wider"
              style={{ color: brand.accent }}
            >
              {brand.index}
            </span>
            <span className="w-6 h-px bg-ivory/20" />
            <a
              href={brand.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1 bg-charcoal border border-ivory/15 font-body text-xs font-semibold tracking-wider text-ivory hover:border-gold hover:text-gold transition-colors"
              data-cursor="VISIT"
            >
              <Globe size={13} style={{ color: brand.accent }} />
              {brand.domain}
              <ArrowUpRight size={13} className="text-silver" />
            </a>
            <span className="px-3 py-1 bg-charcoal/70 border border-ivory/10 font-body text-[10px] font-semibold uppercase tracking-[0.2em] text-silver">
              {brand.categoryLabel}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {brand.leadershipNote && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 border border-gold/40 bg-gold/10 font-body text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                <Sparkles size={11} />
                {brand.leadershipNote}
              </span>
            )}
            <span
              className="inline-flex items-center px-3 py-1 border font-body text-[10px] font-semibold uppercase tracking-[0.2em]"
              style={{
                borderColor: `${brand.accent}45`,
                backgroundColor: `${brand.accent}12`,
                color: brand.accent,
              }}
            >
              {brand.statusBadge}
            </span>
          </div>
        </div>

        {/* Main 12-col Editorial + Structured Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-8">
          {/* Left Column: Narrative & Explanation */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="mb-5">
                <h2
                  id={`${brand.id}-heading`}
                  className="font-display text-4xl sm:text-5xl text-ivory tracking-tight leading-none mb-2"
                >
                  {brand.name}
                </h2>
                {brand.legalName && brand.legalName !== brand.name && (
                  <p className="font-body text-[11px] font-semibold uppercase tracking-[0.2em] text-silver/80 flex items-center gap-1.5 mb-2">
                    <Building2 size={12} style={{ color: brand.accent }} />
                    {brand.legalName}
                  </p>
                )}
                <p className="font-caption italic text-xl md:text-2xl text-silver">
                  “{brand.tagline}”
                </p>
              </div>

              <div className="w-14 h-px mb-6" style={{ backgroundColor: brand.accent }} />

              <p className="font-body text-base md:text-lg font-medium text-ivory leading-relaxed mb-5">
                {brand.summary}
              </p>

              <div className="space-y-4 mb-6">
                {brand.explanation.map((paragraph, idx) => (
                  <p key={idx} className="body-text text-sm md:text-base leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {brand.transparencyNote && (
              <div className="mt-2 p-4 bg-charcoal border border-ivory/10 flex items-start gap-3">
                <Info size={16} className="text-gold shrink-0 mt-0.5" />
                <p className="font-body text-xs text-silver leading-relaxed">
                  <strong className="text-ivory uppercase tracking-wider text-[10px] mr-1.5">
                    Published Scope &amp; Disclosure:
                  </strong>
                  {brand.transparencyNote}
                </p>
              </div>
            )}
          </div>

          {/* Right Column: Metrics, Offerings, Contact & CTA */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="space-y-6">
              {/* Website Screenshot */}
              <a
                href={brand.url}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="VISIT"
                className="group block aspect-video overflow-hidden bg-graphite border border-ivory/10"
              >
                <img
                  src={brand.image}
                  alt={`${brand.name} website screenshot`}
                  width={1200}
                  height={675}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </a>

              {/* Key Metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3 gap-3">
                {brand.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="p-3.5 bg-charcoal border border-ivory/10"
                  >
                    <p className="font-body text-[10px] font-semibold uppercase tracking-[0.18em] text-silver/80 mb-1">
                      {metric.label}
                    </p>
                    <p className="font-display text-lg text-ivory tracking-wide leading-tight">
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Core Offerings */}
              {brand.offerings.length > 0 && (
                <div className="p-5 bg-charcoal border border-ivory/10">
                  <p
                    className="font-body text-[10px] font-semibold uppercase tracking-[0.25em] mb-4"
                    style={{ color: brand.accent }}
                  >
                    Key Offerings &amp; Capabilities
                  </p>
                  <ul className="space-y-2.5">
                    {brand.offerings.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2
                          size={15}
                          className="shrink-0 mt-0.5"
                          style={{ color: brand.accent }}
                        />
                        <span className="font-body text-xs sm:text-sm text-ivory/90 leading-snug">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Verified Contact Strip */}
              <div className="p-4 bg-graphite/50 border border-ivory/10 space-y-2">
                <div className="flex items-start gap-2.5 text-xs text-silver">
                  <MapPin size={14} className="shrink-0 mt-0.5 text-gold" />
                  <span>{brand.contact.location}</span>
                </div>
                {brand.contact.email && (
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
                    <a
                      href={`mailto:${brand.contact.email}`}
                      className="inline-flex items-center gap-1.5 text-ivory hover:text-gold transition-colors"
                    >
                      <Mail size={13} className="text-gold shrink-0" />
                      {brand.contact.email}
                    </a>
                    {brand.contact.secondaryEmail && (
                      <a
                        href={`mailto:${brand.contact.secondaryEmail}`}
                        className="inline-flex items-center gap-1.5 text-silver hover:text-gold transition-colors"
                      >
                        <Mail size={13} className="text-silver shrink-0" />
                        {brand.contact.secondaryEmail}
                      </a>
                    )}
                  </div>
                )}
                {brand.contact.phone && (
                  <div className="flex items-center gap-2 text-xs">
                    <Phone size={13} className="text-crimson shrink-0" />
                    <a
                      href={`tel:${brand.contact.phone.replace(/\s/g, '')}`}
                      className="text-ivory hover:text-gold transition-colors font-medium"
                    >
                      {brand.contact.phone}
                    </a>
                  </div>
                )}
              </div>
            </div>

            {/* External Visit Button */}
            <a
              href={brand.url}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="VISIT"
              className="w-full inline-flex items-center justify-between px-6 py-4 bg-ivory text-cinemaBlack font-body font-semibold text-xs tracking-[0.2em] uppercase hover:bg-crimson hover:text-white transition-all duration-300 group"
            >
              <span>Visit {brand.domain}</span>
              <ArrowUpRight
                size={16}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
};

const Brands: React.FC = () => {
  const [filter, setFilter] = useState<'all' | BrandCategory>('all');
  const [query, setQuery] = useState('');

  const filteredBrands = useMemo(() => {
    const q = query.trim().toLowerCase();
    return brands.filter((b) => {
      const matchesCategory = filter === 'all' || b.category === filter;
      if (!matchesCategory) return false;
      if (!q) return true;
      const haystack = [
        b.domain,
        b.name,
        b.legalName ?? '',
        b.tagline,
        b.categoryLabel,
        b.summary,
        ...b.explanation,
        ...b.offerings,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [filter, query]);

  const categoryCount = (value: 'all' | BrandCategory): number =>
    value === 'all' ? brands.length : brands.filter((b) => b.category === value).length;

  const handleQuickJump = (brandId: string) => {
    setFilter('all');
    setQuery('');
    window.requestAnimationFrame(() => {
      const el = document.getElementById(brandId);
      if (!el) return;
      const lenis = (
        window as unknown as {
          __lenis?: { scrollTo: (target: HTMLElement | number, opts?: { offset?: number; duration?: number }) => void };
        }
      ).__lenis;
      if (lenis) {
        lenis.scrollTo(el, { offset: -140, duration: 0.9 });
      } else {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  return (
    <>
      {/* ─── Hero ─────────────────────────────────────────────────── */}
      <section className="min-h-[75vh] flex items-end bg-cinemaBlack relative overflow-hidden pt-28 pb-16">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 75% 60% at 78% 28%, #AD761E1E 0%, transparent 60%), radial-gradient(ellipse 60% 60% at 18% 72%, #2563EB18 0%, transparent 55%)',
          }}
        />

        {/* Film corner frame accents */}
        <span className="hidden md:block absolute top-24 left-8 w-8 h-8 border-t-2 border-l-2 border-ivory/20" />
        <span className="hidden md:block absolute top-24 right-8 w-8 h-8 border-t-2 border-r-2 border-ivory/20" />

        <div className="container-wide relative z-10 w-full">
          <div className="flex items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden border border-gold/50 shadow-[0_0_12px_rgba(173,118,30,0.25)] shrink-0">
                <img
                  src="/logo/vk-224.webp"
                  width={224}
                  height={224}
                  alt="Vijay Krishnan"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex items-center gap-2">
                <span className="w-6 h-px bg-gold" />
                <p className="eyebrow text-gold">Brands &amp; Digital Portfolio</p>
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-3 opacity-40">
              <span className="font-display text-xs tracking-widest text-silver">04</span>
              <span className="w-10 h-px bg-silver" />
              <span className="font-display text-xs tracking-widest text-silver">BRANDS</span>
            </div>
          </div>

          <h1 className="font-display text-[64px] sm:text-[90px] md:text-[130px] lg:text-[160px] leading-[0.88] text-ivory tracking-tight mb-8">
            BRANDS &amp;<br />
            <span
              className="text-transparent"
              style={{ WebkitTextStroke: '1.5px rgba(173,118,30,0.85)' }}
            >
              VENTURES.
            </span>
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 border-t border-ivory/10 pt-8 items-end mb-10">
            <p className="lg:col-span-8 body-text text-lg text-ivory/90 leading-relaxed">
              A complete breakdown of all 12 featured brands and websites—covering enterprise software, creator video platforms, Web3 digital assets, film production, talent scouting, luxury watches, haute parfumerie, luxury travel, gold loan advisory, civic initiatives, and education.
            </p>
            <div className="lg:col-span-4 flex flex-wrap items-center gap-8 lg:justify-end">
              <div>
                <span className="font-display text-4xl text-gold leading-none block">
                  {brands.length}
                </span>
                <span className="font-body text-[10px] text-silver uppercase tracking-[0.2em]">
                  Websites Analyzed
                </span>
              </div>
              <div>
                <span className="font-display text-4xl text-crimson leading-none block">05</span>
                <span className="font-body text-[10px] text-silver uppercase tracking-[0.2em]">
                  Core Sectors
                </span>
              </div>
            </div>
          </div>

          {/* Quick-jump domain index */}
          <div className="pt-2">
            <p className="font-body text-[10px] font-semibold uppercase tracking-[0.25em] text-silver/80 mb-3">
              Jump directly to any website
            </p>
            <div className="flex flex-wrap gap-2">
              {brands.map((brand) => (
                <button
                  key={brand.id}
                  type="button"
                  onClick={() => handleQuickJump(brand.id)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-charcoal border border-ivory/10 hover:border-gold text-xs font-body font-medium text-ivory/90 hover:text-gold transition-colors"
                >
                  <span className="font-display text-xs" style={{ color: brand.accent }}>
                    {brand.index}
                  </span>
                  <span>{brand.domain}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Sticky Category Filter & Search ──────────────────────── */}
      <section className="sticky top-16 md:top-20 z-40 bg-cinemaBlack/95 backdrop-blur-md border-y border-ivory/10 py-4">
        <div className="container-wide flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
            {BRAND_CATEGORIES.map((cat) => (
              <button
                key={cat.value}
                type="button"
                onClick={() => setFilter(cat.value)}
                className={`px-4 py-2 font-body text-xs font-semibold tracking-widest uppercase transition-all duration-300 whitespace-nowrap ${
                  filter === cat.value
                    ? 'bg-ivory text-cinemaBlack shadow-sm'
                    : 'text-silver hover:text-ivory hover:bg-graphite'
                }`}
              >
                {cat.label} ({categoryCount(cat.value)})
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search
              size={15}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-silver/70 pointer-events-none"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by domain, brand, topic…"
              aria-label="Filter brands and websites"
              className="w-full bg-charcoal border border-ivory/15 focus:border-gold pl-10 pr-9 py-2 font-body text-xs text-ivory placeholder:text-silver/60 outline-none transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-silver hover:text-ivory p-1"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* ─── Detailed Website Explanations ────────────────────────── */}
      <section className="section-padding bg-charcoal" aria-label="Detailed brand and website profiles">
        <div className="container-wide">
          {filteredBrands.length === 0 ? (
            <div className="bg-cinemaBlack border border-ivory/10 p-12 text-center">
              <p className="eyebrow text-crimson mb-3">No matching websites</p>
              <h2 className="font-display text-4xl text-ivory mb-4">NOTHING FOUND FOR “{query}”</h2>
              <p className="body-text max-w-md mx-auto mb-8">
                Try clearing your search or switching back to all 12 brands and websites.
              </p>
              <button
                type="button"
                onClick={() => {
                  setFilter('all');
                  setQuery('');
                }}
                className="btn-primary text-xs"
              >
                Show All 12 Websites
              </button>
            </div>
          ) : (
            <div className="space-y-10">
              {filteredBrands.map((brand) => (
                <BrandDossierCard key={brand.id} brand={brand} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ─── All 12 Websites Reference Directory ──────────────────── */}
      <section className="section-padding bg-cinemaBlack border-t border-ivory/10" aria-labelledby="directory-heading">
        <div className="container-wide">
          <div id="directory-heading" className="mb-12">
            <SectionHeading
              eyebrow="Quick Directory"
              heading="ALL 12 WEBSITES AT A GLANCE"
              subtext="Direct reference matrix comparing every website’s sector, focus, current status, and live URL."
              accentColor="#AD761E"
            />
          </div>

          <div className="overflow-x-auto border border-ivory/10 bg-charcoal">
            <table className="w-full text-left border-collapse min-w-[760px]">
              <thead>
                <tr className="border-b border-ivory/10 bg-graphite/60">
                  <th className="py-4 px-5 font-body text-[10px] font-semibold uppercase tracking-[0.2em] text-silver">
                    #
                  </th>
                  <th className="py-4 px-5 font-body text-[10px] font-semibold uppercase tracking-[0.2em] text-silver">
                    Domain
                  </th>
                  <th className="py-4 px-5 font-body text-[10px] font-semibold uppercase tracking-[0.2em] text-silver">
                    Brand / Entity
                  </th>
                  <th className="py-4 px-5 font-body text-[10px] font-semibold uppercase tracking-[0.2em] text-silver">
                    Sector
                  </th>
                  <th className="py-4 px-5 font-body text-[10px] font-semibold uppercase tracking-[0.2em] text-silver">
                    Status
                  </th>
                  <th className="py-4 px-5 font-body text-[10px] font-semibold uppercase tracking-[0.2em] text-silver text-right">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ivory/10">
                {brands.map((brand) => (
                  <tr
                    key={brand.id}
                    className="hover:bg-cinemaBlack/60 transition-colors"
                  >
                    <td
                      className="py-4 px-5 font-display text-lg"
                      style={{ color: brand.accent }}
                    >
                      {brand.index}
                    </td>
                    <td className="py-4 px-5 font-body text-xs font-semibold text-ivory">
                      <button
                        type="button"
                        onClick={() => handleQuickJump(brand.id)}
                        className="hover:text-gold underline underline-offset-4 decoration-ivory/20 hover:decoration-gold transition-colors text-left"
                      >
                        {brand.domain}
                      </button>
                    </td>
                    <td className="py-4 px-5">
                      <span className="font-display text-xl text-ivory block leading-tight">
                        {brand.name}
                      </span>
                      <span className="font-body text-xs text-silver line-clamp-1">
                        {brand.tagline}
                      </span>
                    </td>
                    <td className="py-4 px-5 font-body text-xs text-silver">
                      {brand.categoryLabel}
                    </td>
                    <td className="py-4 px-5">
                      <span className="inline-block px-2.5 py-1 bg-cinemaBlack border border-ivory/15 font-body text-[10px] font-semibold uppercase tracking-wider text-ivory/90 whitespace-nowrap">
                        {brand.statusBadge}
                      </span>
                    </td>
                    <td className="py-4 px-5 text-right whitespace-nowrap">
                      <a
                        href={brand.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-body text-xs font-semibold uppercase tracking-wider text-crimson hover:text-gold transition-colors"
                      >
                        Open
                        <ArrowUpRight size={14} />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ─── Closing Collaboration CTA ────────────────────────────── */}
      <section className="section-padding bg-charcoal border-t border-ivory/10 relative overflow-hidden">
        <div className="container-wide relative z-10 text-center max-w-3xl">
          <p className="eyebrow text-crimson mb-4">Partnerships &amp; Enquiries</p>
          <h2 className="font-display text-5xl md:text-7xl text-ivory leading-none mb-6">
            COLLABORATE ACROSS{' '}
            <span
              className="text-transparent"
              style={{ WebkitTextStroke: '1.5px rgba(217,26,60,0.85)' }}
            >
              THE ECOSYSTEM.
            </span>
          </h2>
          <p className="body-text text-base md:text-lg mb-10">
            Interested in technology development with Youpeak Tech, film production with VKS Film Production, or connecting with S Vijay Krishnan? Start the conversation directly.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link to="/contact" className="btn-primary">
              Get in Touch
              <ArrowRight size={16} />
            </Link>
            <Link to="/about" className="btn-secondary">
              About S Vijay Krishnan
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Brands;
