import { useRef, useState } from 'react';
import './App.css';

const categoryOptions = [
  'All',
  'Acquisition Failures',
  'Turnarounds',
  'Seller Risk',
  'Fraud',
  'Deal Structure',
  'Operational Fragility',
  'Pricing / Revenue',
  'Ownership Pivots',
];

const videoLibrary = [
  {
    id: 'complexity-hides-fragility',
    youtubeId: 'RNUNdIxcG_8',
    youtubeUrl: 'https://youtu.be/RNUNdIxcG_8',
    title: 'Complexity Hides Fragility: Losing a $20m Business',
    category: 'Acquisition Failures',
    summary:
      'A post-acquisition story about how layered complexity and weak quality-of-earnings thinking can quietly break a once-healthy business.',
    duration: '23 min',
    tags: ['QoE', 'Operational Fragility', 'Deal Structure'],
    whyItMatters:
      'It shows how weak diligence around operating complexity can turn a large business into a fragile one much faster than buyers expect.',
    keyLesson:
      'When the numbers look acceptable but the operating engine is messy, complexity becomes a hidden risk multiplier.',
  },
  {
    id: 'seven-year-collapse',
    youtubeId: 'BYGP2JgLBAY',
    youtubeUrl: 'https://youtu.be/BYGP2JgLBAY',
    title: 'The 7 Year Collapse of an SBA Acquisition',
    category: 'Acquisition Failures',
    summary:
      'An SBA deal that turned into a long unwind, showing how financing, timing, and execution errors can compound over years.',
    duration: '26 min',
    tags: ['Deal Structure', 'Debt', 'Acquisition Failures'],
    whyItMatters:
      'This case shows how seemingly survivable issues can harden into a full collapse when the operating model never stabilizes.',
    keyLesson:
      'A fragile acquisition rarely fails all at once; it deteriorates through repeated decisions that never fully reset the path.',
  },
  {
    id: 'rebuilding-from-collapse',
    youtubeId: 'TP0lvdwDxdM',
    youtubeUrl: 'https://youtu.be/TP0lvdwDxdM',
    title: 'Rebuilding from 80% Collapse to Mid 7 Figures Revenue',
    category: 'Turnarounds',
    summary:
      'A recovery case on rebuilding after an 80 percent collapse by tightening systems, pacing decisions, and earning back stability.',
    duration: '29 min',
    tags: ['Turnarounds', 'Pricing / Revenue', 'Operational Fragility'],
    whyItMatters:
      'It focuses on the discipline required after the damage is already done, which is often more valuable than a clean success story.',
    keyLesson:
      'Recovery usually starts with steadier systems and fewer bad decisions, not a dramatic single fix.',
  },
  {
    id: 'fraudulent-seller',
    youtubeId: 'sDJ01TgPi88',
    youtubeUrl: 'https://youtu.be/sDJ01TgPi88',
    title: 'How to Recover from a Fraudulent Seller',
    category: 'Seller Risk',
    summary:
      'An operator lesson in unwinding bad assumptions, legal fallout, and trust damage after buying from a fraudulent seller.',
    duration: '21 min',
    tags: ['Seller Risk', 'Fraud', 'Deal Structure'],
    whyItMatters:
      'It reframes seller fraud as an operating and trust crisis, not just a legal issue discovered after closing.',
    keyLesson:
      'When diligence misses integrity risk, the buyer inherits cleanup work that can dominate the entire first chapter of ownership.',
  },
  {
    id: 'twenty-one-months-stability',
    youtubeId: 'DEOY-QcDJok',
    youtubeUrl: 'https://youtu.be/DEOY-QcDJok',
    title: '21 Months to Stability Buying a $1.2m SDE Business',
    category: 'Deal Structure',
    summary:
      'A patient post-close case on how nearly two years of operating discipline finally created stability in a small business acquisition.',
    duration: '24 min',
    tags: ['Deal Structure', 'Operational Fragility', 'Acquisition Failures'],
    whyItMatters:
      'It gives a more realistic picture of how long stable ownership can take when a small business needs disciplined post-close cleanup.',
    keyLesson:
      'Buying the business is the fast part; creating stability is usually the longer operating project.',
  },
  {
    id: 'reinvent-candle-manufacturer',
    youtubeId: 'vp_HFXcI4Ug',
    youtubeUrl: 'https://youtu.be/vp_HFXcI4Ug',
    title: 'How to Reinvent a $1m Candle Manufacturer',
    category: 'Turnarounds',
    summary:
      'A turnaround story focused on repositioning, product mix, and operational reinvention inside a tired manufacturing business.',
    duration: '19 min',
    tags: ['Turnarounds', 'Pricing / Revenue', 'Operational Fragility'],
    whyItMatters:
      'It shows that reinvention often comes from changing what the business is truly good at, not just pushing harder on the old model.',
    keyLesson:
      'Turnarounds improve when operators simplify the offer and rebuild around the parts of the business that still have leverage.',
  },
  {
    id: 'fedex-and-fencing',
    youtubeId: 'KjzauGUk6bo',
    youtubeUrl: 'https://youtu.be/KjzauGUk6bo',
    title: 'FedEx & Fencing: A Pivot into Ownership',
    category: 'Ownership Pivots',
    summary:
      'A founder path change that shows what it looks like to leave one track, buy into another, and learn ownership in real time.',
    duration: '17 min',
    tags: ['Ownership Pivots', 'Deal Structure', 'Operational Fragility'],
    whyItMatters:
      'It captures the emotional and operational reality of pivoting into ownership instead of treating the move like a simple career upgrade.',
    keyLesson:
      'Ownership pivots work best when the buyer respects the learning curve instead of underestimating it.',
  },
  {
    id: 'back-from-the-brink',
    youtubeId: 'RhipYb3EjwQ',
    youtubeUrl: 'https://youtu.be/RhipYb3EjwQ',
    title: 'Back from the Brink: When Everybody Quits on Day 1',
    category: 'Operational Fragility',
    summary:
      'A brutal day-one collapse and the recovery work required when the team disappears and the business has to be rebuilt from scratch.',
    duration: '22 min',
    tags: ['Operational Fragility', 'Turnarounds', 'Fraud'],
    whyItMatters:
      'This is the kind of operating shock that exposes whether a business has any real resilience underneath the handoff.',
    keyLesson:
      'In a full-team failure, the first win is restoring continuity, not chasing optimization.',
  },
];

