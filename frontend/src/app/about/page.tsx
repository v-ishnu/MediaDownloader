import type { Metadata } from "next";

import { PolicyLayout } from "@/components/PolicyLayout";

export const metadata: Metadata = {
  title: "About Us — fastmediadownload",
  description:
    "Learn about fastmediadownload, an independent utility for inspecting and saving publicly accessible media from YouTube, Facebook, Instagram, and TikTok.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <PolicyLayout
      title="About fastmediadownload"
      breadcrumb="About Us"
      description="An independent, privacy-focused web utility for inspecting and saving publicly accessible media."
    >
      <section className="space-y-2">
        <h2 className="text-base font-semibold text-zinc-900">What fastmediadownload Does</h2>
        <p>
          fastmediadownload helps users inspect real, publicly exposed video, audio, thumbnail, and image
          metadata from YouTube, Facebook, Instagram, and TikTok links without requiring an account
          or browser extension.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="text-base font-semibold text-zinc-900">Independent Service</h2>
        <p>
          fastmediadownload is an independent tool and is not affiliated with, endorsed by, or sponsored by
          YouTube, Google, Facebook, Instagram, Meta, or TikTok. All platform names and trademarks
          belong to their respective owners.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="text-base font-semibold text-zinc-900">Compliance &amp; Privacy</h2>
        <p>
          fastmediadownload does not bypass login walls, private account restrictions, DRM, or CAPTCHA
          gates. Temporary downloaded files are served using short-lived tokens and deleted
          automatically after expiration.
        </p>
      </section>
    </PolicyLayout>
  );
}
