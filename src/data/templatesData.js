// Content Clustering and Reusable Scaling Templates
export const templatesData = {
  clusters: [
    {
      id: "gst-cluster",
      title: "GST Registration & Filing Hub",
      pillar: "The Complete Guide to Goods & Services Tax (GST) in India",
      supportings: [
        { title: "GST Registration for Private Limited Company", type: "Supporting Article", status: "Sample Ready", slug: "gst-registration-private-limited-company" },
        { title: "Turnover Threshold Limits for Mandatory GST Registration", type: "Supporting Article", status: "Planned", slug: "gst-registration-threshold-limits" },
        { title: "Step-by-Step GST Registration for Partnership & LLPs", type: "Supporting Article", status: "Planned", slug: "gst-registration-partnership-llp" },
        { title: "How to Claim Input Tax Credit (ITC): Complete Guide", type: "Supporting Article", status: "Planned", slug: "how-to-claim-input-tax-credit" },
        { title: "GST Registration Cancellation & Revocation Process", type: "Supporting Article", status: "Planned", slug: "gst-registration-cancellation-revocation" }
      ]
    },
    {
      id: "fssai-cluster",
      title: "Food Safety & FSSAI Licensing Hub",
      pillar: "Ultimate Guide to Food Business Registrations in India",
      supportings: [
        { title: "How to Apply for FSSAI License Online", type: "Supporting Article", status: "Sample Ready", slug: "apply-fssai-license-online" },
        { title: "Basic vs. State vs. Central FSSAI License: Which One Do You Need?", type: "Supporting Article", status: "Planned", slug: "types-fssai-licenses" },
        { title: "Food License Checklist for Cloud Kitchens & Home Bakers", type: "Supporting Article", status: "Planned", slug: "food-license-cloud-kitchens-home-bakers" },
        { title: "Fostac Training and Food Safety Supervisor Rules", type: "Supporting Article", status: "Planned", slug: "fostac-training-food-safety" },
        { title: "FSSAI License Renewal and Penalties for Delay", type: "Supporting Article", status: "Planned", slug: "fssai-renewal-penalties" }
      ]
    },
    {
      id: "trademark-cluster",
      title: "Trademark & Brand Protection Hub",
      pillar: "Comprehensive Guide to Brand Name and Logo Protection",
      supportings: [
        { title: "Trademark Registration Process in India", type: "Supporting Article", status: "Sample Ready", slug: "trademark-registration-process-india" },
        { title: "How to Do a Trademark Public Search (Step-by-Step)", type: "Supporting Article", status: "Planned", slug: "how-trademark-public-search-india" },
        { term: "Cost of Trademark Filing: MSME Startup vs. Enterprise", type: "Supporting Article", status: "Planned", slug: "cost-trademark-filing-startup" },
        { title: "How to Reply to Trademark Objections & Examination Reports", type: "Supporting Article", status: "Planned", slug: "trademark-objection-reply" },
        { title: "Top Trademark Infringement Cases in India: Lessons for Brands", type: "Supporting Article", status: "Planned", slug: "trademark-infringement-cases-lessons" }
      ]
    },
    {
      id: "startup-cluster",
      title: "Startup & MSME Scale-Up Hub",
      pillar: "Ultimate Playbook on Legal Registrations for Indian Startups",
      supportings: [
        { title: "MSME Registration Benefits for Startups", type: "Supporting Article", status: "Sample Ready", slug: "msme-registration-benefits-startups" },
        { title: "How to Register a Private Limited Company", type: "Supporting Article", status: "Planned", slug: "register-private-limited-company" },
        { title: "DPIIT Startup India Recognition: Benefits and Steps", type: "Supporting Article", status: "Planned", slug: "dpiit-startup-india-recognition" },
        { title: "Delayed Payments Under MSME: How to File Claim", type: "Supporting Article", status: "Planned", slug: "delayed-payments-msme-samadhaan" },
        { title: "Udyam Aadhaar vs. Udyam Registration: What Has Changed?", type: "Supporting Article", status: "Planned", slug: "udyam-aadhaar-vs-udyam-registration" }
      ]
    },
    {
      id: "iso-cluster",
      title: "ISO Standards & Quality Compliance Hub",
      pillar: "The Quality Management Playbook for Indian Small Businesses",
      supportings: [
        { title: "ISO Certification Process for Small Businesses", type: "Supporting Article", status: "Sample Ready", slug: "iso-certification-process-small-businesses" },
        { title: "IAF vs. Non-IAF ISO Certificates: Complete Guide", type: "Supporting Article", status: "Planned", slug: "iaf-vs-non-iaf-iso-certificates" },
        { title: "Steps to Ace Your ISO 9001:2015 Audit", type: "Supporting Article", status: "Planned", slug: "ace-iso-9001-audit" },
        { title: "ISO 27001 Checklist for IT Startups & SaaS Brands", type: "Supporting Article", status: "Planned", slug: "iso-27001-checklist-it-startups" },
        { title: "Cost and ROI of ISO 14001 Quality System Standards", type: "Supporting Article", status: "Planned", slug: "cost-roi-iso-14001" }
      ]
    }
  ],
  calendar: [
    { date: "Day 1", topic: "GST Registration for Pvt Ltd", status: "Scheduled", cluster: "GST" },
    { date: "Day 2", topic: "Trademark Search Walkthrough", status: "Drafting", cluster: "Trademark" },
    { date: "Day 3", topic: "MSME Benefits for IT Startups", status: "Planned", cluster: "Startup" },
    { date: "Day 4", topic: "FSSAI Food License for Cloud Kitchens", status: "Planned", cluster: "FSSAI" },
    { date: "Day 5", topic: "ISO 9001 Internal Audit Standard Checklist", status: "Planned", cluster: "ISO" },
    { date: "Day 6", topic: "How to File Trademark Objection Reply", status: "Planned", cluster: "Trademark" },
    { date: "Day 7", topic: "GST Input Tax Credit Rules (2026)", status: "Planned", cluster: "GST" }
  ]
};
