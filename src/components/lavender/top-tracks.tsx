import { getTopTracks } from "@/lib/statsfm";
import PageCard from "./card";
import { Music } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default async function TopTracks() {
  const topTracks = await getTopTracks();

  return (
    <PageCard className="w-full p-2 text-white">
      <h2 className="text-xs font-medium text-purple-300">
        Top Tracks - Weekly
      </h2>
      <ol className="mt-2 space-y-2">
        {!topTracks ? (
          <>Oh no! Loading the tracks has failed.</>
        ) : (
          <>
            {topTracks.map((track, i) => (
              <Link
                href={track.url}
                key={i}
                target="_blank"
                className="flex items-center gap-3"
              >
                {track.albumArt ? (
                  <Image
                    src={track.albumArt}
                    alt=""
                    width={40}
                    height={40}
                    className="size-10 shrink-0 rounded-sm bg-main-border object-cover"
                  />
                ) : (
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-sm bg-main-border text-stone-500">
                    <Music className="size-4" aria-hidden />
                  </div>
                )}
                <div className="min-w-0 flex-1 leading-snug">
                  <p className="truncate text-sm font-bold" title={track.song}>
                    {track.song}
                  </p>
                  <p
                    className="truncate text-xs text-stone-400"
                    title={track.artist}
                  >
                    {track.artist}
                  </p>
                </div>
              </Link>
            ))}
          </>
        )}
      </ol>
    </PageCard>
  );
}
