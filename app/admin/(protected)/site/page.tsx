import { getAllSiteContent } from "@/lib/site-content";
import SiteContentClient from "@/components/admin/site/SiteContentClient";

export const dynamic = "force-dynamic";

export default async function AdminSitePage() {
  const content = await getAllSiteContent();
  return <SiteContentClient content={content} />;
}