/** @type {import('next').NextConfig} */
const config = {
  distDir: process.env.NEXT_DIST_DIR || ".next",
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
    async redirects() {
      return [
        { source: "/about-us", destination: "/about", permanent: true },
        { source: "/contact-us", destination: "/contact", permanent: true },
        { source: "/posts/privacy-policy", destination: "/privacy", permanent: true },
        { source: "/privacy-policy", destination: "/privacy", permanent: true },
        { source: "/posts/terms-of-service", destination: "/terms", permanent: true },
        { source: "/terms-of-service", destination: "/terms", permanent: true },
        { source: "/posts/disclaimer", destination: "/disclaimer", permanent: true },
        {
          source: "/posts/home-improvement-why-wilsons-face-was-never-shown-real-reason",
          destination: "/posts/why-wilsons-face-was-never-shown-home-improvement",
          permanent: true,
        },
        {
          source: "/posts/now-and-then-beverly-hills-90210-cast",
          destination: "/posts/beverly-hills-90210-cast-then-and-now-where-are-they-today",
          permanent: true,
        },
        {
          source: "/posts/beverly-hills-90210-cast-then-and-now",
          destination: "/posts/beverly-hills-90210-cast-then-and-now-where-are-they-today",
          permanent: true,
        },
        {
          source: "/posts/full-house-cast-then-and-now-untold-secrets-olsen-twins",
          destination: "/posts/full-house-cast-then-and-now",
          permanent: true,
        },
        {
          source: "/posts/home-improvement-cast-then-and-now",
          destination: "/posts/home-improvement-cast-then-and-now-where-are-they-in-2026",
          permanent: true,
        },
        {
          source: "/posts/saved-by-the-bell-dustin-diamond-tragedy-backstage-secrets",
          destination: "/posts/saved-by-the-bell-cast-then-and-now",
          permanent: true,
        },
        {
          source: "/posts/full-house-secrets-heartbreaking-tragedies-cast-today",
          destination: "/posts/full-house-cast-then-and-now",
          permanent: true,
        },
        {
          source: "/posts/beverly-hills-90210",
          destination: "/posts/beverly-hills-90210-cast-then-and-now-where-are-they-today",
          permanent: true,
        },
        {
          source: "/posts/beverly-hills-90210-cast-where-are-they-now",
          destination: "/posts/beverly-hills-90210-cast-then-and-now-where-are-they-today",
          permanent: true,
        },
        {
          source: "/posts/beverly-hills-90210-cast-where-are-they-now-in-2024",
          destination: "/posts/beverly-hills-90210-cast-then-and-now-where-are-they-today",
          permanent: true,
        },
        {
          source: "/posts/beverly-hills-90210-untold-secrets-feuds-heartbreaks",
          destination: "/posts/beverly-hills-90210-cast-then-and-now-where-are-they-today",
          permanent: true,
        },
        {
          source: "/posts/brenda-vs-kelly-beverly-hills-90210-love-triangle",
          destination: "/posts/beverly-hills-90210-cast-then-and-now-where-are-they-today",
          permanent: true,
        },
        {
          source: "/posts/10-beverly-hills-90210-hidden-secrets-and-behind-the-scenes-facts-fans-never-kne",
          destination: "/posts/beverly-hills-90210-cast-then-and-now-where-are-they-today",
          permanent: true,
        },
        {
          source: "/posts/why-beverly-hills-90210-was-truly-the-defining-teen-drama-of-the-1990s",
          destination: "/posts/beverly-hills-90210-cast-then-and-now-where-are-they-today",
          permanent: true,
        },
        {
          source: "/posts/fresh-prince-of-bel-air-cast-then-and-now-untold-secrets",
          destination: "/posts/fresh-prince-cast-then-and-now",
          permanent: true,
        },
        {
          source: "/posts/uncle-phil-and-aunt-viv-fresh-prince-true-story-feud-secrets",
          destination: "/posts/fresh-prince-cast-then-and-now",
          permanent: true,
        },
        {
          source: "/posts/fresh-prince-untold-secrets-uncle-phil-feud",
          destination: "/posts/fresh-prince-cast-then-and-now",
          permanent: true,
        },
        {
          source: "/posts/boy-meets-world-what-happened-to-mr-turner-real-reason",
          destination: "/posts/boy-meets-world-cast-then-and-now",
          permanent: true,
        },
        {
          source: "/posts/family-matters-cast-then-and-now-where-are-they-today",
          destination: "/posts/family-matters-cast-then-and-now",
          permanent: true,
        },
        {
          source: "/posts/dawsons-creek-cast-then-and-now-where-are-they-today",
          destination: "/posts/dawsons-creek-cast-then-and-now-2026",
          permanent: true,
        },
        {
          source: "/posts/forgotten-90s-tv-shows",
          destination: "/posts/15-forgotten-90s-tv-shows",
          permanent: true,
        },
        {
          source: "/posts/90s-tv-shows-that-deserve-a-reboot",
          destination: "/posts/10-forgotten-90s-sitcoms-reboot",
          permanent: true,
        },
        {
          source: "/:slug(full-house-cast-then-and-now|saved-by-the-bell-cast-then-and-now|family-matters-cast-then-and-now|boy-meets-world-cast-then-and-now|fresh-prince-cast-then-and-now|friends-cast-then-and-now|top-20-90s-sitcoms|15-forgotten-90s-tv-shows|best-90s-cartoon-themes|why-90s-tv-was-better|15-iconic-90s-cartoons-childhood|10-forgotten-90s-sitcoms-reboot|90s-teen-drama-love-triangles|30-mind-blowing-90s-tv-behind-the-scenes-secrets)",
          destination: "/posts/:slug",
          permanent: true,
        },
      ];
    },
  images: { remotePatterns: [{ protocol: "https", hostname: "**" }] },
  async headers() {
    return [
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/_next/static/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default config;
