# SEO_BASELINE.md

Baseline audit of `/Users/vishnu/Debuggers/Apps/Media_Downloader/frontend`.

## Discovered Routes (Pre-Optimization)
- `/` (Homepage) — title: `"MediaFlow — Multi-Platform Video & Audio Downloader"`, no `metadataBase`, no explicit canonical, no JSON-LD, no OpenGraph/Twitter override at page level.
- **23 Dedicated Feature Pages** (all static, each exporting unique `title`, `description`, `alternates.canonical`):
  - YouTube (5): `/youtube-video-downloader`, `/youtube-shorts-downloader`, `/youtube-thumbnail-downloader`, `/youtube-to-mp3`, `/youtube-to-mp4`
  - Facebook (6): `/facebook-video-downloader`, `/facebook-reels-downloader`, `/facebook-post-downloader`, `/facebook-photo-downloader`, `/facebook-profile-picture-downloader`, `/facebook-to-mp3`
  - Instagram (7): `/instagram-reels-downloader`, `/instagram-video-downloader`, `/instagram-photo-downloader`, `/instagram-carousel-downloader`, `/instagram-post-downloader`, `/instagram-profile-picture-downloader`, `/instagram-to-mp3`
  - TikTok (5): `/tiktok-video-downloader`, `/tiktok-photo-downloader`, `/tiktok-slideshow-downloader`, `/tiktok-profile-picture-downloader`, `/tiktok-to-mp3`
- **Metadata routes**: `/sitemap.xml`, `/robots.txt`.

## Gaps Identified
1. Missing `metadataBase` in `layout.tsx` (needed for absolute canonical/OG URLs).
2. Missing required policy/trust pages for AdSense compliance: `/about`, `/contact`, `/privacy-policy`, `/terms-of-service`, `/copyright`, `/disclaimer`.
3. Missing structured data (`WebSite`, `BreadcrumbList`, `FAQPage`).
4. Missing configurable Google AdSense layer (`config/ads.ts`, `components/ads/GoogleAdSense.tsx`) and `/public/ads.txt` instructions.
5. `sitemap.xml` does not yet include the 6 policy pages.
6. Footer lacks links to policy/trust pages.
