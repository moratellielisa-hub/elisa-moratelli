import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { getPublishedArticles } from "@/lib/articles";

export const dynamic = "force-dynamic";

// Chiamata da Vercel ogni martedì e giovedì mattina (vedi vercel.json): aggiorna subito blog e
// sitemap, senza aspettare la prima visita. Non modifica dati, quindi può restare pubblica.
export async function GET() {
  revalidatePath("/blog");
  revalidatePath("/blog/[slug]", "page");
  revalidatePath("/sitemap.xml");

  return NextResponse.json({ ultimo: getPublishedArticles()[0]?.slug ?? null });
}
