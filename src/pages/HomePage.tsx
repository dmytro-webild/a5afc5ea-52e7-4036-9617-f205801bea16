import { lazy } from "react";
import ScreenWellHero from "@/components/showcase/ScreenWellHero";
import FeaturesModelFlightEra from "@/components/sections/features/FeaturesModelFlightEra";
import AboutArchCurveEra from "@/components/sections/about/AboutArchCurveEra";
import ProductShopNiche from "@/components/sections/product/ProductShopNiche";
import PricingFramedSlider from "@/components/sections/pricing/PricingFramedSlider";
import TestimonialPhotoQuote from "@/components/sections/testimonial/TestimonialPhotoQuote";
import FaqPlusAccordion from "@/components/sections/faq/FaqPlusAccordion";
import ContactVisitArch from "@/components/sections/contact/ContactVisitArch";
import { useLanguage } from "@/context/useLanguage";

const Custom3d = lazy(() => import("@/components/custom/Custom3d").then((m) => ({ default: m.Custom3d })));

const HERO_TUNNEL_SCREENS = [
  {
    src: "https://storage.googleapis.com/webild/users/user_3ODCphkCsUpbc7gLI69Ryg1SSHb/uploaded-1798671208415-v2qets2l.png",
    alt: "Double room at Manasek Al Bait Hotel with a double bed, white linens, wardrobe, air conditioning, mini fridge with kettle, and wall-mounted TV"
  },
  {
    src: "https://img.b2bpic.net/free-photo/modern-bedroom-with-elegant-bed-stylish-interior-neutral-warm-tones_169016-72752.jpg",
    alt: "Masjid al Haram Makkah mosque illuminated at night"
  },
  {
    src: "https://storage.googleapis.com/webild/users/user_3ODCphkCsUpbc7gLI69Ryg1SSHb/uploaded-1798671208413-djpm8zbx.png",
    alt: "Triple room at Manasek Al Bait Hotel with three single beds, dark wood and grey padded headboard panels, wall sconces, and patterned navy carpet"
  },
  {
    src: "https://img.b2bpic.net/free-photo/modern-bedroom-with-elegant-bed-stylish-interior-neutral-warm-tones_169016-72752.jpg",
    alt: "Masjid al Haram courtyard and Kaaba in Makkah"
  },
  {
    src: "https://storage.googleapis.com/webild/users/user_3ODCphkCsUpbc7gLI69Ryg1SSHb/uploaded-1798671208416-bc2xhlc8.png",
    alt: "Quadruple room at Manasek Al Bait Hotel with four single beds dressed in white linens and sage green runners, rolled towels, slippers, and grey curtains"
  },
  {
    src: "https://img.b2bpic.net/free-photo/modern-bedroom-with-elegant-bed-stylish-interior-neutral-warm-tones_169016-72752.jpg",
    alt: "Makkah clock tower and skyline at sunset"
  },
  {
    src: "https://storage.googleapis.com/webild/users/user_3ODCphkCsUpbc7gLI69Ryg1SSHb/uploaded-1798671208418-1ygpatb1.png",
    alt: "Quintuple room at Manasek Al Bait Hotel with five single beds, padded grey and dark wood headboard with recessed lighting, and patterned carpet"
  },
  {
    src: "https://storage.googleapis.com/webild/users/user_3ODCphkCsUpbc7gLI69Ryg1SSHb/uploaded-1798671208419-214cy4np.png",
    alt: "Guest room interior at Manasek Al Bait Hotel"
  }
];

