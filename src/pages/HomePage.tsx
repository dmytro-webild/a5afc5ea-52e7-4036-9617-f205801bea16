import { lazy } from "react";
import ScreenWellHero from "@/components/showcase/ScreenWellHero";
import FeaturesModelFlightEra from "@/components/sections/features/FeaturesModelFlightEra";
import AboutArchCurveEra from "@/components/sections/about/AboutArchCurveEra";
import ProductShopNiche from "@/components/sections/product/ProductShopNiche";
import PricingFramedSlider from "@/components/sections/pricing/PricingFramedSlider";
import TestimonialPhotoQuote from "@/components/sections/testimonial/TestimonialPhotoQuote";
import FaqPlusAccordion from "@/components/sections/faq/FaqPlusAccordion";
import ContactVisitArch from "@/components/sections/contact/ContactVisitArch";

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

export default function HomePage() {
  return (
    <>
      <div id="hero" data-webild-section="ScreenWellHero" data-webild-section-id="ScreenWellHero-1" data-section="hero">
        <ScreenWellHero
          screens={HERO_TUNNEL_SCREENS}
          title="Manasek Al Bait"
          script="Makkah"
          labelLeft="Ibrahim Al Khalil"
          labelRight="Near the Haram"
          marquee={[
            "In Jarham",
            "Near Haram",
            "Quiet rooms"
          ]}
          cta={{
            text: "Send an inquiry",
            href: "#contact-visit-arch"
          }}
        />
      </div>

      <div id="flight" data-webild-section="FeaturesModelFlightEra" data-webild-section-id="FeaturesModelFlightEra-1" data-section="flight">
        <FeaturesModelFlightEra
          ariaLabel="Why Manasek Al Bait Hotel"
          modelNode={<Custom3d />}
          items={[
            {
              side: "right",
              label: "The suites",
              title: "Quiet space after prayers.",
              description: "Cool, spotless rooms thoughtfully arranged for unhurried rest, privacy, and peace of mind.",
              pose: {
                ry: -45,
                rx: 6,
                scale: 0.88
              }
            },
            {
              label: "The lobby",
              title: "Ready for every arrival.",
              description: "Attentive reception, local directions, and smooth check-in for solo pilgrims and families.",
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
          title="A calm Makkah base"
          label="Ibrahim Al Khalil, Jarham, Makkah 24233"
          placeTitle="Jarham, Makkah"
          description="Located on Ibrahim Al Khalil in Jarham, Manasek Al Bait Hotel offers pilgrims a calm base near the Haram, with clear communication, warm service, and practical comfort."
          note="A quiet pause in Makkah"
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
          title="Comfort between prayers"
          items={[
            {
              name: "City views",
              price: "Included",
              description: "Look out over the surrounding streets of Makkah.",
              imageSrc: "https://img.b2bpic.net/free-photo/modern-tokyo-street-background_23-2149394896.jpg",
              imageAlt: "Modern tokyo street background"
            },
            {
              name: "Spacious suites",
              price: "On inquiry",
              description: "Room to rest comfortably alone or with family.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3ODCphkCsUpbc7gLI69Ryg1SSHb/uploaded-1798671208418-1ygpatb1.png?_wi=1",
              imageAlt: "Spacious room at Manasek Al Bait Hotel with five single beds, warm recessed lighting, and dark wood finishes"
            },
            {
              name: "Prayer areas",
              price: "Included",
              description: "Dedicated spaces set aside for daily prayers.",
              imageSrc: "https://img.b2bpic.net/free-photo/majestic-islamic-palace-interior-sunrise-illustration_23-2151985437.jpg",
              imageAlt: "mosque prayer hall carpets warm light"
            },
            {
              name: "Concierge desk",
              price: "Included",
              description: "Help with local directions, transport, and stay requests.",
              imageSrc: "https://img.b2bpic.net/free-photo/golden-bell-hotel_1398-2928.jpg",
              imageAlt: "Golden concierge bell at the hotel reception desk"
            },
            {
              name: "On-site dining",
              price: "On site",
              description: "Local and international dishes served daily.",
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-dish-set-gilded-candlesticks_140725-2255.jpg",
              imageAlt: "elegant hotel dining table breakfast"
            },
            {
              name: "Quiet lounge",
              price: "Included",
              description: "A calm indoor space to sit and reflect.",
              imageSrc: "https://img.b2bpic.net/free-photo/relax-sofa-window_1150-12924.jpg",
              imageAlt: "Comfortable lounge sofa beside a sunlit window"
            },
            {
              name: "Free Wi-Fi",
              price: "Complimentary",
              description: "Stay in touch with family back home.",
              imageSrc: "https://img.b2bpic.net/free-photo/gardening_23-2148020380.jpg",
              imageAlt: "hotel desk with laptop morning light"
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingFramedSlider" data-webild-section-id="PricingFramedSlider-1" data-section="pricing">
        <PricingFramedSlider
          title="Makkah guest rooms"
          script="rest"
          items={[
            {
              name: "Double Room",
              price: "By quote",
              period: "per night",
              description: "A quiet room for two with a double bed, air conditioning, wall TV, mini fridge, kettle, and wardrobe for calm rest between prayers.",
              specs: [
                {
                  label: "Guests",
                  value: "2"
                },
                {
                  label: "Beds",
                  value: "1 double bed"
                },
                {
                  label: "Bath",
                  value: "Private"
                }
              ],
              imageSrc: "https://storage.googleapis.com/webild/users/user_3ODCphkCsUpbc7gLI69Ryg1SSHb/uploaded-1798671208415-v2qets2l.png",
              imageAlt: "Double room at Manasek Al Bait Hotel with a double bed, white linens, wardrobe, air conditioning, mini fridge with kettle, and wall-mounted TV",
              cta: {
                text: "Send inquiry",
                href: "#contact-visit-arch"
              }
            },
            {
              name: "Triple Room",
              price: "By quote",
              period: "per night",
              description: "Comfortable space for three pilgrims with three single beds, padded headboard lighting, crisp linens, and dark wood finishes.",
              specs: [
                {
                  label: "Guests",
                  value: "3"
                },
                {
                  label: "Beds",
                  value: "3 single beds"
                },
                {
                  label: "Bath",
                  value: "Private"
                }
              ],
              imageSrc: "https://storage.googleapis.com/webild/users/user_3ODCphkCsUpbc7gLI69Ryg1SSHb/uploaded-1798671208413-djpm8zbx.png",
              imageAlt: "Triple room at Manasek Al Bait Hotel with three single beds, dark wood and grey padded headboard panels, wall sconces, and patterned navy carpet",
              cta: {
                text: "Ask about room",
                href: "#contact-visit-arch"
              }
            },
            {
              name: "Quadruple Room",
              price: "By quote",
              period: "per night",
              description: "Spacious room for four pilgrims with four single beds, sage bed runners, rolled towels, floor mats with slippers, and full-length curtains.",
              specs: [
                {
                  label: "Guests",
                  value: "4"
                },
                {
                  label: "Beds",
                  value: "4 single beds"
                },
                {
                  label: "Bath",
                  value: "Private"
                }
              ],
              imageSrc: "https://storage.googleapis.com/webild/users/user_3ODCphkCsUpbc7gLI69Ryg1SSHb/uploaded-1798671208416-bc2xhlc8.png",
              imageAlt: "Quadruple room at Manasek Al Bait Hotel with four single beds dressed in white linens and sage green runners, rolled towels, slippers, and grey curtains",
              cta: {
                text: "Send inquiry",
                href: "#contact-visit-arch"
              }
            },
            {
              name: "Quintuple Room",
              price: "By quote",
              period: "per night",
              description: "Generous room for families and groups with five single beds, warm recessed lighting, mini fridge, kettle, and dark wood bedside tables.",
              specs: [
                {
                  label: "Guests",
                  value: "5"
                },
                {
                  label: "Beds",
                  value: "5 single beds"
                },
                {
                  label: "Bath",
                  value: "Private"
                }
              ],
              imageSrc: "https://storage.googleapis.com/webild/users/user_3ODCphkCsUpbc7gLI69Ryg1SSHb/uploaded-1798671208418-1ygpatb1.png?_wi=2",
              imageAlt: "Quintuple room at Manasek Al Bait Hotel with five single beds, padded grey and dark wood headboard with recessed lighting, and patterned carpet",
              cta: {
                text: "Request rates",
                href: "#contact-visit-arch"
              }
            },
            {
              name: "Guest Room",
              price: "By quote",
              period: "per night",
              description: "Additional room option at Manasek Al Bait Hotel. Share your travel dates and party size to confirm layout and availability.",
              specs: [
                {
                  label: "Guests",
                  value: "On request"
                },
                {
                  label: "Beds",
                  value: "On request"
                },
                {
                  label: "Rates",
                  value: "By quote"
                }
              ],
              imageSrc: "https://storage.googleapis.com/webild/users/user_3ODCphkCsUpbc7gLI69Ryg1SSHb/uploaded-1798671208419-214cy4np.png",
              imageAlt: "Guest room interior at Manasek Al Bait Hotel",
              cta: {
                text: "Ask about room",
                href: "#contact-visit-arch"
              }
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialPhotoQuote" data-webild-section-id="TestimonialPhotoQuote-1" data-section="testimonial" data-scene>
        <TestimonialPhotoQuote
          items={[
            {
              quote: "The staff was welcoming throughout our stay, and being close to the Haram made daily prayers much easier.",
              name: "Chloe Sullivan",
              role: "Umrah guest"
            },
            {
              quote: "Our room on Ibrahim Al Khalil felt quiet and clean, and reception welcomed us smoothly upon arrival.",
              name: "James Reid",
              role: "Pilgrim and family guest"
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/luxury-bedroom-interior-with-rich-furniture-scenic-view-from-walkout-deck_1258-111480.jpg"
          imageAlt="Quiet hotel suite interior with warm furnishings"
          ariaLabel="Guest reviews"
        />
      </div>

      <div id="faq-plus-accordion" data-webild-section="FaqPlusAccordion" data-webild-section-id="FaqPlusAccordion-1" data-section="faq-plus-accordion">
        <FaqPlusAccordion
          title="Common stay questions"
          script="Before you inquire"
          items={[
            {
              title: "What is the check-in time?",
              description: "Standard check-in starts at 3:00 PM."
            },
            {
              title: "Is breakfast included?",
              description: "Yes, breakfast options are available for all guests."
            },
            {
              title: "Are prayer areas available?",
              description: "Yes, we have dedicated spaces for prayer inside the hotel."
            },
            {
              title: "How do I request a stay?",
              description: "Send your travel dates and guest count through the contact form below, and our team will reply with details for your stay."
            },
            {
              title: "Can families or groups stay?",
              description: "Yes, share your party size and room preferences in your inquiry so our team can assist with suitable arrangements."
            }
          ]}
          cta={{
            text: "Send an inquiry",
            href: "#contact-visit-arch"
          }}
        />
      </div>

      <div id="contact-visit-arch" data-webild-section="ContactVisitArch" data-webild-section-id="ContactVisitArch-1" data-section="contact-visit-arch">
        <ContactVisitArch
          title="Plan your stay"
          script="welcome"
          openTitle="Find us in Makkah"
          nameLabel="Full name"
          emailLabel="Email address"
          dayLabel="Day"
          timeLabel="Time"
          messageLabel="Your stay inquiry"
          submitText="Send an inquiry"
          sentText="Thank you, we will reply soon"
          sendingText="Sending..."
          errorText="Not sent, please try again"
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
