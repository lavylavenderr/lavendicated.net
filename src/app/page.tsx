import PageCard from "@/components/lavender/card";
import NowPlayingCard from "@/components/lavender/now-playing";
import TopTracks from "@/components/lavender/top-tracks";
import Image from "next/image";
import { Suspense } from "react";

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

export default function Home() {
  return (
    <div className="w-full grid grid-cols-10 gap-2">
      <div className="mt-3 col-span-7 gap-2 flex">
        <PageCard className="col-span-4 w-full h-50 text-white p-2">
          Hello there! I&apos;m{" "}
          <p className="inline animate-name-flow bg-linear-to-r from-purple-400 via-purple-100 to-purple-400 bg-size-[200%_auto] bg-clip-text text-transparent">
            Lavender
          </p>{" "}
          (or Lavy)
          <blockquote className="block mb-3 mt-1">
            {" "}
            I&apos;m a Canadian furry exploring the interwebs with an interest
            in silly little projects from time to time! I&apos;m also a
            full-stack engineer specializing in TypeScript and Rust.
          </blockquote>
        </PageCard>
      </div>
      <div className="mt-3 col-span-3 gap-2 space-y-2">
        <Image
          width={220}
          height={220}
          src="/pfp.png"
          alt="pfp!!"
          loading="eager"
          className="object-cover border-3 border-[#1C1917] rounded-md col-span-3 h-50! w-full!"
        />
        <NowPlayingCard />
        <Suspense fallback={topTrackLoadingFallback}>
          <TopTracks />
        </Suspense>
      </div>
    </div>
  );
}
