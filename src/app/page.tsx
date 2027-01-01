import BoopCard from "@/components/lavender/boop-me";
import PageCard from "@/components/lavender/card";
import NowPlayingCard from "@/components/lavender/now-playing";
import TopTracks from "@/components/lavender/top-tracks";
import { Mail } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { SiFlickr, SiGithub, SiSteam } from "react-icons/si";

const topTrackLoadingFallback = (
  <PageCard>
    <div className="w-full p-2 text-white">
      <h2 className="text-xs font-medium text-purple-300">
        Top Tracks - Weekly
      </h2>
      <p className="text-white/50 italic text-xs mt-2">
        if you see this i&apos;m still loading :3
      </p>
    </div>
  </PageCard>
);

const boopCardLoadingFallback = (
  <PageCard className="col-span-3 p-0 overflow-hidden">
    <p className="text-md text-white px-2 py-1.25 text-center">Loading boops...</p>
  </PageCard>
)

export default async function Home() {
  return (
    <div className="w-full grid grid-cols-10 gap-2">
      <div className="mt-3 col-span-7">
        <div className="grid grid-cols-6 space-y-2">
          <PageCard className="w-full h-50 text-white p-3 col-span-6">
            Hello there! I&apos;m{" "}
            <p className="font-bold inline animate-name-flow bg-linear-to-r from-purple-400 via-purple-100 to-purple-400 bg-size-[200%_auto] bg-clip-text text-transparent">
              Lavender
            </p>{" "}
            (or Lavy) :3
            <blockquote className="block mb-3 mt-3 space-y-3">
              <p>
                {" "}
                I&apos;m a Canadian furry exploring the interwebs with an
                interest in silly little projects from time to time! I&apos;m
                also a full-stack engineer specializing in TypeScript and Rust.
              </p>
              <p className="text-white/50 italic">
                I am like if you gave a fox access to the internet, except they
                also like flowers and niche things like public transportation and aviation!!
              </p>
            </blockquote>
          </PageCard>
          <div className="col-span-6 grid grid-cols-6 gap-2">
            <Link
              href="https://github.com/lavylavenderr"
              className="col-span-2"
              target="_blank"
            >
              <PageCard className="border-[#3D444D] bg-[#151B23] transition-colors hover:border-[#7D8590] hover:bg-[#262C36] border-2 px-2 py-1.25">
                <span className="font-semibold text-[#D1D7E0] flex flex-row justify-center gap-2">
                  <SiGithub className="h-6 w-6 text-white" /> GitHub
                </span>
              </PageCard>
            </Link>
            <Link
              href="https://flickr.com/lavenderline40"
              className="col-span-2"
              target="_blank"
            >
              <PageCard className="border-[#0063DC] bg-[#09203E] transition-colors hover:border-[#4A9BFF] hover:bg-[#0D3568] border-2 col-span-2 px-2 py-1.25">
                <span className="font-semibold text-[#8CBEFF] flex flex-row justify-center gap-2">
                  <SiFlickr className="h-6 w-6 text-[#0063DC]" /> Flickr
                </span>
              </PageCard>
            </Link>

            <Link
              href="https://steamcommunity.com/id/lavywavy/"
              className="col-span-2"
              target="_blank"
            >
              <PageCard className="border-[#2A475E] bg-[#1B2838] transition-colors hover:border-[#66C0F4] hover:bg-[#2A475E] border-2 col-span-2 px-2 py-1.25">
                <span className="font-semibold text-[#C7D5E0] flex flex-row justify-center gap-2">
                  <SiSteam className="h-6 w-6 text-[#66C0F4]" /> Steam
                </span>
              </PageCard>
            </Link>
            <Link
              href="mailto:lavy@lavendicated.net"
              className="col-span-3"
              target="_blank"
            >
              <PageCard>
                <span className="font-semibold text-white flex flex-row justify-center gap-2 px-2 py-1.25">
                  <Mail /> Email
                </span>
              </PageCard>
            </Link>
            <Suspense fallback={boopCardLoadingFallback}>
              <BoopCard />
            </Suspense>
          </div>
        </div>
      </div>
      <div className="mt-3 col-span-3 gap-2 space-y-2">
        <Image
          width={220}
          height={220}
          src="/pfp.png"
          alt="pfp!!"
          loading="eager"
          className="object-cover border-3 border-main-border rounded-md col-span-3 h-50! w-full!"
        />
        <NowPlayingCard />
        <Suspense fallback={topTrackLoadingFallback}>
          <TopTracks />
        </Suspense>
      </div>
    </div>
  );
}
