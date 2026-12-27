import { Content, REPO } from '../i18n/content';
import { Brand } from './Brand';

const external = { target: '_blank', rel: 'noopener noreferrer' };

export function Compare({ t }: { t: Content['compare'] }) {
  return (
    <section className="white">
      <div className="in">
        <h2>{t.title}</h2>
        <table>
          <thead>
            <tr>
              <td />
              <th scope="col">{t.usual}</th>
              <th scope="col">{t.here}</th>
            </tr>
          </thead>
          <tbody>
            {t.rows.map((row) => (
              <tr key={row.name}>
                <th scope="row">{row.name}</th>
                <td data-label={t.usual}>{row.usual}</td>
                <td data-label={t.here}>{row.here}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function AiChoices({ t }: { t: Content['ai'] }) {
  return (
    <section id="ai">
      <div className="in">
        <h2>{t.title}</h2>
        <p className="lead">{t.lead}</p>
        <div className="ways">
          {t.ways.map((way) => (
            <div key={way.name}>
              <h3>{way.name}</h3>
              <p>{way.text}</p>
              <b>{way.note}</b>
            </div>
          ))}
        </div>
        <div className="mineru">
          <div>
            <h3>{t.mineru.title}</h3>
            {t.mineru.text.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
          <img src={`${import.meta.env.BASE_URL}paperread/slides/mineru.webp`} alt={t.mineru.alt} loading="lazy" />
        </div>
      </div>
    </section>
  );
}

export function DataFolder({ t }: { t: Content['data'] }) {
  return (
    <section className="white" id="data">
      <div className="in two">
        <pre aria-label={t.tree}>
          <b>~/PaperRead</b>
          {`
├── papers/
├── annotations/
│   └── attention-2017.json
├── notes/
│   └── attention-2017.md
└── reading-paths.json`}
        </pre>
        <div>
          <h2>{t.title}</h2>
          <dl>
            {t.items.map((item) => (
              <div key={item.name}>
                <dt>{item.name}</dt>
                <dd>{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

export function Faq({ t }: { t: Content['faq'] }) {
  return (
    <section id="faq">
      <div className="in faq">
        <h2>{t.title}</h2>
        <div>
          {t.items.map((item, i) => (
            <details key={item.q} open={i === 0}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function More({ t }: { t: Content['more'] }) {
  return (
    <section className="white">
      <div className="in three">
        {t.map((item) => (
          <div key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
            <a href={item.href} {...external}>
              {item.link}
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

interface ClosingProps {
  t: Content['close'];
  downloadLabel: string;
  onDownload: () => void;
}

export function Closing({ t, downloadLabel, onDownload }: ClosingProps) {
  return (
    <section className="close">
      <div className="in">
        <h2>{t.title}</h2>
        <a className="btn pri" href="#install" onClick={onDownload}>
          {downloadLabel}
        </a>
        <a className="btn" href={REPO} {...external}>
          {t.github}
        </a>
      </div>
    </section>
  );
}

export function Footer({ t }: { t: Content['footer'] }) {
  return (
    <footer>
      <div className="in">
        <div className="who">
          <Brand />
          <small>{t.credits}</small>
        </div>
        {t.links.map((link) => (
          <a key={link.label} href={link.href} {...external}>
            {link.label}
          </a>
        ))}
      </div>
    </footer>
  );
}
