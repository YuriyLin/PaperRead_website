import { Content } from '../i18n/content';
import { DemoPlayer } from './DemoPlayer';

interface HeroProps {
  t: Content['hero'];
  demo: Content['demo'];
  downloadLabel: string;
  onDownload: () => void;
}

export function Hero({ t, demo, downloadLabel, onDownload }: HeroProps) {
  return (
    <section className="hero">
      <div className="in">
        <div className="hero-top">
          <h1>{t.title}</h1>
          <div>
            <p className="muted">{t.text}</p>
            <div className="row">
              <a className="btn pri" href="#install" onClick={onDownload}>
                {downloadLabel}
              </a>
              <a className="btn" href="#install">
                {t.other}
              </a>
            </div>
          </div>
        </div>
        <DemoPlayer t={demo} />
      </div>
    </section>
  );
}
