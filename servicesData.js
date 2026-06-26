// 1 Tax Services Database
// Contains details, descriptions, checklists and mock pricing for all 80+ services to power the mega menus and dynamic pages.

export const SERVICES_MENU = [
  {
    category: "Startup",
    description: "We guide you to start business from day one.",
    sections: [
      {
        title: "Business Registration",
        items: [
          { name: "Private Limited Company", path: "private-limited-company" },
          { name: "Limited Liability Partnership", path: "llp-registration-india" },
          { name: "Sole Proprietorship", path: "sole-proprietorship-registration" },
          { name: "Partnership Firm", path: "partnership-firm-registration" },
          { name: "One Person Company", path: "opc-one-person-company-india" },
          { name: "Startup India Registration", path: "startup-india-registration" },
          { name: "Indian Subsidiary", path: "indian-subsidiary" },
          { name: "Nidhi Company", path: "nidhi-company-registration" },
          { name: "Section 8 Company", path: "section-8-registration" },
          { name: "Farmer Producer Company", path: "farmer-producer-company-registration" }
        ]
      },
      {
        title: "Licenses & Registrations",
        items: [
          { name: "Digital Signature", path: "online-digital-signature-dsc" },
          { name: "MSME / SSI Registration", path: "msme-udyam-registration" },
          { name: "Udyam Registration", path: "udyam-registration" },
          { name: "Import Export Code", path: "import-export-ie-code-registration" },
          { name: "FSSAI Registration", path: "fssai-registration" },
          { name: "Professional Tax", path: "professional-tax-registration" },
          { name: "Hallmark Registration", path: "hallmark-registration" },
          { name: "BIS Registration", path: "bis-registration" },
          { name: "ISO Certification", path: "iso-certification" }
        ]
      }
    ]
  },
  {
    category: "Trademark & IP",
    description: "We help you to protect your business assets and intellectual property.",
    sections: [
      {
        title: "Trademark Services",
        items: [
          { name: "Trademark Registration", path: "trademark-registration" },
          { name: "Trademark Objection", path: "trademark-objection" },
          { name: "Trademark Certificate", path: "trademark-certificate" },
          { name: "Trademark Opposition", path: "trademark-opposition" },
          { name: "Trademark Hearing", path: "trademark-hearing" },
          { name: "Trademark Rectification", path: "trademark-rectification" },
          { name: "Trademark Infringement", path: "trademark-infringement" },
          { name: "Trademark Renewal", path: "trademark-renewal" },
          { name: "Trademark Transfer", path: "trademark-transfer" },
          { name: "Trademark Expedited Registration", path: "expedited-trademark-registration" }
        ]
      },
      {
        title: "Patent & Registrations",
        items: [
          { name: "USA Trademark Registration", path: "usa-trademark-registration" },
          { name: "International Trademark", path: "international-trademark" },
          { name: "Logo Design", path: "logo-design-ideas-online" },
          { name: "Design Registration", path: "design-registration" },
          { name: "Copyright Registration", path: "copyright-registration" },
          { name: "Copyright Infringement", path: "copyright-infringement" },
          { name: "Patent Registration", path: "patent-registration" },
          { name: "Provisional Patent", path: "provisional-patent" },
          { name: "Patent Infringement", path: "patent-infringement" }
        ]
      }
    ]
  },
  {
    category: "Tax & Compliance",
    description: "We guide you to manage your taxes and corporate filings from day one.",
    sections: [
      {
        title: "GST & Indirect Tax",
        items: [
          { name: "GST Registration", path: "gst-registration" },
          { name: "GST Return Filing", path: "gst-return-filing" },
          { name: "GST LUT Filing", path: "gst-lut-filing" },
          { name: "GST Registration Cancellation", path: "gst-registration-cancellation" },
          { name: "GST Annual Return", path: "gst-annual-return" },
          { name: "eWay Bill", path: "eway-bill" },
          { name: "Input Tax Credit", path: "input-tax-credit" },
          { name: "GST Advisory", path: "gst-advisory" },
          { name: "GST Appeal Order", path: "gst-appeal-order" }
        ]
      },
      {
        title: "Corporate Changes & Compliance",
        items: [
          { name: "Add a Director", path: "appointment-of-director" },
          { name: "Remove a Director", path: "removal-of-a-director" },
          { name: "Increase Authorized Capital", path: "authorized-capital" },
          { name: "Close Pvt Ltd Company", path: "winding-up-of-company" },
          { name: "Change Business Activity", path: "changing-objectives-of-business" },
          { name: "Change Registered Office", path: "change-registered-office-company-address" },
          { name: "RBI / FEMA Compliance", path: "proposal-for-rbi-compounding-application" },
          { name: "Change Company Name", path: "change-company-name" },
          { name: "Add Designated Partner", path: "adding-a-designated-partner" },
          { name: "Change LLP Agreement", path: "change-llp-agreement" },
          { name: "Close the LLP", path: "close-llp-limited-liability-partnership" }
        ]
      },
      {
        title: "Certifications & Appeals",
        items: [
          { name: "Net Worth Certificate", path: "net-worth-certificate" },
          { name: "Turnover Certificate", path: "turnover-certificate" },
          { name: "Income Certificate", path: "income-certificate" },
          { name: "Visa Purpose Certification", path: "visa-purpose-certification" },
          { name: "Foreign Remittance (15CA/CB)", path: "foreign-remittance-15ca-15cb" },
          { name: "Income Tax Appeal Order", path: "income-tax-appeal-order" },
          { name: "XBRL Filing Service", path: "xbrl-filing-service" }
        ]
      },
      {
        title: "Other Compliance",
        items: [
          { name: "Online Accounting Service", path: "online-accounting-compliance-service" },
          { name: "LLP Annual Filings", path: "llp-annual-filings" },
          { name: "ESI Registration", path: "esi-registration" },
          { name: "Professional Tax Registration", path: "professional-tax-registration" },
          { name: "Shops License", path: "shop-license" },
          { name: "POSH Compliance", path: "posh-compliance" },
          { name: "Payroll Maintenance", path: "payroll-maintenance" },
          { name: "TDS Return Filing", path: "tds-return-filing" },
          { name: "Individual ITR Filing", path: "individual-income-tax-filing" },
          { name: "Proprietorship ITR Filing", path: "proprietorship-tax-return-filing" },
          { name: "Income Tax Notice Reply", path: "income-tax-notice" },
          { name: "Proprietorship to Pvt Ltd", path: "proprietorship-to-private-limited-company" },
          { name: "Secretarial Audit Check", path: "compliance-check-secretarial-audit" },
          { name: "Due Diligence Report", path: "due-diligence-report" },
          { name: "Partnership to LLP", path: "partnership-to-llp" },
          { name: "Private to Public Limited", path: "private-limited-company-to-public-limited-company" },
          { name: "Private Company to OPC", path: "private-limited-company-to-opc" }
        ]
      }
    ]
  },
  {
    category: "Documentation",
    description: "Get legally verified contracts and drafts ready.",
    sections: [
      {
        title: "Legal Contracts",
        items: [
          { name: "Non Disclosure Agreement NDA", path: "non-disclosure-agreement-nda" },
          { name: "Service Level Agreement", path: "service-legal-agreement" },
          { name: "Franchise Agreement", path: "franchise-agreement" },
          { name: "Master Service Agreement", path: "master-service-agreement" },
          { name: "Shareholders Agreement", path: "shareholders-agreement" },
          { name: "Joint Venture Agreement", path: "joint-venture-agreement" }
        ]
      },
      {
        title: "Agreements & Wills",
        items: [
          { name: "Founders Agreement", path: "founders-agreement" },
          { name: "Vendor Agreement", path: "vendor-agreement" },
          { name: "Consultancy Agreement", path: "consultancy-agreement" },
          { name: "Memorandum of Understanding", path: "mou-memorandum-of-understanding" },
          { name: "Make a Will", path: "make-a-will" },
          { name: "Power of Attorney", path: "power-of-attorney" }
        ]
      },
      {
        title: "Internet Policies & Notices",
        items: [
          { name: "Terms of Service", path: "terms-of-service-privacy-policy" },
          { name: "GDPR Compliance Policy", path: "gdpr-compliance-protection-regulation" },
          { name: "Disclaimer", path: "disclaimer" },
          { name: "Rental Agreement", path: "rental-agreement" },
          { name: "Sale Deed", path: "sale-deed" },
          { name: "Legal Notice", path: "legal-notice" },
          { name: "Legal Notice for Recovery", path: "legal-notice-for-recovery-of-dues" },
          { name: "Cheque Bounce Notice", path: "cheque-bounce-notice" },
          { name: "Employment Agreement", path: "employment-agreement" }
        ]
      }
    ]
  }
];

