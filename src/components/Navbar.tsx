import { useRef } from 'react';
import { Menu, X } from 'lucide-react';
import { Content, REPO } from '../i18n/content';
import { Brand } from './Brand';

interface NavbarProps {
  t: Content['nav'];
  dark: boolean;
  version: string;
  onToggleTheme: () => void;
  onToggleLang: () => void;
}

export function Navbar({ t, dark, version, onToggleTheme, onToggleLang }: NavbarProps) {
  const menu = useRef<HTMLDialogElement>(null);
  const themeLabel = dark ? t.toLight : t.toDark;
  const closeMenu = () => menu.current?.close();

  return (
    <>
      <header>
        <div className="in">
          <Brand version={version} />
          <nav aria-label={t.label}>
            {t.links.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
          <a className="tool" href={REPO} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <button className="tool" type="button" onClick={onToggleLang} aria-label={t.otherLangLabel}>
            {t.otherLang}
          </button>
          <button className="tool" type="button" onClick={onToggleTheme}>
            {themeLabel}
          </button>
          <a className="btn pri" href="#install">
            {t.download}
          </a>
          <button className="menu-btn" type="button" aria-label={t.openMenu} onClick={() => menu.current?.showModal()}>
            <Menu aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* A native dialog keeps focus inside and closes with Escape. */}
      <dialog ref={menu} className="menu" aria-label={t.menu}>
        <div>
          {t.menu}
          <button className="menu-btn" type="button" aria-label={t.closeMenu} onClick={closeMenu}>
            <X aria-hidden="true" />
          </button>
        </div>
        {t.links.map((link) => (
          <a key={link.href} href={link.href} onClick={closeMenu}>
            {link.label}
          </a>
        ))}
        <a href={REPO} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        <button type="button" onClick={onToggleLang} aria-label={t.otherLangLabel}>
          {t.otherLang}
        </button>
        <button type="button" onClick={onToggleTheme}>
          {themeLabel}
        </button>
      </dialog>
    </>
  );
}
