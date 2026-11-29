// Site-wide content: name, contacts, analytics.
export const site = {
  name: 'MarkDo',
  title: 'MarkDo – AI pro firmy: zavedení, školení a automatizace',
  description:
    'Zavedeme AI do firmy tak, aby opravdu šetřila čas: školení, plán a automatizace na míru. Účetní filmové produkce tak ušetřila 60 hodin ročně.',
  ogImage: 'og.png',
  // Who legally runs MarkDo (§ 435 občanského zákoníku: jméno, sídlo, IČO, zápis v evidenci). Contracts are with her.
  operator: {
    name: 'Markéta Jedličková',
    ico: '74980700',
    address: 'U Pergamenky 1640/11b, 170 00 Praha 7',
    registry: 'zapsaná v živnostenském rejstříku',
  },
  email: 'info@markdo.cz',
  emailHref: 'mailto:info@markdo.cz',
  linkedin: [
    { label: 'LinkedIn Markéta', href: 'https://www.linkedin.com/in/marketajedlickova/' },
    { label: 'LinkedIn Dodo', href: 'https://www.linkedin.com/in/dodo-dobrik/' },
  ],
  // Umami Cloud: cookieless visit statistics (cloud.umami.is).
  umamiWebsiteId: 'dbb398b5-652c-4324-aec9-46765539562a',
  privacyUrl: `${import.meta.env.BASE_URL.replace(/\/$/, '')}/osobni-udaje/`,
};

/** Prefixes a path inside /public with the deploy base (e.g. "/markdo/" when served from <user>.github.io/<repo>/). */
export function asset(path: string): string {
  return `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
}

/**
 * Pre-launch password gate. Set `enabled: false` to open the site to everyone.
 * Client-side only (GitHub Pages is static): keeps casual visitors and search engines out,
 * it is not access control – the page source is public.
 */
export const gate = {
  enabled: false,
  // SHA-256 of the password, so the password itself is not stored in the public repo.
  // New hash: printf 'heslo' | shasum -a 256
  passwordSha256: 'ae62fa1246520d267c016a2d1c68d1d4a1eacfd18e81cf5d68f801646b19f9c8',
};
