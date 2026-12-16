import type { LegalKind, LegalPageContent } from "@/types/legal";

/**
 * Draft policy text, written only from what this website actually does today:
 *
 *  - it has no analytics, advertising or tracking scripts, and sets no cookies;
 *  - its only browser storage is the visitor's own cookie-consent choice;
 *  - the enquiry form runs in the browser and does not yet send or store anything;
 *  - it is hosted on Vercel and its font is served from its own domain;
 *  - no contact email, postal address, company registration or governing law
 *    has been supplied.
 *
 * Anything not on that list is NOT stated as fact. Each gap is listed in the
 * page's `ownerReview` (shown in Sanity only, never on the site). These are
 * drafts for legal review, not advice and not a guarantee of compliance in
 * any jurisdiction.
 */

const DRAFT_NOTICE =
  "This is a draft prepared for review and is not yet legal advice. It describes how this website works today and will be updated as the website changes.";

const UPDATED = "2026-11-15";
/** Privacy and Cookie Policy: revised for the enquiry form, Google Analytics 4 and the Meta Pixel. */
const UPDATED_TOOLS = "2026-11-17";

const privacy: LegalPageContent = {
  kind: "privacy",
  title: "Privacy Policy",
  summary: "How Imagyn Studios handles personal information on this website.",
  lastUpdated: UPDATED_TOOLS,
  showDraftNotice: true,
  draftNotice: DRAFT_NOTICE,
  sections: [
    {
      heading: "Who we are",
      paragraphs: [
        "This website, imagyn.co, is operated by Imagyn Studios, an independent design-first studio based in Pakistan that works with clients internationally. In this policy, “we”, “us” and “our” mean Imagyn Studios.",
        "Our office is at Five Star Building, near Chase Up, Faisalabad 38000, Pakistan. You can reach us by email at hello@imagyn.co.",
        "The Imagyn Reviews product and its website at reviews.imagyn.co are separate from this website and have their own terms and privacy policy.",
      ],
    },
    {
      heading: "What this website collects",
      paragraphs: ["We keep the amount of personal information we handle small. This website collects:"],
      bullets: [
        "Technical data processed by our hosting provider when you load a page, such as your IP address, the pages requested, the date and time, and your browser and device type. This is part of how any website is delivered.",
        "Your cookie choices, stored in your own browser so that we can remember them. See the Cookie Policy.",
        "Information you send through the enquiry form. See the next section.",
        "If you agree, usage and advertising-measurement data collected by Google Analytics 4 and the Meta Pixel. See “Analytics and advertising measurement” below.",
      ],
    },
    {
      heading: "The enquiry form",
      paragraphs: [
        "The form on the Contact page asks for your name, email address and a description of your project, and optionally your phone number and a budget range.",
        "When you send the form, our server checks it and passes it to Resend, an email delivery service, which delivers it as an email to our inbox at hello@imagyn.co. We use the details to reply to you and to discuss your project. Your email address is set as the reply address so that we can answer you directly.",
        "We do not store submissions in a database on this website. To protect the form from abuse, our server briefly keeps a count of recent submissions per IP address and a one-way fingerprint of each sent message, to block repeats. These are held only in the server’s working memory, are never written to storage, and are cleared when that server instance is recycled.",
        "We do not send what you type into the form to Google Analytics or Meta.",
      ],
    },
    {
      heading: "Analytics and advertising measurement",
      paragraphs: [
        "These tools are optional. They load only after you agree to their category in the cookie banner or in “Cookie preferences”, and you can withdraw that agreement at any time.",
      ],
      bullets: [
        "Google Analytics 4 (analytics), provided by Google. It helps us understand how the website is used: which pages are viewed, how visitors arrive, and whether they click a contact link, start the enquiry form or send an enquiry. It collects technical information such as the pages viewed, the referring page, your browser, device and screen size, your language, an approximate location derived from your IP address, and a random identifier stored in a cookie. Google states that Google Analytics 4 does not log or store IP addresses.",
        "Meta Pixel (marketing), provided by Meta. It measures how visitors use the website, including visitors who arrive from our advertising on Meta’s platforms, and whether they click a contact link, select “Start a project” or send an enquiry. It collects technical information such as the pages viewed, your IP address, your browser and device, and an identifier stored in a cookie. Meta may link this information to a Meta account you are signed in to, and processes it under its own terms and privacy policy, including to provide and improve its advertising services.",
      ],
    },
    {
      heading: "Why we use information",
      paragraphs: ["We use the information described above only to:"],
      bullets: [
        "deliver, secure and maintain this website;",
        "reply to enquiries and discuss projects with the people who send them;",
        "remember your cookie choices;",
        "understand how the website is used, if you agree to analytics; and",
        "measure our advertising, if you agree to marketing.",
      ],
    },
    {
      heading: "Service providers and international processing",
      paragraphs: [
        "These providers process information to run the website on our behalf or, where you agree, for analytics and advertising measurement:",
      ],
      bullets: [
        "Vercel, which hosts the website and processes technical request data to serve it.",
        "Sanity, whose image delivery network (cdn.sanity.io) serves the website’s images and receives the technical data of those requests.",
        "Resend, which delivers enquiry-form submissions to our inbox, and our email provider, which hosts that inbox.",
        "Google (Google Analytics 4) and Meta (Meta Pixel), only if you agree to their categories.",
      ],
    },
    {
      heading: "Information that leaves your country",
      paragraphs: [
        "These providers operate internationally, and some of them, including Vercel, Resend, Google and Meta, may process information in the United States and other countries outside your own. Where the law requires it, they rely on recognised safeguards for these transfers, as described in their own terms.",
        "The website’s typeface is served from our own domain, so loading it does not send your details to a font provider.",
      ],
    },
    {
      heading: "Links to other websites",
      paragraphs: [
        "This website links to other websites, including client storefronts, the Imagyn Reviews listing on the Shopify App Store, Behance, and reviews.imagyn.co. Once you follow a link, the other site’s own privacy practices apply. We do not control them.",
      ],
    },
    {
      heading: "How long we keep information",
      paragraphs: [
        "We keep personal information only for as long as it is needed for the purpose it was collected for. Enquiry emails are kept in our inbox for as long as we need them to handle the enquiry and any project that follows.",
        "Analytics and advertising data are kept by Google and Meta according to their own retention periods and the retention settings of our accounts. Withdrawing consent stops new data being collected; it does not delete data already sent.",
      ],
    },
    {
      heading: "Your choices and rights",
      paragraphs: [
        "Depending on where you live, you may have rights over your personal information, such as asking what we hold, asking us to correct or delete it, or objecting to certain uses. You can change your cookie choices at any time using “Cookie preferences” in the footer of every page.",
        "To ask a question or make a request about your personal information, email hello@imagyn.co.",
      ],
    },
    {
      heading: "Children",
      paragraphs: ["This website is for a business audience and is not directed at children."],
    },
    {
      heading: "Changes to this policy",
      paragraphs: [
        "We will update this policy when the website changes, for example when we add or remove a tool that processes personal information. The date at the top shows when it was last updated.",
      ],
    },
  ],
  ownerReview: [
    "Legal name of the operating entity and its registration number, if any. The office address is published as supplied; confirm whether it is also the registered address.",
    "hello@imagyn.co is used as the privacy contact. Confirm it is monitored for privacy requests, and whether a dedicated address or a named data-protection contact is required.",
    "Which law(s) apply to you and to your visitors (for example GDPR, UK GDPR, CCPA/CPRA, Pakistani law), and the rights and lawful bases to state for each. Analytics and marketing rely on consent; enquiries on replying to the sender's request.",
    "Retention periods: how long enquiry emails are kept, and the GA4 data-retention setting (2 or 14 months) in the GA4 property.",
    "Meta: whether Meta's Business Tools Terms and its joint-controller role under EU law (for the collection and transmission of pixel data) need to be stated more specifically for your visitors.",
    "The page says Google states GA4 does not log or store IP addresses; this reflects Google's published documentation as of 2026-11 and should be rechecked periodically.",
    "Whether the Children statement matches your intended audience.",
  ],
  seo: {
    title: "Privacy Policy | Imagyn Studios",
    description: "How Imagyn Studios handles personal information on imagyn.co: what we collect, why, and the choices you have.",
  },
};

