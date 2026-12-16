import { contactEmail } from "@/lib/site-config";

/**
 * Contact details, studio locations and FAQ copy for the Contact page.
 * Supplied or approved by the owner (2026-11-16); nothing here is inferred.
 * Not hours, photographs or further locations: none have been supplied.
 */
export { contactEmail };
export const contactPhone = { display: "+92 325 8444022", href: "tel:+923258444022" };

export interface StudioLocation {
  id: "faisalabad" | "san-diego";
  kind: "Physical Studio" | "Virtual Office";
  city: string;
  addressLines: string[];
  phone?: typeof contactPhone;
  /** Google Maps search link built from the supplied address. */
  mapUrl: string;
}

const mapLink = (query: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

export const studios: StudioLocation[] = [
  {
    id: "faisalabad",
    kind: "Physical Studio",
    city: "Faisalabad",
    addressLines: ["IMAGYN Studios", "Five Star Building, Ground Floor", "Near Chase Up", "Faisalabad 38000", "Pakistan"],
    phone: contactPhone,
    mapUrl: mapLink("Five Star Building, Near Chase Up, Faisalabad 38000, Pakistan"),
  },
  {
    id: "san-diego",
    kind: "Virtual Office",
    city: "San Diego",
    addressLines: ["7920 Avenida Navidad", "San Diego, CA 92122", "United States"],
    mapUrl: mapLink("7920 Avenida Navidad, San Diego, CA 92122, United States"),
  },
];

export const studiosCopy = {
  heading: "Our Studios",
  intro: "Find us in Faisalabad or connect with our studio in San Diego.",
};

export interface FaqItem {
  question: string;
  answer: string;
}

/** Answers restate only what docs/04 confirms. No timelines, prices, guarantees or outcomes are promised. */
export const faqs: FaqItem[] = [
  {
    question: "What services does IMAGYN offer?",
    answer:
      "Three areas, all led by design: Branding & Design, Shopify & Digital Commerce, and AI & Digital Products. Imagyn Reviews, our own Shopify app, sits within the third.",
  },
  {
    question: "Do you work with startups and established brands?",
    answer:
      "Yes. We work with new brands that need an identity and a first store, and with established businesses that want to refine how they look and sell online. Tell us where you are and we will say plainly whether we are the right fit.",
  },
  {
    question: "How does a branding project begin?",
    answer:
      "With a conversation about your business, audience and goals. From there we agree the scope together before any design work starts, so you know what is being made and what it covers.",
  },
  {
    question: "Can IMAGYN design and develop our Shopify store?",
    answer:
      "Yes. We design and build Shopify stores, and you can see live examples in our Shopify work. Branding and store design can be done together so the store feels like the brand.",
  },
  {
    question: "Do you work with international clients?",
    answer:
      "Yes. We are based in Faisalabad, Pakistan, with a virtual office in San Diego, and we work with clients internationally, including in the USA and other English-speaking markets.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "It depends on the scope. A logo refresh and a full store build are very different jobs, so we give a timeline only after we understand what you need, and we do not quote one in advance.",
  },
  {
    question: "Can we request ongoing design support?",
    answer:
      "Ask us. If you need continuing design or store work after a project, mention it in your enquiry and we will talk through what is possible.",
  },
  {
    question: "How do we start a project?",
    answer:
      "Send an enquiry with the form on this page, or email hello@imagyn.co. Tell us about your brand, store or product and we will follow up with next steps.",
  },
];