const AMENITY_MEDIA = [
  {
    imageSrc: "https://img.b2bpic.net/free-photo/modern-tokyo-street-background_23-2149394896.jpg",
    imageAlt: "Modern tokyo street background"
  },
  {
    imageSrc: "https://storage.googleapis.com/webild/users/user_3ODCphkCsUpbc7gLI69Ryg1SSHb/uploaded-1798671208418-1ygpatb1.png?_wi=1",
    imageAlt: "Spacious room at Manasek Al Bait Hotel with five single beds, warm recessed lighting, and dark wood finishes"
  },
  {
    imageSrc: "https://img.b2bpic.net/free-photo/majestic-islamic-palace-interior-sunrise-illustration_23-2151985437.jpg",
    imageAlt: "mosque prayer hall carpets warm light"
  },
  {
    imageSrc: "https://img.b2bpic.net/free-photo/golden-bell-hotel_1398-2928.jpg",
    imageAlt: "Golden concierge bell at the hotel reception desk"
  },
  {
    imageSrc: "https://img.b2bpic.net/free-photo/beautiful-dish-set-gilded-candlesticks_140725-2255.jpg",
    imageAlt: "elegant hotel dining table breakfast"
  },
  {
    imageSrc: "https://img.b2bpic.net/free-photo/relax-sofa-window_1150-12924.jpg",
    imageAlt: "Comfortable lounge sofa beside a sunlit window"
  },
  {
    imageSrc: "https://img.b2bpic.net/free-photo/gardening_23-2148020380.jpg",
    imageAlt: "hotel desk with laptop morning light"
  }
];

const ROOM_MEDIA = [
  {
    imageSrc: "https://storage.googleapis.com/webild/users/user_3ODCphkCsUpbc7gLI69Ryg1SSHb/uploaded-1798671208415-v2qets2l.png",
    imageAlt: "Double room at Manasek Al Bait Hotel with a double bed, white linens, wardrobe, air conditioning, mini fridge with kettle, and wall-mounted TV"
  },
  {
    imageSrc: "https://storage.googleapis.com/webild/users/user_3ODCphkCsUpbc7gLI69Ryg1SSHb/uploaded-1798671208413-djpm8zbx.png",
    imageAlt: "Triple room at Manasek Al Bait Hotel with three single beds, dark wood and grey padded headboard panels, wall sconces, and patterned navy carpet"
  },
  {
    imageSrc: "https://storage.googleapis.com/webild/users/user_3ODCphkCsUpbc7gLI69Ryg1SSHb/uploaded-1798671208416-bc2xhlc8.png",
    imageAlt: "Quadruple room at Manasek Al Bait Hotel with four single beds dressed in white linens and sage green runners, rolled towels, slippers, and grey curtains"
  },
  {
    imageSrc: "https://storage.googleapis.com/webild/users/user_3ODCphkCsUpbc7gLI69Ryg1SSHb/uploaded-1798671208418-1ygpatb1.png?_wi=2",
    imageAlt: "Quintuple room at Manasek Al Bait Hotel with five single beds, padded grey and dark wood headboard with recessed lighting, and patterned carpet"
  },
  {
    imageSrc: "https://storage.googleapis.com/webild/users/user_3ODCphkCsUpbc7gLI69Ryg1SSHb/uploaded-1798671208419-214cy4np.png",
    imageAlt: "Guest room interior at Manasek Al Bait Hotel"
  }
];