const terms: LegalPageContent = {
  kind: "terms",
  title: "Terms of Use",
  summary: "The terms for using this website.",
  lastUpdated: UPDATED,
  showDraftNotice: true,
  draftNotice: DRAFT_NOTICE,
  sections: [
    {
      heading: "About these terms",
      paragraphs: [
        "These terms apply to your use of imagyn.co, operated by Imagyn Studios, an independent design-first studio based in Pakistan. By using the website you agree to them. If you do not agree, please do not use the website.",
        "They cover the website only. Work for clients is agreed separately for each project, and the Imagyn Reviews product has its own terms at reviews.imagyn.co.",
      ],
    },
    {
      heading: "Using the website",
      paragraphs: ["You may use this website to learn about Imagyn Studios and to get in touch with us. You agree not to:"],
      bullets: [
        "use it in a way that is unlawful, or that harms or interferes with the website or its hosting;",
        "attempt to gain unauthorised access to the website, its systems or its content management tools; or",
        "copy or scrape it in bulk, or use it to send unsolicited messages.",
      ],
    },
    {
      heading: "Our work and intellectual property",
      paragraphs: [
        "The website’s design, text, code and the studio’s own artwork belong to Imagyn Studios or its licensors. You may view the website and share links to it. Please do not reproduce or reuse its content without permission.",
        "Project images show work made for clients and, in some cases, self-initiated work. Names, logos and trademarks shown belong to their respective owners, and their appearance does not imply endorsement.",
        "Some projects are self-initiated concepts, such as the Garnier rebranding study. A self-initiated concept is not commissioned by, affiliated with or endorsed by the brand it depicts, and each such project carries a notice to that effect.",
      ],
    },
    {
      heading: "Enquiries and quotations",
      paragraphs: [
        "Sending an enquiry does not create an agreement for us to carry out work. Any engagement starts only when we agree its scope, timing and cost with you in writing. The enquiry form is not yet connected, so please see the Privacy Policy for how it works today.",
      ],
    },
    {
      heading: "Third-party links",
      paragraphs: [
        "The website links to third-party sites, such as client storefronts, the Shopify App Store, Behance and reviews.imagyn.co. We are not responsible for their content, availability or privacy practices.",
      ],
    },
    {
      heading: "No warranties",
      paragraphs: [
        "The website is provided “as is” for general information. We try to keep it accurate and available, but we do not promise that it will be error-free, uninterrupted, or that every statement on it is complete or current.",
      ],
    },
    {
      heading: "Limitation of liability",
      paragraphs: [
        "To the extent the law allows, Imagyn Studios is not liable for loss arising from your use of, or inability to use, the website. Nothing in these terms limits liability that cannot lawfully be limited.",
      ],
    },
    {
      heading: "Governing law",
      paragraphs: [
        "The law that governs these terms and the courts that may hear disputes have not yet been specified. We will state them here once confirmed.",
      ],
    },
    {
      heading: "Contact",
      paragraphs: ["Questions about these terms can be sent to hello@imagyn.co. Our office is at Five Star Building, near Chase Up, Faisalabad 38000, Pakistan."],
    },
    {
      heading: "Changes to these terms",
      paragraphs: ["We may update these terms. The date at the top shows the latest version, and continued use of the website means you accept the update."],
    },
  ],
  ownerReview: [
    "Legal name of the operating entity. The office address is published as supplied; confirm whether it is also the registered address.",
    "Governing law and jurisdiction or venue for disputes. Nothing has been assumed.",
    "Whether limitations of liability and the “as is” wording are acceptable under the laws that apply to you.",
    "How client work is contracted (proposal, contract, deposit), so the “Enquiries and quotations” section is accurate.",
    "hello@imagyn.co is listed as the contact for questions. Confirm whether legal notices should go elsewhere or to a postal address.",
    "Whether you want to add terms for downloadable assets, client areas or user submissions, none of which exist today.",
  ],
  seo: {
    title: "Terms of Use | Imagyn Studios",
    description: "The terms for using imagyn.co, the website of Imagyn Studios.",
  },
};

