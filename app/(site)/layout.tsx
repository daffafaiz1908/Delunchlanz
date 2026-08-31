import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingChatWidget from "@/components/ui/FloatingChatWidget";
import { getAllSiteContent } from "@/lib/site-content";
import type { ChatData, FooterData } from "@/lib/site-content/defaults";

export const dynamic = "force-dynamic";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const content = await getAllSiteContent();

  return (
    <>
      <Navbar />
      <main className="grow">{children}</main>
      <Footer content={content.footer as FooterData} />
      <FloatingChatWidget content={content.chat as ChatData} />
    </>
  );
}