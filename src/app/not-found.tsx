import Image from "next/image";
import { asset } from "@/lib/asset";
import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#000000] px-4 py-24 text-[#FFFFFF]">
      <div className="flex max-w-[680px] flex-col items-center rounded-3xl border border-[#272727] bg-[#181818] p-8 text-center">
        <Image
          src={asset("/PREDDDEV_circle.png")}
          alt="PREDDDEV circular emblem"
          width={64}
          height={64}
          className="h-16 w-16 rounded-full object-cover"
        />
        <span className="caption-3 mt-6 rounded-lg border border-[#272727] bg-[#000000] px-3 py-1 font-mono text-[#F03039]">
          Error 404
        </span>
        <h1 className="heading-2 mt-4 text-[#FFFFFF]">Target not found</h1>
        <p className="body-3 mt-4 text-[#A3A3A3]">
          The route you requested does not exist or moved to another path on
          PREDDDEV.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#FFFFFF] px-3 py-2 button-md text-[#000000] predd-transition-color hover:bg-[#E5E5E5] active:scale-[0.98]"
        >
          <ArrowLeft size={18} weight="bold" aria-hidden="true" />
          <span>Back to home</span>
        </Link>
      </div>
    </main>
  );
}
