import type { Metadata } from "next";
import Image from "next/image";
import { asset } from "@/lib/asset";
import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "Terms of use | PREDDDEV",
  description:
    "Terms governing the PREDDDEV website and open source repositories.",
};

export default function TermsPage() {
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

          <h1 className="heading-2 mt-6 text-[#FFFFFF]">Terms of use</h1>
          <p className="caption-2 mt-2 text-[#9B9B9B]">
            Last updated December 2026
          </p>

          <div className="mt-8 flex flex-col gap-6">
            <section>
              <h2 className="heading-5 text-[#FFFFFF]">
                Open source software licenses
              </h2>
              <p className="body-3 mt-2 text-[#A3A3A3]">
                Each PREDDDEV package or utility hosted on GitHub is governed by
                the license file inside its repository. Review that license
                before redistributing or modifying source code.
              </p>
            </section>

            <section>
              <h2 className="heading-5 text-[#FFFFFF]">
                Documentation and availability
              </h2>
              <p className="body-3 mt-2 text-[#A3A3A3]">
                This website summarizes packages and tools currently maintained
                or under active build by PREDDDEV. Specifications may evolve
                between pre release versions.
              </p>
            </section>

            <section>
              <h2 className="heading-5 text-[#FFFFFF]">
                Acceptable automation use
              </h2>
              <p className="body-3 mt-2 text-[#A3A3A3]">
                Developers using scraping or downloading utilities are
                responsible for respecting target host terms, rate rules, and
                applicable laws.
              </p>
            </section>
          </div>
        </article>
      </div>
    </main>
  );
}
