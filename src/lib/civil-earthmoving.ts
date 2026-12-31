export const CIVIL_PATH = "/civil-earthmoving-capability-statement";
export const CIVIL_URL = "https://anaxabids.com.au/civil-earthmoving-capability-statement";

export const CIVIL_TITLE = "Civil & Earthmoving Capability Statement WA | Anaxa";
export const CIVIL_DESCRIPTION =
  "Evidence-backed civil and earthmoving capability statements for WA subcontractors. Show estimators your ABN, insurance limits, fleet and project proof. Perth, fixed price.";
export const CIVIL_OG_DESCRIPTION =
  "What WA civil estimators check in a capability statement, and a fictional before-and-after example from Redbank Civil & Earthmoving.";
export const CIVIL_OG_IMAGE_ALT = "Anaxa: capability statements for WA subcontractors";

export const CIVIL_FAQS = [
  {
    question: "How much does a civil or earthmoving capability statement cost?",
    answer:
      "The Founding Client Offer is $995 AUD for the first 3 clients, paid as a $497.50 deposit and $497.50 on final delivery. It includes a full 4–6 page capability statement PDF plus editable master, 3–4 evidence-backed case studies, 1 revision round, a Tender-Readiness Gap Checklist, 12 months hosted Living Capability Statement page, and 1 complimentary BidCheck AU assessment (https://bidcheck.au), subject to BidCheck AU being available for customer use. Thereafter the standard package is $1,250, paid as a $625 deposit and $625 on final delivery. The complimentary BidCheck AU assessment is not bundled by default in the $1,250 standard package. The optional Always-Current Pass is $79/mo, with no forced recurring plan. No GST is charged. Payment details are issued after a place is reserved.",
  },
  {
    question: "How long does it take?",
    answer:
      "Delivery is 5–7 business days from receipt of complete client inputs, meaning the discovery call and the evidence pack. If key proof is missing, the delivery clock pauses at no extra cost until it is supplied, or the statement is delivered with verified facts only and the gaps are flagged.",
  },
  {
    question: "Will a capability statement get us prequalified with Main Roads WA or onto a WALGA panel?",
    answer:
      "No. A capability statement supports initial procurement screening. It is not formal prequalification, Main Roads WA or WALGA panel membership, or a guarantee of tender invitations. Registration on Tenders WA, VendorPanel or ICN Gateway gives access to opportunities and is not prequalification either.",
  },
  {
    question: "What if we don't have ISO certification or a formal safety system?",
    answer:
      "Anaxa never invents credentials. If a certification or document is missing, it is either left out or described accurately, for example as a documented internal system that is not third-party certified, and noted on your Tender-Readiness Gap Checklist.",
  },
  {
    question: "Do we need a subscription?",
    answer:
      "No. 12 months of hosted Living Capability Statement page access is included with every rebuild, with no forced subscription. The Always-Current Pass at $79/mo is optional. Cancelling the optional $79/mo Always-Current Pass during the first 12 months leaves your included 12-month live hosted Living Capability Statement page intact. Cancelling only pauses quarterly refreshes; the live page remains active for the full included 12 months before transitioning to the static Verified-As-At Contact Snapshot. BidCheck AU is a separate product at $79 for a single assessment or $99/mo.",
  },
  {
    question: "Is the Redbank Civil & Earthmoving example a real client?",
    answer:
      "No. Redbank Civil & Earthmoving is an illustrative fictional composite built by Anaxa to show a before and after from the same 2026 evidence pack.",
  },
  {
    question: "What does the Free 10-Min Scope Check include?",
    answer:
      "Send your current capability statement or website. Within 2 business days you receive a 1-page scorecard with 3 concrete shortcomings and 1 commercial improvement. It is buyer-side feedback, not a free redesign. When you are ready to proceed, the primary next step is Start my capability statement.",
  },
] as const;

export const CIVIL_SCREENING_ROWS = [
  {
    check: "ABN and legal entity",
    shows:
      "Legal name, ABN and ACN on page 1, matching your tender schedules and invoices.",
    ready: "Current ABN record",
  },
  {
    check: "Public liability and workers compensation limits",
    shows:
      'The public liability limit in dollars, and WA workers compensation cover, not "insurance available on request". Plant and contract works cover where you hold it.',
    ready: "Current certificates of currency",
  },
  {
    check: "Plant and fleet register",
    shows:
      "Owned and hired plant, unit counts, machine control (for example 3D-GPS), and how the fleet is maintained.",
    ready: "Fleet list or asset register",
  },
  {
    check: "Comparable WA project values and referees",
    shows:
      "Recent projects with client type, location, scope, dates and contract value, plus referees who have agreed to be contacted.",
    ready: "Project list with values; referee consent",
  },
  {
    check: "WHS, ISO and management systems",
    shows:
      "Certifications with scope and expiry, and honest wording for systems that are documented but not third-party certified. Safety figures only where you can support them.",
    ready: "ISO certificates, WHS manual, safety statistics",
  },
  {
    check: "Licences",
    shows:
      "Licences and tickets relevant to the work, such as high-risk work licences for plant operators, and any trade licences held by you or your nominated subcontractors.",
    ready: "Licence copies and expiry dates",
  },
] as const;

