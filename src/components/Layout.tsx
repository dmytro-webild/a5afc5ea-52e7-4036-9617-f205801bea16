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
          navItems={[
            { name: "About", href: "#about" },
            { name: "Amenities", href: "#product-shop-niche" },
            { name: "Rooms", href: "#pricing" },
            { name: "Reviews", href: "#testimonial" },
            { name: "FAQ", href: "#faq-plus-accordion" },
            { name: "Contact", href: "#contact-visit-arch" }
          ]}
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
          phone=""
          email=""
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
                  text: "Amenities",
                  href: "#product-shop-niche"
                },
                {
                  text: "Rooms",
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
