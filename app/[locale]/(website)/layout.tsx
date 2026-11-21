import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header";
import Topbar from "@/components/layout/topbar";

export default function WebsiteLayout({ children }: LayoutProps<"/[locale]">) {
  return (
    <>
      <Topbar />
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
