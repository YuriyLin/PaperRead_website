import { useEffect, useState } from 'react';
import { getContent, Lang, Platform } from './i18n/content';
import { useLatestVersion } from './useLatestVersion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FeatureDeck } from './components/FeatureDeck';
import { InstallGuide } from './components/InstallGuide';
import { AiChoices, Closing, Compare, DataFolder, Faq, Footer, More } from './components/InfoSections';

const THEME_KEY = 'paperread-theme';

/** The visitor's desktop system, or null on phones and tablets, which have no app to install. */
function detectDesktop(): Exclude<Platform, 'docker'> | null {
  const ua = navigator.userAgent.toLowerCase();
  if (/android|iphone|ipad|mobile/.test(ua)) return null;
  if (ua.includes('mac')) return 'macos';
  if (ua.includes('linux')) return 'linux';
  return 'windows';
}

export default function App() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));
  const [lang, setLang] = useState<Lang>('zh');
  const [desktop] = useState(detectDesktop);
  const [platform, setPlatform] = useState<Platform>(desktop ?? 'windows');
  const [message, setMessage] = useState('');
  const version = useLatestVersion();

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    try {
      localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light');
    } catch {
      // Storage can be blocked; the theme still applies to this visit.
    }
  }, [dark]);

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-Hant' : 'en';
  }, [lang]);

  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(''), 2400);
    return () => clearTimeout(timer);
  }, [message]);

  const t = getContent(lang, version);
  const downloadLabel = t.downloadFor[desktop ?? 'any'];
  const showDesktop = () => setPlatform(desktop ?? 'windows');

  return (
    <div id="top">
      <Navbar
        t={t.nav}
        dark={dark}
        version={version}
        onToggleTheme={() => setDark(!dark)}
        onToggleLang={() => setLang(lang === 'zh' ? 'en' : 'zh')}
      />
      <main>
        <Hero t={t.hero} demo={t.demo} downloadLabel={downloadLabel} onDownload={showDesktop} />
        <FeatureDeck t={t.features} />
        <Compare t={t.compare} />
        <AiChoices t={t.ai} />
        <DataFolder t={t.data} />
        <InstallGuide t={t.install} active={platform} onSelect={setPlatform} onMessage={setMessage} />
        <Faq t={t.faq} />
        <More t={t.more} />
        <Closing t={t.close} downloadLabel={downloadLabel} onDownload={showDesktop} />
      </main>
      <Footer t={t.footer} />
      <div className="message" role="status">
        {message && <span>{message}</span>}
      </div>
    </div>
  );
}
