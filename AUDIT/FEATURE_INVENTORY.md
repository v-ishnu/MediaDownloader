# FEATURE_INVENTORY.md

All discovered implemented features across the 4 platforms:
- **YouTube**: Video downloader, Shorts downloader, Thumbnail downloader, YouTube to MP3, YouTube to MP4, quality/resolution selection, audio bitrate selection, format catalog.
- **Facebook**: Video downloader, Reels downloader, Post downloader (`/share/p/`, `/posts/`), Photo downloader, Album downloader, Profile picture downloader, Cover photo support, Facebook to MP3, safe share redirects (`fb.watch`, `/share/{r,v,p}/`).
- **Instagram**: Reels downloader, Video downloader (`/tv/`), Post downloader (`/p/`, `/share/p/`), Photo downloader, Carousel downloader (single + multi + mixed media + ZIP), Profile picture downloader (SSR OpenGraph + JSON + `web_profile_info` fallback), Instagram to MP3.
- **TikTok**: Video downloader, Photo downloader (`/photo/`), Slideshow/carousel downloader (with ZIP), Profile picture downloader (`/@username`), TikTok to MP3, short link redirects (`vm.tiktok.com`, `vt.tiktok.com`).
- **Cross-cutting**: Dedicated 23 App Router SEO pages, responsive Header dropdowns, Footer tool directory, `sitemap.xml`, `robots.txt`, TTL-based temp storage with active-stream protection, IP sliding-window rate limiting.
