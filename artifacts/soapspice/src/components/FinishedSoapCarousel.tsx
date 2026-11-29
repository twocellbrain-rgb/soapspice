import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play, Sparkles } from 'lucide-react';
import { Link } from 'wouter';
import { publishedSoapmakingPosts } from '@/data/published-soapmaking-posts';

const finishedSoapPosts = publishedSoapmakingPosts.filter(
  (post) => post.kind === 'recipe' && post.image,
);

function carouselImageAlt(alt: string) {
  return alt
    .replace(/^Two AI-generated views of /i, 'Two views of ')
    .replace(/^AI-generated (?:illustration|views?) of /i, '');
}

export default function FinishedSoapCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (isPaused || isHovered || isFocused || prefersReducedMotion || finishedSoapPosts.length < 2) return;
    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % finishedSoapPosts.length);
    }, 5500);
    return () => window.clearInterval(interval);
  }, [isFocused, isHovered, isPaused, prefersReducedMotion]);

  if (finishedSoapPosts.length === 0) return null;

  const activePost = finishedSoapPosts[activeIndex];
  const image = activePost.image!;
  const showPrevious = () => setActiveIndex((current) => (current - 1 + finishedSoapPosts.length) % finishedSoapPosts.length);
  const showNext = () => setActiveIndex((current) => (current + 1) % finishedSoapPosts.length);

  return (
    <section className="sc-finished" aria-labelledby="sc-finished-title">
      <div className="sc-finished-head">
        <div>
          <span className="sc-eyebrow"><Sparkles size={14} aria-hidden="true" /> Made from the recipes</span>
          <h2 id="sc-finished-title">Finished bars, fresh inspiration.</h2>
        </div>
        <p>Explore the soaps featured in our recipes, then open a guide to see the ingredients and steps.</p>
      </div>

      <div
        className="sc-finished-carousel"
        role="region"
        aria-roledescription="carousel"
        aria-label="Finished soaps from SoapSpice recipes"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocusCapture={() => setIsFocused(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setIsFocused(false);
        }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.article
            key={activePost.slug}
            className="sc-finished-slide"
            role="group"
            aria-roledescription="slide"
            aria-label={`${activeIndex + 1} of ${finishedSoapPosts.length}: ${activePost.title}`}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.28 }}
          >
            <Link href={`/recipes/${activePost.slug}`} className="sc-finished-image-link" aria-label={`Read ${activePost.title}`}>
              <img
                src={image.src}
                alt={carouselImageAlt(image.alt)}
                width={image.width}
                height={image.height}
                loading="eager"
              />
            </Link>
            <div className="sc-finished-copy">
              <div className="sc-finished-meta"><span>RECIPE</span><i aria-hidden="true" /> SOAPSPICE JOURNAL</div>
              <h3>{activePost.title}</h3>
              <p>{activePost.excerpt}</p>
              <Link href={`/recipes/${activePost.slug}`} className="sc-finished-link">
                Open the recipe <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </motion.article>
        </AnimatePresence>

        <div className="sc-finished-controls" aria-label="Carousel controls">
          <span className="sc-finished-count" aria-live="polite">
            <strong>{String(activeIndex + 1).padStart(2, '0')}</strong>
            <span aria-hidden="true"> / </span>
            {String(finishedSoapPosts.length).padStart(2, '0')}
          </span>
          <div className="sc-finished-buttons">
            <button type="button" onClick={showPrevious} aria-label="Show previous finished soap">
              <ChevronLeft size={19} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setIsPaused((paused) => !paused)}
              aria-label={isPaused ? 'Resume automatic rotation' : 'Pause automatic rotation'}
              aria-pressed={isPaused}
            >
              {isPaused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
            </button>
            <button type="button" onClick={showNext} aria-label="Show next finished soap">
              <ChevronRight size={19} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
