import { lookup } from 'node:dns/promises';
import { isIP } from 'node:net';

import type { NextApiRequest, NextApiResponse } from 'next';

type Finding = {
  detail: string;
  label: string;
  status: 'found' | 'needs-attention';
};

type PublicPage = {
  html: string;
  url: URL;
};

const MAX_HTML_BYTES = 750_000;
const MAX_REDIRECTS = 3;

const isPrivateIpv4 = (address: string) => {
  const octets = address.split('.').map(Number);
  const first = octets[0] ?? -1;
  const second = octets[1] ?? -1;

  return (
    first === 0 ||
    first === 10 ||
    first === 127 ||
    first >= 224 ||
    (first === 100 && second >= 64 && second <= 127) ||
    (first === 169 && second === 254) ||
    (first === 172 && second >= 16 && second <= 31) ||
    (first === 192 && second === 168) ||
    (first === 192 && second === 0) ||
    (first === 198 && (second === 18 || second === 19)) ||
    (first === 198 && second === 51) ||
    (first === 203 && second === 0)
  );
};

const isPrivateAddress = (address: string) => {
  if (isIP(address) === 4) {
    return isPrivateIpv4(address);
  }

  const normalized = address.toLowerCase();

  return (
    normalized === '::1' ||
    normalized.startsWith('fc') ||
    normalized.startsWith('fd') ||
    normalized.startsWith('fe80:') ||
    normalized.startsWith('::ffff:')
  );
};

const assertPublicHost = async (hostname: string) => {
  if (hostname === 'localhost' || hostname.endsWith('.local')) {
    throw new Error('Please enter a public website address.');
  }

  if (isIP(hostname)) {
    if (isPrivateAddress(hostname)) {
      throw new Error('Please enter a public website address.');
    }

    return;
  }

  const addresses = await lookup(hostname, { all: true, verbatim: true });

  if (
    !addresses.length ||
    addresses.some(({ address }) => isPrivateAddress(address))
  ) {
    throw new Error('Please enter a public website address.');
  }
};

const normalizeUrl = (website: string) => {
  const candidate = /^https?:\/\//i.test(website)
    ? website.trim()
    : `https://${website.trim()}`;
  const url = new URL(candidate);

  if (
    !['http:', 'https:'].includes(url.protocol) ||
    url.username ||
    url.password
  ) {
    throw new Error('Please enter a standard public website URL.');
  }

  return url;
};

const fetchPublicPageAtUrl = async (
  currentUrl: URL,
  redirectsRemaining: number,
): Promise<PublicPage> => {
  await assertPublicHost(currentUrl.hostname);

  const response = await fetch(currentUrl, {
    headers: { 'User-Agent': 'PresenceCheck/1.0 (+website-baseline)' },
    redirect: 'manual',
    signal: AbortSignal.timeout(8_000),
  });

  if (response.status >= 300 && response.status < 400) {
    const location = response.headers.get('location');

    if (!location) {
      throw new Error('This website redirected without a destination.');
    }

    if (redirectsRemaining === 0) {
      throw new Error('This website redirected too many times.');
    }

    return fetchPublicPageAtUrl(
      new URL(location, currentUrl),
      redirectsRemaining - 1,
    );
  }

  if (!response.ok) {
    throw new Error('This website could not be reached right now.');
  }

  const contentType = response.headers.get('content-type') || '';
  const contentLength = Number(response.headers.get('content-length') || 0);

  if (!contentType.includes('text/html') || contentLength > MAX_HTML_BYTES) {
    throw new Error('This URL did not return a standard web page.');
  }

  return {
    html: (await response.text()).slice(0, MAX_HTML_BYTES),
    url: currentUrl,
  };
};

const fetchPublicPage = (website: string) =>
  fetchPublicPageAtUrl(normalizeUrl(website), MAX_REDIRECTS);

const getTitle = (html: string) => {
  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);

  return titleMatch?.[1]?.replace(/\s+/g, ' ').trim() || '';
};

