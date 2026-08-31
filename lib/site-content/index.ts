import { createClient } from "@/lib/supabase/server";
import {
  SITE_CONTENT_DEFAULTS,
  SITE_CONTENT_KEYS,
  type SiteContentKey,
} from "./defaults";

function deepMerge<T>(base: T, override: unknown): T {
  if (override === undefined || override === null) {
    return base;
  }
  if (Array.isArray(base)) {
    return (Array.isArray(override) ? override : base) as T;
  }
  if (typeof base === "object" && base !== null && typeof override === "object") {
    const b = base as Record<string, unknown>;
    const out: Record<string, unknown> = { ...b };
    for (const [key, value] of Object.entries(override as Record<string, unknown>)) {
      if (value === undefined) continue;
      out[key] = key in b ? deepMerge(b[key], value) : value;
    }
    return out as T;
  }
  return override as T;
}

/**
 * Semua konten landing page dalam satu objek, dengan nilai DB di-merge
 * di atas nilai default. Database kosong = tampilan default bawaan.
 */
export async function getAllSiteContent(): Promise<Record<SiteContentKey, unknown>> {
  const supabase = await createClient();
  const { data } = await supabase.from("site_settings").select("key, value");

  const stored: Record<string, unknown> = {};
  for (const row of data ?? []) {
    if (typeof row?.key === "string") stored[row.key] = row.value;
  }

  const result = {} as Record<SiteContentKey, unknown>;
  for (const key of SITE_CONTENT_KEYS) {
    result[key] = deepMerge(SITE_CONTENT_DEFAULTS[key], stored[key]);
  }
  return result;
}

export async function getSiteContent(key: SiteContentKey): Promise<unknown> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("site_settings")
    .select("value")
    .eq("key", key)
    .maybeSingle();

  return deepMerge(SITE_CONTENT_DEFAULTS[key], data?.value);
}