export const civilEarthmovingJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://anaxabids.com.au/#organization",
      name: "Anaxa",
      legalName: "A.C.N. 699 029 591 PTY LTD",
      url: "https://anaxabids.com.au/",
      email: "hello@anaxabids.com.au",
      logo: "https://anaxabids.com.au/og.jpg",
      vatID: "32 699 029 591",
      identifier: [
        { "@type": "PropertyValue", propertyID: "ABN", value: "32 699 029 591" },
        { "@type": "PropertyValue", propertyID: "ACN", value: "699 029 591" },
      ],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Perth",
        addressRegion: "WA",
        postalCode: "6149",
        addressCountry: "AU",
      },
      areaServed: { "@type": "State", name: "Western Australia" },
    },
    {
      "@type": "Service",
      "@id": "https://anaxabids.com.au/civil-earthmoving-capability-statement#service",
      name: "Civil and earthmoving capability statement for WA subcontractors",
      serviceType: "Capability statement writing and design",
      description:
        "Fixed-price capability statement rebuilds for Western Australian civil and earthmoving subcontractors, built from the business's own evidence: ABN, licences, insurance limits, plant and fleet, project values, referees and WHS systems.",
      url: "https://anaxabids.com.au/civil-earthmoving-capability-statement",
      provider: { "@id": "https://anaxabids.com.au/#organization" },
      areaServed: { "@type": "State", name: "Western Australia" },
      audience: {
        "@type": "BusinessAudience",
        audienceType: "WA civil, earthmoving and civil subcontracting businesses",
      },
      offers: [
        {
          "@type": "Offer",
          name: "Founding Client Offer (first 3 clients)",
          price: "995",
          priceCurrency: "AUD",
          url: "https://anaxabids.com.au/#pricing",
          availability: "https://schema.org/InStock",
          description:
            "First 3 clients. $995 AUD, $497.50 deposit and $497.50 on final delivery. Includes a 4–6 page capability statement PDF plus editable master, 3–4 evidence-backed case studies, 1 revision round, Tender-Readiness Gap Checklist, 12 months hosted Living Capability Statement page, and 1 complimentary BidCheck AU assessment (https://bidcheck.au), subject to BidCheck AU being available for customer use. No GST charged.",
        },
        {
          "@type": "Offer",
          name: "Standard capability statement package",
          price: "1250",
          priceCurrency: "AUD",
          url: "https://anaxabids.com.au/#pricing",
          description:
            "Fixed-price capability statement package after the first 3 Founding Client Offer places. $1,250 AUD, $625 deposit and $625 on final delivery. 1 complimentary BidCheck AU assessment is not bundled by default in the $1,250 standard package. No GST charged.",
        },
        {
          "@type": "Offer",
          name: "Always-Current Pass (optional)",
          priceCurrency: "AUD",
          url: "https://anaxabids.com.au/#pricing",
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: "79",
            priceCurrency: "AUD",
            billingDuration: "P1M",
            unitText: "month",
          },
          description:
            "Optional monthly hosted pass, cancel anytime. Cancelling the optional $79/mo Always-Current Pass during the first 12 months leaves your included 12-month live hosted Living Capability Statement page intact. Cancelling only pauses quarterly refreshes; the live page remains active for the full included 12 months before transitioning to the static Verified-As-At Contact Snapshot. No GST charged.",
        },
      ],
    },
    {
      "@type": "WebPage",
      "@id": "https://anaxabids.com.au/civil-earthmoving-capability-statement#webpage",
      url: "https://anaxabids.com.au/civil-earthmoving-capability-statement",
      name: "Civil & Earthmoving Capability Statement WA | Anaxa",
      inLanguage: "en-AU",
      isPartOf: { "@id": "https://anaxabids.com.au/#organization" },
      about: { "@id": "https://anaxabids.com.au/civil-earthmoving-capability-statement#service" },
      breadcrumb: { "@id": "https://anaxabids.com.au/civil-earthmoving-capability-statement#breadcrumb" },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://anaxabids.com.au/civil-earthmoving-capability-statement#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Anaxa", item: "https://anaxabids.com.au/" },
        {
          "@type": "ListItem",
          position: 2,
          name: "Civil & earthmoving capability statement",
          item: "https://anaxabids.com.au/civil-earthmoving-capability-statement",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://anaxabids.com.au/civil-earthmoving-capability-statement#faq",
      mainEntity: CIVIL_FAQS.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
} as const;
