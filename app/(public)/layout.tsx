import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { AnnouncementBanner } from "@/components/AnnouncementBanner";
import { PWAInstallPrompt } from "@/components/PWAInstallPrompt";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <AnnouncementBanner />
      <Nav />
      <main className="flex-1">{children}</main>
      <Footer />
      <PWAInstallPrompt />
    </>
  );
}
