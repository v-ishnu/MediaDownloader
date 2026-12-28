import type { Metadata } from "next";

import { PolicyLayout } from "@/components/PolicyLayout";

export const metadata: Metadata = {
  title: "Privacy Policy — fastmediadownload",
  description:
    "How fastmediadownload handles submitted URLs, temporary files, rate limiting, and optional advertising cookies.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <PolicyLayout
      title="Privacy Policy"
      breadcrumb="Privacy Policy"
      description="How fastmediadownload processes requests, temporary files, and optional third-party services."
    >
      <section className="space-y-2">
        <h2 className="text-base font-semibold text-zinc-900">1. No Accounts Required</h2>
        <p>
          fastmediadownload does not require account creation, login credentials, or personal profiles to
          use the service. We do not request or collect social media passwords or cookies.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="text-base font-semibold text-zinc-900">2. Temporary Processing &amp; Deletion</h2>
        <p>
          Submitted URLs are processed solely to inspect public metadata and prepare the requested
          download. Temporary media files and thumbnails are stored with random tokens and
          automatically deleted after a short expiration period.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="text-base font-semibold text-zinc-900">3. Rate Limiting &amp; Operational Logs</h2>
        <p>
          Client IP addresses may be temporarily processed in memory for abuse prevention and rate
          limiting. Standard server logs exclude cookies, credentials, and private session data.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="text-base font-semibold text-zinc-900">4. Advertising &amp; Cookies</h2>
        <p>
          If Google AdSense is enabled on this deployment, Google and its partners may use cookies
          to serve ads based on prior visits to this or other websites. Users can manage ad
          personalization settings in their Google Account or browser preferences.
        </p>
      </section>
    </PolicyLayout>
  );
}
