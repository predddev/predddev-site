import Image from "next/image";
import { asset } from "@/lib/asset";
import Link from "next/link";
import { ArrowUp, GithubLogo } from "@phosphor-icons/react/dist/ssr";
import { SITE_LINKS } from "@/data/landing";

export default function Footer() {
  return (
    <footer className="bg-[#000000] py-12">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <div className="flex flex-col gap-8 rounded-3xl border border-[#272727] bg-[#181818] p-6 md:flex-row md:items-center md:justify-between md:p-8">
          <div className="flex items-center gap-3">
            <Image
              src={asset("/PREDDDEV_circle.png")}
              alt="PREDDDEV emblem"
              width={40}
              height={40}
              className="h-10 w-10 rounded-full object-cover"
            />
            <div className="flex flex-col">
              <span className="title-3 text-[#FFFFFF]">PREDDDEV</span>
              <span className="caption-4 text-[#9B9B9B]">
                Developer tools. Built to hunt.
              </span>
            </div>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-4 md:gap-6"
          >
            <a
              href="#tools"
              className="caption-1 text-[#A3A3A3] predd-transition-color hover:text-[#FFFFFF]"
            >
              Tools
            </a>
            <a
              href="#workflow"
              className="caption-1 text-[#A3A3A3] predd-transition-color hover:text-[#FFFFFF]"
            >
              Workflow
            </a>
            <a
              href="#proof"
              className="caption-1 text-[#A3A3A3] predd-transition-color hover:text-[#FFFFFF]"
            >
              Proof
            </a>
            <a
              href="#faq"
              className="caption-1 text-[#A3A3A3] predd-transition-color hover:text-[#FFFFFF]"
            >
              FAQ
            </a>
            <Link
              href="/predd3d"
              className="caption-1 text-[#A3A3A3] predd-transition-color hover:text-[#FFFFFF]"
            >
              predd3d
            </Link>
            <Link
              href="/privacy"
              className="caption-1 text-[#A3A3A3] predd-transition-color hover:text-[#FFFFFF]"
            >
              Privacy policy
            </Link>
            <Link
              href="/terms"
              className="caption-1 text-[#A3A3A3] predd-transition-color hover:text-[#FFFFFF]"
            >
              Terms of use
            </Link>
            <a
              href={SITE_LINKS.githubOrg}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 caption-1 text-[#FFFFFF] predd-transition-color hover:text-[#F03039]"
            >
              <GithubLogo size={16} weight="bold" aria-hidden="true" />
              <span>GitHub</span>
            </a>
          </nav>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-4 px-2 sm:flex-row sm:items-center">
          <p className="caption-4 text-[#9B9B9B]">
            © 2026 PREDDDEV. All open source modules published on GitHub.
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-1 rounded-lg border border-[#272727] bg-[#181818] px-3 py-2 button-xsm text-[#FFFFFF] predd-transition-color hover:bg-[#272727] active:scale-[0.98]"
          >
            <ArrowUp size={14} weight="bold" aria-hidden="true" />
            <span>Back to top</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
