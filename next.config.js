/** @type {import('next').NextConfig} */
const nextConfig = {
  // Inline the small stylesheet into the HTML so it no longer blocks the first
  // paint (and the hero image) with an extra request.
  experimental: { inlineCss: true },
  images: {
    // Fewer cache writes on Vercel Image Optimization: webp only, no 2048/3840
    // widths (the hero still gets 750/828/1080/1200/1920), 30-day cache lifetime.
    formats: ["image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    minimumCacheTTL: 2592000,
    remotePatterns: [
      { protocol: "https", hostname: "**.agoda.net" },
      { protocol: "https", hostname: "pix*.agoda.net" },
      { protocol: "https", hostname: "**.trvl-media.com" },
      { protocol: "https", hostname: "**.bstatic.com" },
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "cf.shopee.co.th" },
      { protocol: "https", hostname: "down-bs-th.img.susercontent.com" },
      { protocol: "https", hostname: "down-th.img.susercontent.com" },
      { protocol: "https", hostname: "down-zl-th.img.susercontent.com" },
    ],
  },
  async redirects() {
    return [
      // /guides/pai was misleading — its content was always Mae Hong Son.
      // Renamed the slug on 2026-09-25; 301 so any inbound links keep working.
      { source: "/guides/pai", destination: "/guides/mae-hong-son", permanent: true },
      { source: "/zh/guides/pai", destination: "/zh/guides/mae-hong-son", permanent: true },
      { source: "/guides/khao-sok-&-chew-lan-lake", destination: "/guides/khao-sok-cheow-lan-lake", permanent: true },
      { source: "/zh/guides/khao-sok-&-chew-lan-lake", destination: "/zh/guides/khao-sok-cheow-lan-lake", permanent: true },
    ];
  },
};

module.exports = nextConfig;
