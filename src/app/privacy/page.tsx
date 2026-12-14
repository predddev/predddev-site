import type { Metadata } from "next";
import Image from "next/image";
import { asset } from "@/lib/asset";
import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "Privacy policy | PREDDDEV",
  description:
    "How PREDDDEV handles Firebase Analytics, contact lead submissions, and browser storage.",
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#000000] px-4 py-16 text-[#FFFFFF] md:px-8 md:py-24">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg border border-[#272727] bg-[#181818] px-3 py-2 button-sm text-[#FFFFFF] predd-transition-color hover:bg-[#272727] active:scale-[0.98]"
        >
          <ArrowLeft size={16} weight="bold" aria-hidden="true" />
          <span>Back to home</span>
        </Link>

        <article className="mt-8 rounded-3xl border border-[#272727] bg-[#181818] p-6 md:p-8">
          <div className="flex items-center gap-3">
            <Image
              src={asset("/PREDDDEV_circle.png")}
              alt="PREDDDEV mark"
              width={40}
              height={40}
              className="h-10 w-10 rounded-full object-cover"
            />
            <span className="caption-3 text-[#9B9B9B]">PREDDDEV Legal</span>
          </div>

          <h1 className="heading-2 mt-6 text-[#FFFFFF]">Privacy policy</h1>
          <p className="caption-2 mt-2 text-[#9B9B9B]">
            Last updated December 2026
          </p>

          <div className="mt-8 flex flex-col gap-6">
            <section>
              <h2 className="heading-5 text-[#FFFFFF]">
                Firebase Analytics and consent
              </h2>
              <p className="body-3 mt-2 text-[#A3A3A3]">
                PREDDDEV uses Firebase Analytics to understand page visits and
                lead submission events. You can disable analytics collection at
                any time from the privacy banner on the landing page.
              </p>
            </section>

            <section>
              <h2 className="heading-5 text-[#FFFFFF]">
                Contact lead submissions
              </h2>
              <p className="body-3 mt-2 text-[#A3A3A3]">
                When you submit the inquiry form on the landing page, your
                name, email address, and project message are stored in Google
                Cloud Firestore under the leads collection so our team can reply
                to your request.
              </p>
            </section>

            <section>
              <h2 className="heading-5 text-[#FFFFFF]">
                Browser storage preference
              </h2>
              <p className="body-3 mt-2 text-[#A3A3A3]">
                A local storage entry remembers whether you accepted or disabled
                analytics collection on your browser so the notice does not
                reappear on every visit.
              </p>
            </section>
          </div>
        </article>
      </div>
    </main>
  );
}
