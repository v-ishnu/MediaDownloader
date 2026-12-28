import type { Metadata } from "next";

import { PolicyLayout } from "@/components/PolicyLayout";

export const metadata: Metadata = {
  title: "Disclaimer — fastmediadownload",
  description:
    "Independence notice and technical limitations for fastmediadownload.",
  alternates: { canonical: "/disclaimer" },
};

export default function DisclaimerPage() {
  return (
    <PolicyLayout
      title="Disclaimer"
      breadcrumb="Disclaimer"
      description="Important notices regarding platform independence and technical limitations."
    >
      <section className="space-y-2">
        <h2 className="text-base font-semibold text-zinc-900">Non-Affiliation Notice</h2>
        <p>
          fastmediadownload is an independent service and is not affiliated with, endorsed by, or connected
          to YouTube, Google, Facebook, Instagram, Meta, TikTok, or ByteDance.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="text-base font-semibold text-zinc-900">Public Access Limitations</h2>
        <p>
          fastmediadownload does not guarantee that every URL can be inspected or downloaded. Platforms
          frequently restrict unauthenticated access, apply rate limits, or gate personal posts
          and private profiles behind login walls. fastmediadownload does not bypass those restrictions.
        </p>
      </section>
    </PolicyLayout>
  );
}
