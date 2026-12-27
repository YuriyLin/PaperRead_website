import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { Pause, Play } from 'lucide-react';
import { CHAPTER_SECONDS, Content } from '../i18n/content';
import { PaperSheets } from './PaperSheets';

const STARTS = CHAPTER_SECONDS.map((_, i) => CHAPTER_SECONDS.slice(0, i).reduce((sum, s) => sum + s, 0));
const PHONE = '(max-width: 640px)';
const MEDIA = `${import.meta.env.BASE_URL}paperread/demo/`;

const lastIndex = (starts: number[], t: number) => Math.max(0, starts.filter((start) => t >= start).length - 1);

function usePhone() {
  return useSyncExternalStore(
    (notify) => {
      const query = matchMedia(PHONE);
      query.addEventListener('change', notify);
      return () => query.removeEventListener('change', notify);
    },
    () => matchMedia(PHONE).matches
  );
}

export function DemoPlayer({ t }: { t: Content['demo'] }) {
  const phone = usePhone();
  const video = useRef<HTMLVideoElement>(null);
  const bars = useRef<(HTMLSpanElement | null)[]>([]);
  const time = useRef(0);
  // What the visitor asked for. The video also stops while it is off screen.
  const wanted = useRef(!matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [playing, setPlaying] = useState(false);
  const [chapter, setChapter] = useState(0);
  const [caption, setCaption] = useState(0);

  const { chapters } = t;
  const sync = useCallback(() => {
    if (!video.current) return;
    time.current = video.current.currentTime;
    const at = lastIndex(STARTS, time.current);
    const local = time.current - STARTS[at];
    setChapter(at);
    setCaption(lastIndex(chapters[at].captions.map(([start]) => start), local));
    bars.current.forEach((bar, i) => {
      const done = i < at ? 1 : i > at ? 0 : Math.min(1, local / CHAPTER_SECONDS[at]);
      if (bar) bar.style.transform = `scaleX(${done})`;
    });
  }, [chapters]);

  useEffect(() => {
    if (!playing) return;
    let frame = 0;
    const tick = () => {
      sync();
      frame = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(frame);
  }, [playing, sync]);

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) el.pause();
        else if (wanted.current) el.play().catch(() => {}); // Autoplay may be blocked; the button still works.
      },
      { threshold: 0.35 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [phone]);

  const play = () => {
    wanted.current = true;
    video.current?.play().catch(() => {});
  };
  const toggle = () => {
    if (!playing) return play();
    wanted.current = false;
    video.current?.pause();
  };
  const seek = (seconds: number) => {
    if (video.current) video.current.currentTime = seconds;
    play();
  };

  const file = phone ? 'demo-phone.mp4' : 'demo.mp4';
  const PlayIcon = playing ? Pause : Play;

  return (
    <div id="demo" role="group" aria-label={t.label}>
      <PaperSheets />
      <div className="win">
        <video
          key={file}
          ref={video}
          className="stage"
          src={MEDIA + file}
          poster={`${MEDIA}${phone ? 'poster-phone' : 'poster'}.webp`}
          aria-label={t.video}
          muted
          loop
          playsInline
          preload="metadata"
          onClick={toggle}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onSeeked={sync}
          onLoadedMetadata={(e) => {
            // Keep the position when a rotated phone switches between the two versions.
            if (time.current) e.currentTarget.currentTime = time.current;
          }}
        />
      </div>
      <div className="demo-ctl">
        <p className="demo-cap">{chapters[chapter].captions[caption]?.[1]}</p>
        <button className="ico" type="button" onClick={toggle}>
          <PlayIcon aria-hidden="true" fill="currentColor" strokeWidth={1.5} />
          <span>{playing ? t.pause : t.play}</span>
        </button>
        <button className="ico" type="button" onClick={() => seek(0)}>
          {t.replay}
        </button>
      </div>
      <div className="chapters">
        {chapters.map((item, i) => (
          <button
            key={item.name}
            className="chapter"
            type="button"
            aria-current={i === chapter || undefined}
            onClick={() => seek(STARTS[i] + 0.02)}
          >
            <span className="bar">
              <span
                ref={(el) => {
                  bars.current[i] = el;
                }}
              />
            </span>
            {item.name}
          </button>
        ))}
      </div>
    </div>
  );
}
