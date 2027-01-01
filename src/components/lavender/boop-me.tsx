import { addBoop, getBoopCount } from "@/lib/boop";
import PageCard from "./card";
import { Heart } from "lucide-react";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { cn } from "cn";

export default async function BoopCard() {
  const cookieStore = await cookies();
  const hasClicked = cookieStore.get("hasBooped")?.value === "true";
  const boopCount = await getBoopCount();

  async function handleClick() {
    "use server";

    const cookieStore = await cookies();
    if (cookieStore.get("hasBoop")?.value === "true") return;

    await addBoop();
    cookieStore.set("hasBooped", "true", {
      httpOnly: true,
      sameSite: "lax",
      maxAge: 60 * 30,
    });
    revalidatePath("/");
  }

  return (
    <form action={handleClick} className="col-span-3">
      <PageCard className="p-0 overflow-hidden">
        <button
          type="submit"
          disabled={hasClicked}
          className={cn(
            hasClicked
              ? "w-full h-full px-2 py-1.25 text-white font-semibold flex flex-row items-center justify-center gap-2"
              : "w-full h-full px-2 py-1.25 cursor-pointer text-white font-semibold flex flex-row items-center justify-center gap-2",
          )}
        >
          <Heart className={cn(hasClicked && "fill-white")} /> {boopCount}{" "}
          boops!
        </button>
      </PageCard>
    </form>
  );
}