const guardianLinks = {
  homepage: 'https://www.guardianduediligence.com/',
  publicFails: 'https://www.guardianduediligence.com/12-public-diligence-fails',
  sampleReport:
    'https://www.guardianduediligence.com/downloads/quality-of-earnings-report',
  services: 'https://resources.guardianduediligence.com/services',
};

const getThumbnailUrl = (youtubeId) =>
  `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`;

const getEmbedUrl = (youtubeId) =>
  `https://www.youtube.com/embed/${youtubeId}?rel=0&modestbranding=1&playsinline=1`;

function ArrowIcon({ className = 'icon' }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

function ExternalIcon({ className = 'icon' }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14 5h5v5" />
      <path d="M10 14 19 5" />
      <path d="M19 13v4a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h4" />
    </svg>
  );
}

function App() {
  const discoveryRef = useRef(null);
  const featuredRef = useRef(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedVideoId, setSelectedVideoId] = useState(videoLibrary[0].id);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredVideos = videoLibrary.filter((video) => {
    const matchesCategory =
      activeCategory === 'All' ||
      video.category === activeCategory ||
      video.tags.includes(activeCategory);
    const matchesQuery =
      normalizedQuery.length === 0 ||
      [video.title, video.category, video.summary, video.tags.join(' ')]
        .join(' ')
        .toLowerCase()
        .includes(normalizedQuery);

    return matchesCategory && matchesQuery;
  });

  const featuredVideo = filteredVideos.length
    ? filteredVideos.find((video) => video.id === selectedVideoId) ??
      filteredVideos[0]
    : null;

  const libraryVideos = featuredVideo
    ? filteredVideos.filter((video) => video.id !== featuredVideo.id)
    : [];

  const isFilteredView =
    activeCategory !== 'All' || normalizedQuery.length > 0;

  const scrollBehavior = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'auto'
      : 'smooth';

  const scrollToSection = (ref) => {
    ref.current?.scrollIntoView({
      behavior: scrollBehavior(),
      block: 'start',
    });
  };

  const focusFeatured = () => {
    if (!featuredRef.current) {
      return;
    }

    featuredRef.current.scrollIntoView({
      behavior: scrollBehavior(),
      block: 'start',
    });

    requestAnimationFrame(() => {
      featuredRef.current?.focus();
    });
  };

  const handleSelectVideo = (videoId) => {
    setSelectedVideoId(videoId);
    focusFeatured();
  };

  const resetDiscovery = () => {
    setActiveCategory('All');
    setSearchQuery('');
  };

  const resultsLabel = normalizedQuery
    ? `${filteredVideos.length} matches for "${searchQuery.trim()}"`
    : activeCategory === 'All'
      ? `${videoLibrary.length} public diligence cases`
      : `${filteredVideos.length} stories in ${activeCategory}`;

  return (
    <div className="guardian-page">
      <main className="page-shell">
        <div className="guardian-strip">
          <div className="guardian-strip__context">
            <span className="guardian-strip__badge">Guardian Knowledge Center</span>
            <span className="guardian-strip__label">Public Diligence Fails</span>
          </div>
          <div className="guardian-strip__actions">
            <a href={guardianLinks.homepage} target="_blank" rel="noreferrer">
              Guardian Due Diligence
            </a>
            <a href={guardianLinks.publicFails} target="_blank" rel="noreferrer">
              View 12 Public Diligence Fails
            </a>
          </div>
        </div>

        <section className="hero-panel">
          <div className="hero-copy">
            <h1 className="hero-title">Consequences of Mediocre QoEs</h1>
            <p className="hero-summary">
              A structured learning system built around real founder stories,
              operator mistakes, and the lessons buyers should learn before the
              next deal goes wrong.
            </p>

            <div className="hero-actions">
              <button
                type="button"
                className="pill-button pill-button--gold"
                onClick={() => scrollToSection(featuredRef)}
              >
                Start with Featured Case
                <ArrowIcon />
              </button>
              <button
                type="button"
                className="pill-button pill-button--secondary"
                onClick={() => scrollToSection(discoveryRef)}
              >
                Browse Public Fails
              </button>
            </div>
          </div>
        </section>

        <section ref={discoveryRef} className="discovery-shell">
          <div className="discovery-bar">
            <div className="discovery-head">
              <div className="discovery-copy">
                <span className="eyebrow eyebrow--dark">Discovery</span>
                <p>{resultsLabel}</p>
              </div>
              {isFilteredView ? (
                <button
                  type="button"
                  className="utility-button"
                  onClick={resetDiscovery}
                >
                  Reset
                </button>
              ) : null}
            </div>

            <div className="discovery-controls">
              <div className="filter-track" role="tablist" aria-label="Case categories">
                {categoryOptions.map((category) => {
                  const isActive = activeCategory === category;

                  return (
                    <button
                      key={category}
                      type="button"
                      className={`filter-pill ${isActive ? 'filter-pill--active' : ''}`}
                      aria-pressed={isActive}
                      onClick={() => setActiveCategory(category)}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              <div className="search-field">
                <label htmlFor="library-search" className="sr-only">
                  Search public diligence cases
                </label>
                <input
                  id="library-search"
                  type="search"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Search seller risk, operational fragility, or pricing"
                />
              </div>
            </div>
          </div>
        </section>

        <section
          ref={featuredRef}
          tabIndex={-1}
          aria-labelledby="featured-title"
          className="featured-section"
        >
          {featuredVideo ? (
            <>
              <div className="featured-header">
                <span className="eyebrow">Featured case</span>
                <h2 id="featured-title" className="featured-title">
                  {featuredVideo.title}
                </h2>
                <p className="featured-meta">
                  {featuredVideo.category} / {featuredVideo.duration}
                </p>
              </div>

              <div className="featured-intro">
                <div className="lesson-highlight">
                  <span className="featured-note__label">Key lesson</span>
                  <p className="lesson-highlight__text">{featuredVideo.keyLesson}</p>
                </div>
                <p className="featured-summary">{featuredVideo.summary}</p>
              </div>

              <div className="featured-grid">
                <div className="media-module media-module--primary">
                  <div className="media-module__header">
                    <span className="media-label">Guardian breakdown</span>
                  </div>
                  <div className="video-frame">
                    <div className="video-ratio">
                      <iframe
                        src={getEmbedUrl(featuredVideo.youtubeId)}
                        title={featuredVideo.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                      />
                    </div>
                  </div>
                </div>

                <div className="media-module media-module--secondary">
                  <div className="media-module__header">
                    <span className="media-label">Original story</span>
                  </div>
                  {featuredVideo.originalUrl ? (
                    <div className="media-module__content">
                      <a
                        className="media-module__link"
                        href={featuredVideo.originalUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <img
                          src={getThumbnailUrl(featuredVideo.youtubeId)}
                          alt={`Preview for original story: ${featuredVideo.title}`}
                        />
                      </a>
                      <a
                        className="text-link"
                        href={featuredVideo.originalUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Watch original
                        <ExternalIcon />
                      </a>
                    </div>
                  ) : (
                    <div className="media-fallback">
                      <p className="media-fallback__label">Original story unavailable</p>
                      <p className="media-fallback__copy">
                        Guardian&apos;s breakdown is available now. Original source
                        media has not been linked for this public case yet.
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="featured-support">
                <span className="featured-note__label">Why this matters</span>
                <p>{featuredVideo.whyItMatters}</p>
              </div>

              <div className="featured-actions">
                <a
                  className="text-link"
                  href={featuredVideo.youtubeUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Open on YouTube
                  <ExternalIcon />
                </a>
              </div>
            </>
          ) : (
            <div className="empty-state">
              <span className="eyebrow">No matching case</span>
              <h2 className="empty-state__title">Nothing matches this filter set.</h2>
              <p className="empty-state__copy">
                Reset the discovery row or broaden the search to bring the full
                Guardian learning set back into view.
              </p>
              <button
                type="button"
                className="text-link"
                onClick={resetDiscovery}
              >
                Reset discovery
                <ArrowIcon />
              </button>
            </div>
          )}
        </section>

        <section aria-labelledby="library-heading" className="library-section">
          <div className="library-header">
            <div>
              <span className="eyebrow">Case library</span>
              <h2 id="library-heading" className="library-heading">
                Explore more public diligence cases
              </h2>
            </div>
            <p className="library-intro">
              Continue through the remaining cases once you have reviewed the
              featured lesson.
            </p>
          </div>

          {libraryVideos.length > 0 ? (
            <div className="library-grid">
              {libraryVideos.map((video) => (
                <article key={video.id} className="library-card">
                  <button
                    type="button"
                    className="thumbnail-button"
                    onClick={() => handleSelectVideo(video.id)}
                    aria-label={`View case: ${video.title}`}
                  >
                    <img
                      src={getThumbnailUrl(video.youtubeId)}
                      alt={`Thumbnail for ${video.title}`}
                      loading="lazy"
                    />
                  </button>

                  <div className="card-body">
                    <div className="card-copy">
                      <h3 className="card-title">{video.title}</h3>
                      <p className="card-outcome">{video.keyLesson}</p>
                    </div>

                    <div className="card-footer">
                      <button
                        type="button"
                        className="card-action"
                        onClick={() => handleSelectVideo(video.id)}
                      >
                        View Case
                        <ArrowIcon />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : featuredVideo ? (
            <div className="library-empty">
              <p>
                The current filter leaves just the featured case in view. Reset
                discovery to restore the full learning grid.
              </p>
              <button
                type="button"
                className="text-link"
                onClick={resetDiscovery}
              >
                Reset filters
                <ArrowIcon />
              </button>
            </div>
          ) : null}
        </section>

        <section className="guardian-cta">
          <div className="guardian-cta__copy">
            <span className="eyebrow">Guardian follow-up</span>
            <h2 className="guardian-cta__title">
              Need help spotting these risks in a real deal?
            </h2>
            <p className="guardian-cta__text">
              Explore Guardian&apos;s Quality of Earnings approach or review a
              sample report to see how these issues show up before a buyer gets
              hurt.
            </p>
          </div>
          <div className="guardian-cta__actions">
            <a
              className="text-link"
              href={guardianLinks.sampleReport}
              target="_blank"
              rel="noreferrer"
            >
              View Sample Report
              <ExternalIcon />
            </a>
            <a
              className="text-link"
              href={guardianLinks.services}
              target="_blank"
              rel="noreferrer"
            >
              Explore QoE Services
              <ExternalIcon />
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
