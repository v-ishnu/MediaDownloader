import type { Metadata } from "next";

import { PolicyLayout } from "@/components/PolicyLayout";

export const metadata: Metadata = {
  title: "Terms of Service — fastmediadownload",
  description:
    "Terms governing acceptable use of fastmediadownload for inspecting and saving publicly accessible media.",
  alternates: { canonical: "/terms-of-service" },
};

export default function TermsOfServicePage() {
  return (
    <PolicyLayout
      title="Terms of Service"
      breadcrumb="Terms of Service"
      description="By using fastmediadownload, you agree to the following terms and acceptable-use requirements."
    >
      <section className="space-y-2">
        <h2 className="text-base font-semibold text-zinc-900">1. Permission &amp; Lawful Use</h2>
        <p>
          You may only use fastmediadownload to download content that you own, have created, or have
          explicit permission from the rights holder to save. Publicly accessible media may still
          be protected by copyright.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="text-base font-semibold text-zinc-900">2. Prohibited Activities</h2>
        <p>
          You agree not to attempt to bypass platform authentication, DRM, or privacy controls,
          abuse server resources, submit malicious URLs, or use automated scraping against this
          service.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="text-base font-semibold text-zinc-900">3. Service Availability</h2>
        <p>
          fastmediadownload is provided &ldquo;as is&rdquo; without warranties of uninterrupted
          availability. External platforms may restrict or change public metadata access at any
          time.
        </p>
      </section>
    </PolicyLayout>
  );
}
