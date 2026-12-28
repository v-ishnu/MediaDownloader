import type { Metadata } from "next";

import { PolicyLayout } from "@/components/PolicyLayout";

export const metadata: Metadata = {
  title: "Copyright & DMCA Policy — fastmediadownload",
  description:
    "fastmediadownload respects intellectual property rights and does not host permanent copies of third-party media.",
  alternates: { canonical: "/copyright" },
};

export default function CopyrightPage() {
  return (
    <PolicyLayout
      title="Copyright & DMCA Policy"
      breadcrumb="Copyright"
      description="Intellectual property notice and user responsibility statement."
    >
      <section className="space-y-2">
        <h2 className="text-base font-semibold text-zinc-900">No Permanent Media Hosting</h2>
        <p>
          fastmediadownload does not host, archive, index, or redistribute copyrighted media libraries.
          Files requested by users are transiently processed from publicly accessible third-party
          URLs and automatically removed after expiry.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="text-base font-semibold text-zinc-900">User Responsibility</h2>
        <p>
          Users are solely responsible for ensuring they hold the necessary rights or permission
          before downloading or reusing any media retrieved through this utility.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="text-base font-semibold text-zinc-900">Rights-Holder Requests</h2>
        <p>
          If you believe this service is being misused to infringe your rights, please contact the
          site operator with the relevant URLs and proof of ownership so appropriate action can be
          taken.
        </p>
      </section>
    </PolicyLayout>
  );
}
