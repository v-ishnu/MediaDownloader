import type { Metadata } from "next";
import Link from "next/link";

import { PolicyLayout } from "@/components/PolicyLayout";

export const metadata: Metadata = {
  title: "Contact Us — fastmediadownload",
  description: "How to reach the site operator for support, feedback, or copyright inquiries.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <PolicyLayout
      title="Contact Us"
      breadcrumb="Contact"
      description="Questions, bug reports, or copyright inquiries regarding fastmediadownload."
    >
      <section className="space-y-2">
        <h2 className="text-base font-semibold text-zinc-900">General &amp; Copyright Inquiries</h2>
        <p>
          fastmediadownload does not host user-uploaded media libraries or store permanent copies of third-party
          content. All downloads are generated transiently on request and deleted automatically.
        </p>
        <p>
          To configure a public contact email for your deployment, update this page with your
          verified operator email address before submitting the site for Google AdSense review.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="text-base font-semibold text-zinc-900">Related Policies</h2>
        <p>
          Please review our{" "}
          <Link href="/copyright" className="font-medium text-zinc-900 underline underline-offset-2">
            Copyright &amp; DMCA Policy
          </Link>{" "}
          and{" "}
          <Link href="/privacy-policy" className="font-medium text-zinc-900 underline underline-offset-2">
            Privacy Policy
          </Link>{" "}
          for more details.
        </p>
      </section>
    </PolicyLayout>
  );
}