const hasMetaDescription = (html: string) =>
  (html.match(/<meta\b[^>]*>/gi) || []).some(
    (tag) =>
      /(?:name|property)\s*=\s*["']?(?:description|og:description)/i.test(
        tag,
      ) && /content\s*=\s*["'][^"']+/i.test(tag),
  );

const createFindings = (html: string, url: URL): Finding[] => {
  const title = getTitle(html);
  const hasH1 = /<h1\b[^>]*>[\s\S]*?<\/h1>/i.test(html);
  const hasDescription = hasMetaDescription(html);
  const hasViewport = /<meta\b[^>]*name\s*=\s*["']viewport["'][^>]*>/i.test(
    html,
  );
  const hasContactAction =
    /(?:contact us|book (?:now|online)|request (?:a )?quote|call us|get started)/i.test(
      html,
    );
  const hasContactDetails =
    /(?:\+?\d[\d\s().-]{7,}\d|[\w.+-]+@[\w-]+\.[\w.-]+)/i.test(html);
  const hasSocialLinks =
    /(?:facebook\.com|instagram\.com|linkedin\.com|youtube\.com)/i.test(html);
  const hasLocalSchema =
    /(?:LocalBusiness|ProfessionalService|HomeAndConstructionBusiness|Store)/i.test(
      html,
    ) && /application\/ld\+json/i.test(html);

  return [
    {
      detail:
        url.protocol === 'https:'
          ? 'Your homepage uses HTTPS.'
          : 'Switch to HTTPS to protect visitors and build trust.',
      label: 'Secure connection',
      status: url.protocol === 'https:' ? 'found' : 'needs-attention',
    },
    {
      detail: title
        ? `Found: “${title.slice(0, 80)}”.`
        : 'Add a clear page title that names your business and service.',
      label: 'Page title',
      status: title ? 'found' : 'needs-attention',
    },
    {
      detail: hasDescription
        ? 'A search snippet description was found.'
        : 'Add a short description that explains who you help and where.',
      label: 'Search description',
      status: hasDescription ? 'found' : 'needs-attention',
    },
    {
      detail: hasH1
        ? 'A main page heading was found.'
        : 'Add one clear main heading to the homepage.',
      label: 'Main heading',
      status: hasH1 ? 'found' : 'needs-attention',
    },
    {
      detail: hasViewport
        ? 'The page includes a mobile viewport setting.'
        : 'Add a mobile viewport setting so the page can adapt to smaller screens.',
      label: 'Mobile basics',
      status: hasViewport ? 'found' : 'needs-attention',
    },
    {
      detail:
        hasContactAction || hasContactDetails
          ? 'A contact signal was found on the homepage.'
          : 'Make it easy to call, email, book or request a quote.',
      label: 'Contact path',
      status:
        hasContactAction || hasContactDetails ? 'found' : 'needs-attention',
    },
    {
      detail: hasSocialLinks
        ? 'At least one public social profile link was found.'
        : 'Link to the social profiles you actively maintain.',
      label: 'Social profile links',
      status: hasSocialLinks ? 'found' : 'needs-attention',
    },
    {
      detail: hasLocalSchema
        ? 'Local business structured data was found.'
        : 'Consider adding local business structured data once your core details are accurate.',
      label: 'Local business details',
      status: hasLocalSchema ? 'found' : 'needs-attention',
    },
  ];
};

const checkHandler = async (req: NextApiRequest, res: NextApiResponse) => {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({ error: 'Method not allowed.' });
    return;
  }

  const website = typeof req.body?.website === 'string' ? req.body.website : '';

  if (!website.trim()) {
    res.status(400).json({ error: 'Enter a website URL to continue.' });
    return;
  }

  try {
    const { html, url } = await fetchPublicPage(website);
    const findings = createFindings(html, url);
    const score = findings.reduce(
      (total, finding) => total + (finding.status === 'found' ? 12.5 : 0),
      0,
    );
    const roundedScore = Math.round(score);

    res.setHeader('Cache-Control', 'no-store');
    res.status(200).json({
      findings,
      score: roundedScore,
      summary:
        roundedScore >= 75
          ? 'You have a solid website baseline.'
          : 'You have a few clear places to improve.',
      url: url.hostname,
    });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : 'We could not check this website right now.';

    res.status(400).json({ error: message });
  }
};

export default checkHandler;
