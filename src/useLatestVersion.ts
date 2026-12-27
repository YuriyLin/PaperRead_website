import { useEffect, useState } from 'react';
import { FALLBACK_VERSION } from './i18n/content';

/** Version of the latest published PaperRead release, so the site follows new releases by itself. */
export function useLatestVersion() {
  const [version, setVersion] = useState(FALLBACK_VERSION);

  useEffect(() => {
    fetch('https://api.github.com/repos/YuriyLin/PaperRead/releases/latest')
      .then((response) => (response.ok ? response.json() : null))
      .then((release) => {
        const found = /^v(\d+\.\d+\.\d+)$/.exec(release?.tag_name ?? '');
        if (found) setVersion(found[1]);
      })
      .catch(() => {}); // Offline or rate limited: keep the fallback.
  }, []);

  return version;
}