const cookies: LegalPageContent = {
  kind: "cookies",
  title: "Cookie Policy",
  summary: "What this website stores in your browser, and how to control it.",
  lastUpdated: UPDATED_TOOLS,
  showDraftNotice: true,
  draftNotice: DRAFT_NOTICE,
  sections: [
    {
      heading: "What we mean by cookies",
      paragraphs: [
        "Cookies are small files that a website saves in your browser. This policy also covers similar technologies, such as local storage, that remember information between visits.",
      ],
    },
    {
      heading: "What this website uses",
      paragraphs: [
        "Essential storage is always on. Analytics and marketing are optional: their tools load, and their cookies are set, only after you agree to that category.",
      ],
      bullets: [
        "Your cookie choice (essential). A small record in your browser’s local storage, named “imagyn-consent”, that remembers which optional categories you accepted or rejected and when, so we do not ask again on every page. It stays until you change your choice or clear your browser’s site data, and is not used to identify you. If we change the optional tools in a way that needs your agreement again, we ask again.",
        "Google Analytics 4 (analytics). Sets “_ga”, which distinguishes visitors, and “_ga_” followed by an ID, which keeps the state of a session. Both last up to 2 years.",
        "Meta Pixel (marketing). Sets “_fbp”, which distinguishes browsers for advertising measurement, and, when you arrive through a link from Meta’s advertising, “_fbc”, which records that click. Both last up to 90 days.",
      ],
    },
    {
      heading: "What the optional tools collect",
      paragraphs: [
        "Google Analytics 4 helps us understand how the website is used, such as which pages are viewed and whether an enquiry is sent. The Meta Pixel measures how visitors, including those who arrive from our advertising on Meta’s platforms, use the website. Both receive technical information such as the pages viewed, your browser and device, and your IP address, together with events such as clicking a contact link or sending an enquiry. We do not send them what you type into the enquiry form.",
        "Google and Meta process this information under their own terms and privacy policies, and may process it outside your country. See the Privacy Policy for more detail.",
      ],
    },
    {
      heading: "Changing your mind",
      paragraphs: [
        "Use “Cookie preferences” in the footer of any page to change your choices at any time. If you withdraw consent for a category, its tool stops sending data straight away and we delete the cookies it set where your browser allows. Data already sent before you withdrew is kept by the provider under its own retention rules.",
        "You can also block or delete cookies and site data in your browser settings. Google offers a browser add-on that opts out of Google Analytics on every website, and Meta lets you manage ad preferences in your Meta account settings.",
      ],
    },
    {
      heading: "Changes to this policy",
      paragraphs: ["We will update this policy when the website’s use of cookies changes. The date at the top shows the latest version."],
    },
  ],
  ownerReview: [
    "Cookie names and durations are the providers' defaults as documented in 2026-11 (GA4: _ga and _ga_<ID>, up to 2 years; Meta: _fbp and _fbc, 90 days). Recheck if the GA4 cookie expiration setting is changed.",
    "Confirm the consent record is acceptable: it is kept in local storage under “imagyn-consent” with no expiry set by the website, and the banner asks again when the consent version changes (version 2 added the Meta Pixel).",
    "Check what rules apply to your visitors (for example the ePrivacy Directive, GDPR, UK PECR, CCPA/CPRA) and whether a periodic re-ask (for example every 12 months) is expected.",
  ],
  seo: {
    title: "Cookie Policy | Imagyn Studios",
    description: "What imagyn.co stores in your browser and how to change your cookie preferences.",
  },
};

