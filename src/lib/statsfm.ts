import { getUnixTime, subDays } from "date-fns";
import { cacheLife } from "next/cache";

type StatsfmItem = {
  track: {
    name: string;
    artists: { name: string }[];
    albums: { image?: string }[];
    externalIds: {
      spotify: string[];
    };
  };
};

export async function getTopTracks() {
  "use cache";
  cacheLife("hours");

  const dateObj = new Date();
  const sevenDaysAgo = getUnixTime(subDays(dateObj, 7));
  const present = getUnixTime(dateObj);

  const res = await fetch(
    `https://api.stats.fm/api/v1/users/alealexander/top/tracks?after=${sevenDaysAgo * 1000}&before=${present * 1000}`,
  );
  if (!res.ok) throw new Error(`stats.fm returned ${res.status}`);

  const data: { items: StatsfmItem[] } = await res.json();
  return data.items.slice(0, 3).map(({ track }) => ({
    song: track.name,
    artist: track.artists.map((a) => a.name).join(", "),
    albumArt: track.albums[0]?.image,
    url: `https://open.spotify.com/track/${track.externalIds.spotify[0]}`,
  }));
}
