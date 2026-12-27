import { KeyboardEvent, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Content } from '../i18n/content';

const SLIDES = `${import.meta.env.BASE_URL}paperread/slides/`;
/** Screens that are not a full 16:10 app window need their own framing. */
const FRAME: Record<string, string> = { epub: ' pad', epubdark: ' pad', tpl: ' fit', tplnew: ' fit' };

export function FeatureDeck({ t }: { t: Content['features'] }) {
  const { slides, groups } = t;
  const [index, setIndex] = useState(0);
  const [viewIndex, setViewIndex] = useState(0);
  const [used, setUsed] = useState(false);
  const deck = useRef<HTMLDivElement>(null);
  const thumbs = useRef<HTMLDivElement>(null);

  const slide = slides[index];
  const view = slide.views[viewIndex];
  const wrap = (i: number) => (i + slides.length) % slides.length;
  const show = (i: number) => {
    setIndex(wrap(i));
    setViewIndex(0);
  };

  // Load the neighbouring pictures once someone starts using the deck.
  useEffect(() => {
    if (!used) return;
    [slides[index], slides[wrap(index + 1)], slides[wrap(index - 1)]].forEach((s, i) =>
      s.views.slice(0, i ? 1 : undefined).forEach((v) => {
        new Image().src = `${SLIDES}${v.image}.webp`;
      })
    );
  }, [used, index]);

  // Keep the current thumbnail visible without moving the page.
  useEffect(() => {
    const row = thumbs.current;
    const current = row?.querySelector<HTMLElement>('[aria-current]');
    if (!row || !current) return;
    const left = current.getBoundingClientRect().left - row.getBoundingClientRect().left;
    if (left < 0 || left + current.offsetWidth > row.clientWidth) row.scrollLeft += left - row.clientWidth / 2;
  }, [index]);

  const onKeyDown = (e: KeyboardEvent) => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!step) return;
    e.preventDefault();
    show(index + step);
    deck.current?.focus({ preventScroll: true });
  };

  let n = 0;
  return (
    <section id="features">
      <div className="in">
        <h2>{t.title}</h2>
        <p className="lead">
          {t.lead}
          <span className="wide-only">{t.leadKeys}</span>
        </p>
        <div
          ref={deck}
          className="deck"
          tabIndex={0}
          role="group"
          aria-label={t.deck}
          onKeyDown={onKeyDown}
          onPointerEnter={() => setUsed(true)}
          onFocus={() => setUsed(true)}
        >
          <div className="slide">
            <div className="txt">
              <h3>{slide.title}</h3>
              <p>{slide.text}</p>
              <ul>
                {slide.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <div className="views">
                {slide.views.length > 1 &&
                  slide.views.map((v, i) => (
                    <button key={v.image} type="button" aria-pressed={i === viewIndex} onClick={() => setViewIndex(i)}>
                      {v.label}
                    </button>
                  ))}
              </div>
              <div className="pager">
                <button type="button" aria-label={t.prev} onClick={() => show(index - 1)}>
                  <ChevronLeft aria-hidden="true" />
                </button>
                <button type="button" aria-label={t.next} onClick={() => show(index + 1)}>
                  <ChevronRight aria-hidden="true" />
                </button>
                <span aria-live="polite">
                  {index + 1} / {slides.length}
                </span>
              </div>
            </div>
            <div className={`pic${FRAME[view.image] ?? ''}`}>
              <img
                src={`${SLIDES}${view.image}.webp`}
                alt={view.label && view.label !== slide.name ? `${slide.name}: ${view.label}` : slide.name}
                loading="lazy"
              />
            </div>
          </div>
          <div className="thumbs" ref={thumbs}>
            {groups.map((group) => (
              <div key={group.name}>
                <h4>{group.name}</h4>
                <span>
                  {slides.slice(n, (n += group.count)).map((s) => {
                    const i = slides.indexOf(s);
                    return (
                      <button key={s.id} type="button" aria-current={i === index || undefined} onClick={() => show(i)}>
                        <img src={`${SLIDES}thumbs/${s.views[0].image}.webp`} alt="" loading="lazy" />
                        {s.name}
                      </button>
                    );
                  })}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
