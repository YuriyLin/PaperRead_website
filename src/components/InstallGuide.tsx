import { KeyboardEvent, useRef } from 'react';
import { Content, Platform, RELEASES } from '../i18n/content';

const PLATFORMS: Platform[] = ['windows', 'macos', 'linux', 'docker'];

interface InstallGuideProps {
  t: Content['install'];
  active: Platform;
  onSelect: (platform: Platform) => void;
  onMessage: (text: string) => void;
}

export function InstallGuide({ t, active, onSelect, onMessage }: InstallGuideProps) {
  const tabs = useRef<HTMLDivElement>(null);
  const platform = t.platforms[active];

  const onKeyDown = (e: KeyboardEvent) => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (PLATFORMS.indexOf(active) + step + PLATFORMS.length) % PLATFORMS.length;
    onSelect(PLATFORMS[next]);
    (tabs.current?.children[next] as HTMLElement).focus();
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(platform.code ?? '');
      onMessage(t.copied);
    } catch {
      onMessage(t.copyFailed);
    }
  };

  return (
    <section className="install" id="install">
      <div className="in">
        <h2>{t.title}</h2>
        <p className="lead">{t.lead}</p>
        <div className="box">
          <div ref={tabs} className="plat" role="tablist" aria-label={t.tabs} onKeyDown={onKeyDown}>
            {PLATFORMS.map((id) => (
              <button
                key={id}
                id={`tab-${id}`}
                type="button"
                role="tab"
                aria-selected={id === active}
                aria-controls="install-panel"
                tabIndex={id === active ? 0 : -1}
                onClick={() => onSelect(id)}
              >
                {t.platforms[id].name}
              </button>
            ))}
          </div>
          <div className="pane" id="install-panel" role="tabpanel" aria-labelledby={`tab-${active}`}>
            <p>{platform.text}</p>
            {platform.code && <pre tabIndex={0}>{platform.code}</pre>}
            <div className="row">
              {active === 'docker' ? (
                <button className="btn pri" type="button" onClick={copy}>
                  {platform.action}
                </button>
              ) : (
                <a className="btn pri" href={RELEASES} target="_blank" rel="noopener noreferrer">
                  {platform.action}
                </a>
              )}
              <span>{platform.note}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
