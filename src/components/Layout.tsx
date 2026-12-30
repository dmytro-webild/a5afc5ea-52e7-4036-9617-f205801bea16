import { Outlet } from "react-router-dom";
import NavbarSealCornerMedia from "@/components/navbars/NavbarSealCornerMedia";
import FooterPlumPhone from "@/components/sections/footer/FooterPlumPhone";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="outline" data-card="frame" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarSealCornerMedia
          brand="Manasek Al Bait Hotel"
          delay={0}
          cta={{
            text: "Send an inquiry",
            href: "#contact-visit-arch"
          }}
          logoSrc="https://storage.googleapis.com/webild/users/user_3ODCphkCsUpbc7gLI69Ryg1SSHb/uploaded-1798669480518-2f2pnsx2.jpg"
        />
      </header>
      <main className="flex-grow" data-button="outline" data-card="frame" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterPlumPhone
          brand="Manasek Al Bait Hotel"
          phone="+00 000 000 000"
          email="hello@example.com"
          address={[
            "CR49+H5P",
            "Ibrahim Al Khalil",
            "Jarham",
            "Makkah 24233"
          ]}
          columns={[
            {
              title: "Hotel",
              links: [
                {
                  text: "About",
                  href: "#about"
                },
                {
                  text: "Facilities",
                  href: "#product-shop-niche"
                },
                {
                  text: "Rates",
                  href: "#pricing"
                }
              ]
            },
            {
              title: "Guest Info",
              links: [
                {
                  text: "Reviews",
                  href: "#testimonial"
                },
                {
                  text: "Stay questions",
                  href: "#faq-plus-accordion"
                },
                {
                  text: "Send an inquiry",
                  href: "#contact-visit-arch"
                }
              ]
            },
            {
              title: "Legal",
              links: [
                {
                  text: "Privacy policy",
                  href: "#"
                },
                {
                  text: "Terms of service",
                  href: "#"
                }
              ]
            }
          ]}
          legal="© 2026 Manasek Al Bait Hotel. All rights reserved."
          toTopText="To top"
          logoSrc="https://storage.googleapis.com/webild/users/user_3ODCphkCsUpbc7gLI69Ryg1SSHb/uploaded-1798669480518-2f2pnsx2.jpg"
        />
      </footer>
    </div>
  );
}
