import type { Metadata } from "next";
import Image from "next/image";
import { asset } from "@/lib/asset";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle,
  Cube,
  GithubLogo,
  TerminalWindow,
} from "@phosphor-icons/react/dist/ssr";
import { SITE_LINKS } from "@/data/landing";

export const metadata: Metadata = {
  title: "predd3d | Procedural 3D human pose animation for Flutter",
  description:
    "Pass joint angle values or Motion JSON keyframes into pure Flutter to render smooth 3D skeletal animations with zero native plugins.",
};

const FEATURES = [
  {
    title: "Full skeletal coverage",
    detail:
      "Control shoulder, elbow, wrist, all five fingers, hip, knee, ankle, spine, and neck joints from typed Dart pose models.",
  },
  {
    title: "Smooth keyframe transitions",
    detail:
      "Animate poses with configurable easing curves, looping sequences, and dynamic playback speed from 0.1x to 4.0x.",
  },
  {
    title: "Motion JSON schema",
    detail:
      "Load animations directly from JSON via HumanAnimation.fromJson or HumanController.playJson without recompiling.",
  },
  {
    title: "Pure Flutter runtime",
    detail:
      "Zero native plugins and zero platform channels. Runs across Android, iOS, web, macOS, Windows, and Linux.",
  },
] as const;

const QUICK_START_DART = `import 'package:predd3d/predd3d.dart';

final controller = HumanController();

await controller.animateToJson('''
{
  "rightArm": {
    "shoulderFlexion": 80,
    "shoulderAbduction": 30,
    "elbowFlexion": 85
  }
}
''');

Human3DView(
  controller: controller,
  modelPath: 'assets/models/athlete.glb',
  autoRotate: false,
);`;

const CLI_CHECK_SNIPPET = `dart run predd3d check assets/models/character.glb`;

export default function Predd3dPage() {
  return (
    <main className="min-h-screen bg-[#000000] px-4 py-16 text-[#FFFFFF] md:px-8 md:py-24">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg border border-[#272727] bg-[#181818] px-3 py-2 button-sm text-[#FFFFFF] predd-transition-color hover:bg-[#272727] active:scale-[0.98]"
          >
            <ArrowLeft size={16} weight="bold" aria-hidden="true" />
            <span>Back to home</span>
          </Link>

          <div className="flex items-center gap-2">
            <Image
              src={asset("/PREDDDEV_circle.png")}
              alt="PREDDDEV mark"
              width={32}
              height={32}
              className="h-8 w-8 rounded-full object-cover"
            />
            <span className="caption-3 text-[#9B9B9B]">PREDDDEV Package</span>
          </div>
        </div>

        {/* Hero */}
        <section className="mt-8 rounded-3xl border border-[#272727] bg-[#181818] p-6 md:p-8">
          <div className="inline-flex items-center gap-2 rounded-lg border border-[#272727] bg-[#000000] px-3 py-1">
            <Cube size={16} weight="bold" className="text-[#D91F27]" aria-hidden="true" />
            <span className="caption-3 text-[#FFFFFF]">predd3d v0.1.0</span>
          </div>

          <h1 className="heading-1 hero-heading-gradient mt-4 max-w-[680px]">
            Procedural 3D poses for Flutter
          </h1>

          <p className="title-2 mt-4 max-w-[680px] text-[#A3A3A3]">
            Pass joint angle values such as elbow flexion, knee flexion, and
            finger curl into HumanController and predd3d drives smooth skeletal
            3D animations with no video files or external 3D engines.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={SITE_LINKS.predd3dPub}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#FFFFFF] px-3 py-2 button-md text-[#000000] predd-transition-color hover:bg-[#E5E5E5] active:scale-[0.98]"
            >
              <span>View on pub.dev</span>
              <ArrowUpRight size={18} weight="bold" aria-hidden="true" />
            </a>

            <a
              href={SITE_LINKS.predd3dRepo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-[#272727] bg-[#000000] px-3 py-2 button-md text-[#FFFFFF] predd-transition-color hover:bg-[#272727] active:scale-[0.98]"
            >
              <GithubLogo size={18} weight="bold" aria-hidden="true" />
              <span>View on GitHub</span>
              <ArrowUpRight size={18} weight="bold" aria-hidden="true" />
            </a>
          </div>
        </section>

        {/* Features */}
        <section className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          {FEATURES.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-[#272727] bg-[#181818] p-6"
            >
              <div className="flex items-center gap-2">
                <CheckCircle
                  size={18}
                  weight="fill"
                  className="text-[#D91F27]"
                  aria-hidden="true"
                />
                <h2 className="heading-6 text-[#FFFFFF]">{item.title}</h2>
              </div>
              <p className="body-6 mt-2 text-[#A3A3A3]">{item.detail}</p>
            </div>
          ))}
        </section>

        {/* Quick Start */}
        <section className="mt-8 rounded-3xl border border-[#272727] bg-[#181818] p-6 md:p-8">
          <h2 className="heading-4 text-[#FFFFFF]">Quick start</h2>
          <p className="body-6 mt-2 text-[#A3A3A3]">
            Install the package with Flutter and drive your model using
            HumanController and Human3DView.
          </p>

          <div className="mt-4 overflow-x-auto rounded-lg border border-[#272727] bg-[#000000] px-4 py-3">
            <code className="caption-4 font-mono text-[#F03039]">
              $ flutter pub add predd3d
            </code>
          </div>

          <pre className="mt-4 overflow-x-auto whitespace-pre-wrap break-words rounded-lg border border-[#272727] bg-[#000000] p-4 text-xs leading-5 text-[#D4D4D4]">
            <code>{QUICK_START_DART}</code>
          </pre>
        </section>

        {/* CLI Rig Checker */}
        <section className="mt-8 rounded-3xl border border-[#272727] bg-[#181818] p-6 md:p-8">
          <div className="flex items-center gap-2">
            <TerminalWindow
              size={20}
              weight="bold"
              className="text-[#D91F27]"
              aria-hidden="true"
            />
            <h2 className="heading-4 text-[#FFFFFF]">CLI rig validator</h2>
          </div>
          <p className="body-6 mt-2 text-[#A3A3A3]">
            Verify any glTF binary before bundling it. The checker validates
            skeletal skinning, 16 required humanoid bones, 10 finger groups, and
            companion rig calibration files.
          </p>
          <div className="mt-4 overflow-x-auto rounded-lg border border-[#272727] bg-[#000000] px-4 py-3">
            <code className="caption-4 font-mono text-[#F03039]">
              $ {CLI_CHECK_SNIPPET}
            </code>
          </div>
        </section>
      </div>
    </main>
  );
}
