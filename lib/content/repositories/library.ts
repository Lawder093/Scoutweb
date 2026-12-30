import "server-only";

import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database, Tables } from "@/lib/supabase/database.types";

export type LibraryResourceRow = Pick<Tables<"library_resources">, "id" | "slug" | "title" | "creator" | "description" | "cover_image_path" | "file_path" | "published_at" | "display_order" | "created_at">;
const PUBLIC_COLUMNS = "id,slug,title,creator,description,cover_image_path,file_path,published_at,display_order,created_at";

export async function listPublicLibraryResources(
  client: SupabaseClient<Database>,
  limit: number,
): Promise<LibraryResourceRow[]> {
  const { data, error } = await client
    .from("library_resources")
    .select(PUBLIC_COLUMNS)
    .eq("is_public", true)
    .lte("published_at", new Date().toISOString())
    .order("display_order", { ascending: true })
    .order("published_at", { ascending: false })
    .limit(limit);

  if (error) {
    throw new Error(`No se pudieron consultar los recursos: ${error.message}`);
  }

  return data ?? [];
}

export async function findPublicLibraryResource(
  client: SupabaseClient<Database>,
  slug: string,
): Promise<LibraryResourceRow | null> {
  const { data, error } = await client
    .from("library_resources")
    .select(PUBLIC_COLUMNS)
    .eq("slug", slug)
    .eq("is_public", true)
    .lte("published_at", new Date().toISOString())
    .maybeSingle();

  if (error) {
    throw new Error(`No se pudo consultar el recurso: ${error.message}`);
  }

  return data;
}
