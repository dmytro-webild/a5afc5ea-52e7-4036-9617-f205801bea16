import { Outlet } from "react-router-dom";
import NavbarSealCornerMedia from "@/components/navbars/NavbarSealCornerMedia";
import FooterPlumPhone from "@/components/sections/footer/FooterPlumPhone";
import { useLanguage } from "@/context/useLanguage";

const LOGO_SRC =
  "https://storage.googleapis.com/webild/users/user_3ODCphkCsUpbc7gLI69Ryg1SSHb/uploaded-1798669480518-2f2pnsx2.jpg";

export default function Layout() {
  const { copy, language, setLanguage, languages } = useLanguage();

  return (
    <div
      data-button="outline"
      data-card="frame"
      data-pattern="none"
      className="relative flex min-h-svh flex-col overflow-x-clip bg-background text-foreground"
    >
      <header>
        <NavbarSealCornerMedia
          brand={copy.nav.brand}
          navItems={[
            { name: copy.nav.links.about, href: "#about" },
            { name: copy.nav.links.amenities, href: "#product-shop-niche" },
            { name: copy.nav.links.rooms, href: "#pricing" },
            { name: copy.nav.links.reviews, href: "#testimonial" },
            { name: copy.nav.links.faq, href: "#faq-plus-accordion" },
            { name: copy.nav.links.contact, href: "#contact-visit-arch" },
          ]}
          cta={{ text: copy.nav.ctaText, href: "#contact-visit-arch" }}
          menuText={copy.nav.menuText}
          closeText={copy.nav.closeText}
          delay={0}
          logoSrc={LOGO_SRC}
          languageSwitcher={{
            languages,
            activeLanguage: language,
            onSelect: setLanguage,
            ariaLabel: copy.nav.languageLabel,
          }}
        />
      </header>
      <main className="flex-grow">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterPlumPhone
          phone=""
          email=""
          address={["CR49+H5P, Ibrahim Al Khalil", "Jarham, Makkah 24233"]}
          columns={[
            {
              title: copy.footer.hotelColumnTitle,
              links: [
                { text: copy.nav.links.about, href: "#about" },
                { text: copy.nav.links.amenities, href: "#product-shop-niche" },
                { text: copy.nav.links.rooms, href: "#pricing" },
              ],
            },
            {
              title: copy.footer.guestInfoColumnTitle,
              links: [
                { text: copy.nav.links.reviews, href: "#testimonial" },
                { text: copy.footer.stayQuestionsText, href: "#faq-plus-accordion" },
                { text: copy.footer.sendInquiryText, href: "#contact-visit-arch" },
              ],
            },
          ]}
          brand={copy.nav.brand}
          legal={copy.footer.legal}
          toTopText={copy.footer.toTopText}
          logoSrc={LOGO_SRC}
          languageSwitcher={{
            heading: copy.footer.languageHeading,
            languages,
            activeLanguage: language,
            onSelect: setLanguage,
          }}
        />
      </footer>
    </div>
  );
}
