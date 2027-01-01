"use client";

import { useLanyard } from "react-use-lanyard";
import PageCard from "./card";
import Image from "next/image";
import { Music } from "lucide-react";

export default function NowPlayingCard() {
  const { loading, status } = useLanyard({
    userId: "988801425196867644",
    socket: true,
  });
  const spotify = status?.spotify;

  return (
    <PageCard className="flex w-full items-center gap-3 p-2 text-white">
      {spotify ? (
        <Image
          src={spotify.album_art_url ? spotify.album_art_url : ""}
          alt={`${spotify.album} album art`}
          width={64}
          height={64}
          className="size-16 shrink-0 rounded-sm bg-main-border object-cover"
        />
      ) : (
        <div className="flex size-16 shrink-0 items-center justify-center rounded-sm bg-main-border text-stone-500">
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
          <p
            className="truncate text-sm text-stone-400"
            title={spotify.artist ? spotify.artist : "N/A"}
          >
            {spotify.artist ? spotify.artist.replaceAll("; ", ", ") : "N/A"}
          </p>
        )}
      </div>
    </PageCard>
  );
}
