const createNextIntlPlugin = require('next-intl/plugin');

const withNextIntl = createNextIntlPlugin('./i18n/request.ts');

/** @type {import('next').NextConfig} */
const supabaseHost = (() => {
  try {
    return new URL(process.env.NEXT_PUBLIC_SUPABASE_URL ?? '').hostname;
  } catch {
    return null;
  }
})();

// One address for the site. NEXT_PUBLIC_SITE_URL names it (lib/constants.ts
// builds canonical, sitemap and llms.txt URLs from the same value), and the
// other www/non-www form of that host moves to it.
const siteUrl = (() => {
  try {
    return new URL(process.env.NEXT_PUBLIC_SITE_URL ?? '');
  } catch {
    return new URL('https://arustay.com');
  }
})();
const otherHost = siteUrl.hostname.startsWith('www.')
  ? siteUrl.hostname.slice(4)
  : `www.${siteUrl.hostname}`;

const nextConfig = {
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: otherHost }],
        destination: `${siteUrl.origin}/:path*`,
        permanent: true,
      },
    ];
  },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      ...(supabaseHost
        ? [{ protocol: 'https', hostname: supabaseHost }]
        : []),
    ],
  },
};

module.exports = withNextIntl(nextConfig);