const accessibility: LegalPageContent = {
  kind: "accessibility",
  title: "Accessibility Statement",
  summary: "Our commitment to an accessible website, what we have done, and what we know is not yet right.",
  lastUpdated: UPDATED,
  showDraftNotice: true,
  draftNotice: DRAFT_NOTICE,
  sections: [
    {
      heading: "Our commitment",
      paragraphs: [
        "Imagyn Studios wants everyone to be able to use this website. We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA, and we treat accessibility problems as defects to fix.",
      ],
    },
    {
      heading: "What we have done",
      bullets: [
        "Pages use semantic HTML with a clear heading order and landmark regions.",
        "Everything can be used with a keyboard, with visible focus, and there is a “Skip to content” link.",
        "Images that carry meaning have text descriptions.",
        "The layout adapts from mobile to large desktop screens, and text can be resized.",
        "Motion respects the “reduce motion” setting in your device.",
        "Form fields have labels, and the cookie preferences panel can be used and closed with the keyboard.",
      ],
      paragraphs: ["These are the measures we have put in place so far."],
    },
    {
      heading: "Known limitations",
      paragraphs: [
        "This website has not yet had a formal accessibility audit, so there may be problems we have not found. The ones we know about:",
      ],
      bullets: [
        "The homepage work carousel moves by itself. It pauses when you hover over it or focus inside it, and it does not move at all when your device is set to reduce motion, but it does not yet have its own pause button.",
        "Some project images contain text inside the artwork, such as logos and mock-ups. Their descriptions summarise the work rather than reproducing every word.",
        "Third-party sites we link to, such as client storefronts, are outside our control.",
      ],
    },
    {
      heading: "Tell us about a problem",
      paragraphs: [
        "If you find something on this website hard to use, please email hello@imagyn.co and say what you were trying to do and which page it happened on. We will aim to put it right. You can also email hello@imagyn.co.",
      ],
    },
    {
      heading: "About this statement",
      paragraphs: [
        "This statement was prepared from our own review of the website and has not been verified by an independent auditor. The date at the top shows when it was last updated.",
      ],
    },
  ],
  ownerReview: [
    "hello@imagyn.co is listed as the accessibility contact. Decide whether to commit to a response time; none has been assumed.",
    "Decide whether to add a pause button to the homepage carousel, then update the known-limitations list.",
    "If you commission an accessibility audit, add its date, scope and result.",
    "Confirm which accessibility law or standard you want to reference (for example WCAG 2.2 AA only, the EU Accessibility Act, the ADA).",
  ],
  seo: {
    title: "Accessibility Statement | Imagyn Studios",
    description: "Imagyn Studios' commitment to an accessible website at imagyn.co, what we have done, and known limitations.",
  },
};

export const legalPages: LegalPageContent[] = [privacy, terms, cookies, accessibility];

export const legalKinds: LegalKind[] = ["privacy", "terms", "cookies", "accessibility"];

export const localLegalPage = (kind: LegalKind): LegalPageContent => legalPages.find((p) => p.kind === kind) as LegalPageContent;
