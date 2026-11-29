import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play, Sparkles } from 'lucide-react';
import { Link } from 'wouter';
import { publishedSoapmakingPosts } from '@/data/published-soapmaking-posts';

const finishedSoapPosts = publishedSoapmakingPosts.filter(
  (post) => post.kind === 'recipe' && post.image,
);

const slideVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? 44 : -44,
    rotateY: direction > 0 ? 6 : -6,
    scale: 0.985,
  }),
  center: { opacity: 1, x: 0, rotateY: 0, scale: 1 },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? -44 : 44,
    rotateY: direction > 0 ? -6 : 6,
    scale: 0.985,
  }),
};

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
  const [slideDirection, setSlideDirection] = useState(1);
  const readyImages = useRef(new Set<number>([0]));
  const imageLoads = useRef(new Map<number, Promise<void>>());
  const pendingIndex = useRef<{ index: number; direction: number } | null>(null);
  const isMounted = useRef(true);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    isMounted.current = true;
    return () => { isMounted.current = false; };
  }, []);

  const preloadImage = useCallback((index: number) => {
    if (readyImages.current.has(index)) return Promise.resolve();
    const existingLoad = imageLoads.current.get(index);
    if (existingLoad) return existingLoad;

    const image = new Image();
    const load = new Promise<void>((resolve) => {
      let finished = false;
      const markReady = () => {
        if (finished) return;
        finished = true;
        readyImages.current.add(index);
        if (isMounted.current && pendingIndex.current?.index === index) {
          setSlideDirection(pendingIndex.current.direction);
          pendingIndex.current = null;
          setActiveIndex(index);
        }
        resolve();
      };

      image.onload = () => {
        void image.decode().catch(() => undefined).then(markReady);
      };
      image.onerror = markReady;
      image.src = finishedSoapPosts[index].image!.src;
      if (image.complete && image.naturalWidth > 0) markReady();
    });

    imageLoads.current.set(index, load);
    return load;
  }, []);

  useEffect(() => {
    if (finishedSoapPosts.length > 1) {
      void preloadImage((activeIndex + 1) % finishedSoapPosts.length);
    }
  }, [activeIndex, preloadImage]);

  const moveTo = (index: number, direction: number) => {
    if (readyImages.current.has(index)) {
      pendingIndex.current = null;
      setSlideDirection(direction);
      setActiveIndex(index);
      return;
    }
    pendingIndex.current = { index, direction };
    void preloadImage(index);
  };

  useEffect(() => {
    if (isPaused || isHovered || isFocused || prefersReducedMotion || finishedSoapPosts.length < 2) return;
    const interval = window.setInterval(() => {
      moveTo((activeIndex + 1) % finishedSoapPosts.length, 1);
    }, 5500);
    return () => window.clearInterval(interval);
  }, [activeIndex, isFocused, isHovered, isPaused, prefersReducedMotion]);

  if (finishedSoapPosts.length === 0) return null;

  const activePost = finishedSoapPosts[activeIndex];
  const image = activePost.image!;
  const showPrevious = () => moveTo((activeIndex - 1 + finishedSoapPosts.length) % finishedSoapPosts.length, -1);
  const showNext = () => moveTo((activeIndex + 1) % finishedSoapPosts.length, 1);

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
        <div className="sc-finished-stage">
          <AnimatePresence mode="sync" initial={false} custom={slideDirection}>
            <motion.article
              key={activePost.slug}
              className="sc-finished-slide"
              custom={slideDirection}
              role="group"
              aria-roledescription="slide"
              aria-label={`${activeIndex + 1} of ${finishedSoapPosts.length}: ${activePost.title}`}
              variants={slideVariants}
              initial={prefersReducedMotion ? false : 'enter'}
              animate="center"
              exit={prefersReducedMotion ? undefined : 'exit'}
              transition={{ duration: prefersReducedMotion ? 0 : 0.62, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link href={`/recipes/${activePost.slug}`} className="sc-finished-image-link" aria-label={`Read ${activePost.title}`}>
                <img
                  className="sc-finished-image-backdrop"
                  src={image.src}
                  alt=""
                  aria-hidden="true"
                  width={image.width}
                  height={image.height}
                  loading="eager"
                />
                <img
                  className="sc-finished-image-main"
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
        </div>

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