export const getServiceDetails = (slug) => {
  // Try to find the item in our menu structure
  let matchedItem = null;
  let matchedCategory = "";
  
  for (const cat of SERVICES_MENU) {
    for (const sec of cat.sections) {
      const found = sec.items.find(item => item.path === slug);
      if (found) {
        matchedItem = found;
        matchedCategory = cat.category;
        break;
      }
    }
    if (matchedItem) break;
  }

  const name = matchedItem ? matchedItem.name : slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  const category = matchedCategory || "General Compliance";

  // Dynamic values based on the name length or hash to make them look distinct
  const hash = name.length;
  const price = 999 + (hash % 7) * 1000;
  const originalPrice = price + 1000 + (hash % 3) * 500;
  const days = 3 + (hash % 10);

  return {
    name,
    category,
    slug,
    price: `₹${price.toLocaleString("en-IN")}`,
    originalPrice: `₹${originalPrice.toLocaleString("en-IN")}`,
    timeline: `${days} Working Days`,
    description: `Get professional, legal assistance with ${name}. Our qualified CAs, CSs, and legal experts handle your application from draft preparation to final approval, ensuring error-free filings and full compliance with Indian authorities.`,
    benefits: [
      `100% Online & Hassle-free filing setup`,
      `Dedicated CA / CS & legal expert assigned to your task`,
      `Complete documentation drafting and validation support`,
      `Real-time status updates and transparent pricing dashboard`,
      `No hidden costs or unexpected government fee surprises`
    ],
    documents: [
      `PAN Card of the applicants / directors`,
      `Aadhaar Card or Passport / Voter ID`,
      `Latest Passport size photographs`,
      `Proof of registered office address (electricity bill/rent deed)`,
      `NOC from the owner of the premises`
    ],
    faqs: [
      {
        q: `What is the eligibility criteria for ${name}?`,
        a: `Most businesses and individuals residing in India are eligible. For company-level registrations, at least one director must be an Indian resident.`
      },
      {
        q: `How long does the registration process take?`,
        a: `On average, it takes about ${days} working days. The timeline is subject to government department processing times and document accuracy.`
      },
      {
        q: `Are there any recurring annual fees?`,
        a: `Yes, depending on the service, there might be annual compliance or return filing requirements. Our team will guide you on these post-registration.`
      }
    ]
  };
};