export default function HomePage() {
  const { copy, dir } = useLanguage();

  return (
    <>
      <div id="hero" data-webild-section="ScreenWellHero" data-webild-section-id="ScreenWellHero-1" data-section="hero">
        <ScreenWellHero
          screens={HERO_TUNNEL_SCREENS}
          title={copy.hero.title}
          script={copy.hero.script}
          labelLeft={copy.hero.labelLeft}
          labelRight={copy.hero.labelRight}
          marquee={copy.hero.marquee}
          cta={{
            text: copy.hero.ctaText,
            href: "#contact-visit-arch"
          }}
        />
      </div>

      <div id="flight" data-webild-section="FeaturesModelFlightEra" data-webild-section-id="FeaturesModelFlightEra-1" data-section="flight">
        <FeaturesModelFlightEra
          ariaLabel={copy.flight.ariaLabel}
          modelNode={<Custom3d />}
          items={[
            {
              side: "right",
              label: copy.flight.items[0].label,
              title: copy.flight.items[0].title,
              description: copy.flight.items[0].description,
              pose: {
                ry: -45,
                rx: 6,
                scale: 0.88
              }
            },
            {
              label: copy.flight.items[1].label,
              title: copy.flight.items[1].title,
              description: copy.flight.items[1].description,
              pose: {
                ry: -135,
                rx: 10,
                scale: 0.88
              }
            }
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutArchCurveEra" data-webild-section-id="AboutArchCurveEra-1" data-section="about">
        <AboutArchCurveEra
          title={copy.about.title}
          label={copy.about.label}
          placeTitle={copy.about.placeTitle}
          description={copy.about.description}
          note={copy.about.note}
          prevPhotoLabel={copy.about.prevPhotoLabel}
          nextPhotoLabel={copy.about.nextPhotoLabel}
          items={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/modern-bedroom-with-elegant-bed-stylish-interior-neutral-warm-tones_169016-72752.jpg",
              imageAlt: "Modern bedroom with an elegant bed and warm neutral interior tones"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/serene-minimalist-spa-interior-meditation-space_23-2151935113.jpg",
              imageAlt: "hotel lobby warm stone arches sunlight"
            }
          ]}
        />
      </div>

      <div id="product-shop-niche" data-webild-section="ProductShopNiche" data-webild-section-id="ProductShopNiche-1" data-section="product-shop-niche">
        <ProductShopNiche
          buyText=""
          soldOutText=""
          title={copy.amenities.title}
          items={copy.amenities.items.map((item, idx) => ({
            ...item,
            imageSrc: AMENITY_MEDIA[idx].imageSrc,
            imageAlt: AMENITY_MEDIA[idx].imageAlt
          }))}
        />
      </div>

      <div id="pricing" data-webild-section="PricingFramedSlider" data-webild-section-id="PricingFramedSlider-1" data-section="pricing">
        <PricingFramedSlider
          title={copy.rooms.title}
          script={copy.rooms.script}
          prevLabel={copy.rooms.prevLabel}
          nextLabel={copy.rooms.nextLabel}
          ofLabel={copy.rooms.ofLabel}
          dir={dir}
          items={copy.rooms.items.map((item, idx) => ({
            name: item.name,
            price: item.price,
            period: item.period,
            description: item.description,
            specs: item.specs,
            imageSrc: ROOM_MEDIA[idx].imageSrc,
            imageAlt: ROOM_MEDIA[idx].imageAlt,
            cta: {
              text: item.ctaText,
              href: "#contact-visit-arch"
            }
          }))}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialPhotoQuote" data-webild-section-id="TestimonialPhotoQuote-1" data-section="testimonial" data-scene>
        <TestimonialPhotoQuote
          items={copy.reviews.items}
          imageSrc="https://img.b2bpic.net/free-photo/luxury-bedroom-interior-with-rich-furniture-scenic-view-from-walkout-deck_1258-111480.jpg"
          imageAlt="Quiet hotel suite interior with warm furnishings"
          ariaLabel={copy.reviews.ariaLabel}
        />
      </div>

      <div id="faq-plus-accordion" data-webild-section="FaqPlusAccordion" data-webild-section-id="FaqPlusAccordion-1" data-section="faq-plus-accordion">
        <FaqPlusAccordion
          title={copy.faq.title}
          script={copy.faq.script}
          items={copy.faq.items}
          cta={{
            text: copy.faq.ctaText,
            href: "#contact-visit-arch"
          }}
        />
      </div>

      <div id="contact-visit-arch" data-webild-section="ContactVisitArch" data-webild-section-id="ContactVisitArch-1" data-section="contact-visit-arch">
        <ContactVisitArch
          title={copy.contact.title}
          script={copy.contact.script}
          openTitle={copy.contact.openTitle}
          nameLabel={copy.contact.nameLabel}
          emailLabel={copy.contact.emailLabel}
          dayLabel={copy.contact.dayLabel}
          timeLabel={copy.contact.timeLabel}
          messageLabel={copy.contact.messageLabel}
          submitText={copy.contact.submitText}
          sentText={copy.contact.sentText}
          sendingText={copy.contact.sendingText}
          errorText={copy.contact.errorText}
          openMapsText={copy.contact.openMapsText}
          address="CR49+H5P, Ibrahim Al Khalil, Jarham, Makkah 24233"
          phone=""
          email=""
          hours={[]}
          askTime={false}
        />
      </div>
    </>
  );
}
