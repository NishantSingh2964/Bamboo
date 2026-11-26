import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";

export function SiteShell({
  children,
  minimalNav = false,
  transparentNav,
}: {
  children: React.ReactNode;
  minimalNav?: boolean;
  transparentNav?: boolean;
}) {
  return (
    <>
      <Navbar minimal={minimalNav} transparentAtTop={transparentNav} />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
