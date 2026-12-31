"use client";

import { Music } from "lucide-react";
import Image from "next/image";
import { useLanyard } from "react-use-lanyard";

// placeholder data
const topTracks: { song: string; artist: string; albumArt?: string }[] = [
  { song: "first song", artist: "meow" },
  { song: "second song", artist: "rawr" },
  { song: "super duper really long title", artist: "meow AND rawr!?!?!" },
];

export default function Home() {
  const { loading, status } = useLanyard({
    userId: "988801425196867644",
    socket: true,
  });
  const spotify = status?.spotify;

  return (
    <div className="w-full grid grid-cols-10 gap-2">
      <div className="mt-3 col-span-7 gap-2 flex">
        <div className="col-span-4 border-2 border-[#1C1917] w-full h-50 rounded-md bg-[#0C0A09] text-white">
          blah blah blah introduction here
        </div>
      </div>
      <div className="mt-3 col-span-3 gap-2 space-y-2">
        <Image
          width={220}
          height={220}
          src="/pfp.png"
          alt="pfp!!"
          className="object-cover border-3 border-[#1C1917] rounded-md col-span-3 h-50! w-full!"
        />
        <div className="flex w-full items-center gap-3 rounded-md border-2 border-[#1C1917] bg-[#0C0A09] p-2 text-white">
          {spotify ? (
            <Image
              src={spotify.album_art_url ? spotify.album_art_url : ""}
              alt={`${spotify.album} album art`}
              width={64}
              height={64}
              className="size-16 shrink-0 rounded-sm bg-[#1C1917] object-cover"
            />
          ) : (
            <div className="flex size-16 shrink-0 items-center justify-center rounded-sm bg-[#1C1917] text-stone-500">
              <Music className="size-6" aria-hidden />
            </div>
          )}
          <div className="min-w-0 flex-1 leading-snug">
            <p className="text-xs font-medium text-purple-300">
              {spotify ? "Now Listening" : "Spotify"}
            </p>
            <p className="truncate font-bold" title={spotify?.song}>
              {spotify?.song ?? (loading ? "Loading..." : "Nothing playing")}
            </p>
            {spotify && (
              <p className="truncate text-sm text-stone-400" title={spotify.artist ? spotify.artist : "N/A"}>
                {spotify.artist ? spotify.artist.replaceAll("; ", ", ") : "N/A"}
              </p>
            )}
          </div>
        </div>
        <div className="w-full rounded-md border-2 border-[#1C1917] bg-[#0C0A09] p-2 text-white">
          <h2 className="text-xs font-medium text-purple-300">Top Tracks</h2>
          <ol className="mt-2 space-y-2">
            {topTracks.map((track, i) => (
              <li key={i} className="flex items-center gap-3">
                {track.albumArt ? (
                  <Image
                    src={track.albumArt}
                    alt=""
                    width={40}
                    height={40}
                    className="size-10 shrink-0 rounded-sm bg-[#1C1917] object-cover"
                  />
                ) : (
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-sm bg-[#1C1917] text-stone-500">
                    <Music className="size-4" aria-hidden />
                  </div>
                )}
                <div className="min-w-0 flex-1 leading-snug">
                  <p className="truncate text-sm font-bold" title={track.song}>
                    {track.song}
                  </p>
                  <p className="truncate text-xs text-stone-400" title={track.artist}>
                    {track.artist}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
