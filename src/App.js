import React, { useState, useMemo, useCallback, useRef } from "react";

// Tracker brand colors extracted from website
const COLORS = {
  primary: "#00A5B8", // Tracker teal
  primaryDark: "#008A9A",
  secondary: "#2D3748", // Dark slate
  accent: "#F6AD55", // Orange accent
  success: "#48BB78",
  warning: "#ECC94B",
  error: "#F56565",
  background: "#F7FAFC",
  cardBg: "#FFFFFF",
  text: "#2D3748",
  textLight: "#718096",
  border: "#E2E8F0",
  tableBorder: "#d4cfc0",
  tableHeader: "#edeadf",
};

// Currency data
const CURRENCIES = {
  GBP: { symbol: "£", name: "GBP (£)", rate: 1 },
  EUR: { symbol: "€", name: "EUR (€)", rate: 1.15 },
  USD: { symbol: "$", name: "USD ($)", rate: 1.3 },
  CAD: { symbol: "C$", name: "CAD ($)", rate: 1.85 },
  AUD: { symbol: "A$", name: "AUD ($)", rate: 2 },
  NZD: { symbol: "NZ$", name: "NZD ($)", rate: 2.38 },
};

// License pricing per user/month
const LICENSE_PRICING = {
  Launch: { GBP: 69, EUR: 79, USD: 79, CAD: 115, AUD: 135, NZD: 165 },
  Core: { GBP: 89, EUR: 99, USD: 99, CAD: 149, AUD: 175, NZD: 215 },
  Professional: { GBP: 130, EUR: 149, USD: 149, CAD: 249, AUD: 275, NZD: 315 },
  Enterprise: { GBP: 225, EUR: 249, USD: 249, CAD: 399, AUD: 449, NZD: 539 },
};

// Jobs+ pricing
const JOBS_PLUS_PRICING = {
  setup: { GBP: 500, EUR: 575, USD: 650, CAD: 925, AUD: 1000, NZD: 1200 },
  ongoing: { GBP: 350, EUR: 403, USD: 455, CAD: 648, AUD: 700, NZD: 840 },
};

// Onboarding rates and minimums (minimums in USD base)
const ONBOARDING = {
  Launch: { rate: 0.05, minimum: 500, threshold: 0 },
  Core: { rate: 0.1, minimum: 2000, threshold: 2500 },
  Professional: { rate: 0.2, minimum: 4000, threshold: 20000 },
  Enterprise: { rate: 0.3, minimum: 8000, threshold: 50000 },
};

// Text Message Bundle Pricing
const TEXT_BUNDLES = [
  { volume: 100, GBP: 15, EUR: 17, USD: 20, CAD: 28, AUD: 30, NZD: 36 },
  { volume: 250, GBP: 25, EUR: 29, USD: 33, CAD: 46, AUD: 50, NZD: 60 },
  { volume: 500, GBP: 40, EUR: 46, USD: 52, CAD: 74, AUD: 80, NZD: 95 },
  { volume: 1000, GBP: 66, EUR: 76, USD: 86, CAD: 122, AUD: 132, NZD: 157 },
  { volume: 2000, GBP: 120, EUR: 138, USD: 156, CAD: 222, AUD: 240, NZD: 286 },
  { volume: 3000, GBP: 170, EUR: 196, USD: 221, CAD: 315, AUD: 340, NZD: 405 },
  { volume: 4000, GBP: 220, EUR: 253, USD: 286, CAD: 407, AUD: 440, NZD: 524 },
  { volume: 5000, GBP: 270, EUR: 311, USD: 351, CAD: 500, AUD: 540, NZD: 643 },
  { volume: 6000, GBP: 320, EUR: 368, USD: 416, CAD: 592, AUD: 640, NZD: 762 },
  { volume: 7000, GBP: 370, EUR: 426, USD: 481, CAD: 685, AUD: 740, NZD: 881 },
  { volume: 8000, GBP: 420, EUR: 483, USD: 546, CAD: 777, AUD: 840, NZD: 1000 },
  { volume: 9000, GBP: 470, EUR: 541, USD: 611, CAD: 870, AUD: 940, NZD: 1119 },
  {
    volume: 10000,
    GBP: 520,
    EUR: 598,
    USD: 676,
    CAD: 962,
    AUD: 1040,
    NZD: 1238,
  },
];

// Background Checks Bundle Pricing
const BACKGROUND_CHECK_BUNDLES = [
  { volume: 50, GBP: 175, EUR: 201, USD: 228, CAD: 324, AUD: 350, NZD: 417 },
  { volume: 100, GBP: 330, EUR: 380, USD: 429, CAD: 611, AUD: 660, NZD: 786 },
  {
    volume: 250,
    GBP: 775,
    EUR: 891,
    USD: 1008,
    CAD: 1434,
    AUD: 1550,
    NZD: 1845,
  },
  {
    volume: 500,
    GBP: 1450,
    EUR: 1668,
    USD: 1885,
    CAD: 2683,
    AUD: 2900,
    NZD: 3452,
  },
  {
    volume: 1000,
    GBP: 2750,
    EUR: 3163,
    USD: 3575,
    CAD: 5088,
    AUD: 5500,
    NZD: 6548,
  },
];

// Feature lists for each package
const PACKAGE_FEATURES = {
  Launch: [
    {
      name: "Core CRM & ATS",
      description:
        "All Client, Contact, Lead, Job, Candidate, Placement and Activity Management",
    },
    {
      name: "Job Board Post (1,000+ job boards)",
      description: "LogicMelon embedded",
    },
    {
      name: "CV Search (LogicMelon)",
      description: "Search CVs via LogicMelon integration",
    },
    {
      name: "Web Documents",
      description: "Tracker e-Signature solution similar to DocuSign",
    },
    {
      name: "Standard Workflows",
      description:
        "Workflows defined in Tools & Settings such as Placement Workflow",
    },
    {
      name: "Custom Reporting (Standard Views)",
      description:
        "Full Custom Report builder with access to base view for each entity",
    },
    {
      name: "Dashboards",
      description: "Full ability to create and share dashboards",
    },
    {
      name: "AI (Generative)",
      description:
        "Email creation, job description creation, candidate summaries etc",
    },
    {
      name: "Client Portal for Jobs",
      description: "Ability to share candidates on the Client Portal",
    },
    {
      name: "Capture Extension",
      description:
        "Chrome extension for parsing LinkedIn profiles and job board downloads",
    },
    {
      name: "Outlook/Gmail Add-In",
      description: "Full Outlook Desktop/Web and Gmail Extensions",
    },
    {
      name: "Export Reports",
      description: "Ability to export reports to Excel or CSV",
    },
    {
      name: "Campaigner (Own Mail Server)",
      description:
        "Full campaigner function for bulk emailing from own mail accounts",
    },
    {
      name: "Billing/Invoicing",
      description: "Ability to raise and send invoices",
    },
    {
      name: "VOIP",
      description:
        "Telephony support for CloudCall, RingCentral, Dialpad, MS Teams",
    },
    { name: "SMS", description: "2-way Text SMS" },
    {
      name: "Mobile for Users",
      description: "Access to Tracker OTM for User Access",
    },
    { name: "Hot Lists", description: "Unlimited Hot/Send Lists" },
    {
      name: "Kanbans",
      description: "Ability to create and share real-time Kanbans",
    },
    {
      name: "Social Posting",
      description: "X, Facebook, Indeed, LinkedIn posting",
    },
    { name: "References", description: "Candidate Referencing" },
    {
      name: "Registration/Applications",
      description: "Links/hosting for candidate registration",
    },
    {
      name: "Template Workflow",
      description: "Reminders, updates, notifications from templates",
    },
    {
      name: "Industry Insights",
      description: "Access to industry insights and benchmarking",
    },
  ],
  Core: [
    {
      name: "Everything in Launch",
      description: "All Launch features included",
      highlight: true,
    },
    {
      name: "Job Board Search (400+ job boards)",
      description: "Daxtra Job Board Search embedded",
    },
    {
      name: "Jobs Lite",
      description:
        "Free client job board (part branded) with full application handling",
    },
    { name: "WhatsApp", description: "WhatsApp for Business" },
    {
      name: "Candidate Prospecting",
      description: "Candidate Prospecting, matching, sending and tracking",
    },
    { name: "Big Screen Dashboards", description: "Dashboards on Big Screens" },
    {
      name: "KnowledgeBase",
      description: "Full KnowledgeBase function for storing articles",
    },
    { name: "GDPR", description: "GDPR tracking and Data Tools" },
    {
      name: "Data Management Tools",
      description: "Find, clean or canvas people based on data",
    },
    { name: "Chat Support", description: "Real-time Chat support" },
    {
      name: "LinkedIn RSC (Basic)",
      description: "Basic LinkedIn RSC integration",
    },
  ],
  Professional: [
    {
      name: "Everything in Core",
      description: "All Core features included",
      highlight: true,
    },
    {
      name: "Workflow Automation",
      description:
        "Full Automation suite with multi-step automations, auto-enrol, auto-stop",
    },
    {
      name: "AutoAction",
      description: "Auto-Action from the Shortlist based on drag and drop",
    },
    {
      name: "Watchdogs",
      description: "Watchdogs on Candidates, Job boards, Candidate harvesting",
    },
    {
      name: "Custom Reporting (All Views)",
      description: "Full access to all Custom Report views",
    },
    {
      name: "Scheduled Reports",
      description: "Automated distribution to internal and external parties",
    },
    {
      name: "Sequencer (Communication)",
      description: "Email and text automated sequencing with auto-enrol/stop",
    },
    {
      name: "LinkedIn RSC (Connected)",
      description: "LinkedIn RSC and Connected Projects access",
    },
    {
      name: "AI (Agentic)",
      description: "Agentic library of Agents within Automation suite",
    },
    { name: "AI (EVA)", description: "Access to EVA interface (Tracker LLM)" },
    {
      name: "Assignments",
      description: "Track and manage delivery of projects, tasks and finances",
    },
    {
      name: "Temp Timesheets",
      description: "Timesheet and Expense tracker (non-dynamic rates)",
    },
    {
      name: "Candidate Portal",
      description:
        "Full Portal: Timesheets, Forms, Compliance, Availability, Payroll",
    },
    {
      name: "Accounting Integration",
      description: "Full 2-way integration with Quickbooks, Xero, Sage",
    },
    {
      name: "Live Report Link",
      description: "Live linking to Excel or PowerBI with auto-refresh",
    },
    {
      name: "Campaigner+ (SendGrid)",
      description: "Use SendGrid for more robust campaigning",
    },
    {
      name: "Candidate Compliance",
      description: "Track and retrieve compliance items via Portal",
    },
    {
      name: "Full Video Suite",
      description: "Video Resumes/Interviews/Emails",
    },
    { name: "TrackerChat", description: "Internal chat and messaging service" },
    {
      name: "Web Forms",
      description: "Powerful forms with quarantine process",
    },
    {
      name: "Candidate Prospecting (Bulk)",
      description: "Bulk prospect candidates to clients",
    },
    {
      name: "Zapier Integration",
      description: "Comprehensive 2-way Zapier integration",
    },
    {
      name: "Mobile for Clients & Candidates",
      description: "Full Tracker OTM access",
    },
    {
      name: "Journal Agent",
      description: "Auto-journal emails from Exchange or G-Suite",
    },
    {
      name: "REST API Access",
      description: "Full RESTful API for advanced integrations",
    },
  ],
  Enterprise: [
    {
      name: "Everything in Professional",
      description: "All Professional features included",
      highlight: true,
    },
    {
      name: "Full Back Office and Payroll",
      description:
        "Full Timesheet/Expense management, dynamic rates, gross pay, payroll",
    },
    {
      name: "Shifts/Workforce Management",
      description: "Shift Planner, Dashboard, real-time candidate messaging",
    },
    {
      name: "Compliance Automation",
      description:
        "Automated compliance management with customizable reminders",
    },
    {
      name: "Case Management",
      description: "Full Ticket Management for internal and external queries",
    },
    {
      name: "Mobile App (Shifts & Candidates)",
      description:
        "Geo-Location/Fencing, Check-In/Out, full Shift Management App",
    },
    {
      name: "Adoption & Behaviour (Prodoscore)",
      description: "Usage, adoption and behavioural analysis for ROI",
    },
    {
      name: "Dynamic Rates",
      description:
        "Advanced dynamic rate calculations for complex billing scenarios",
    },
  ],
};

// Onboarding details
const ONBOARDING_DETAILS = {
  Launch: {
    systemSetup: "Standard configuration with no customisation",
    dataMigrationTier: "No Migration",
    maxDataSources: 0,
    customFields: "None",
    dataIterations: 0,
    dataIncluded: "Company, Contact and Candidate Import Spreadsheets only",
    historicData: "None",
    mapping: "None",
    backOffice: "None",
    workflowConsulting: "None",
    training: "Academy (Self Service)",
    postGoLiveSupport: "30 minute clinic",
    ongoingCSM: "No",
    accountReview: "No",
    scopingDocuments: "None",
  },
  Core: {
    systemSetup: "Standard configuration with no customisation",
    dataMigrationTier: "Life & Shift core entities only",
    maxDataSources: 1,
    customFields: "None",
    dataIterations: 1,
    dataIncluded:
      "Users, Companies, Contacts, Jobs, Candidates, Placements, Standard Activities & Documents",
    historicData: "Last 5 Years",
    mapping: "None",
    backOffice: "None",
    workflowConsulting: "None",
    training: "Academy (Self Service)",
    postGoLiveSupport: "1 hour clinic",
    ongoingCSM: "No",
    accountReview: "No",
    scopingDocuments: "Already prescribed",
  },
  Professional: {
    systemSetup: "Custom setup with dedicated onboarding manager",
    dataMigrationTier: "Historic Data",
    maxDataSources: 2,
    customFields: "Up to 100",
    dataIterations: "Up to 4",
    dataIncluded: "Employment/Education History, Skills, Lists, References",
    historicData: "Last ? Years",
    mapping: "Statuses & Types",
    backOffice: "Extensions Only",
    workflowConsulting: "6 hours of workflow consulting (can buy more)",
    training: "Academy + Admin + Super User (to workflow)",
    postGoLiveSupport: "3x Q&A clinics + 90-day check-in",
    ongoingCSM: "Chat",
    accountReview: "Annually",
    scopingDocuments: "Semi-Scoped",
  },
  Enterprise: {
    systemSetup: "Custom setup with dedicated onboarding manager and CSM",
    dataMigrationTier: "Back Office",
    maxDataSources: 5,
    customFields: "Unlimited",
    dataIterations: "Unlimited",
    dataIncluded: "Compliance, LifeCycle",
    historicData: "All Historic Data",
    mapping: "Custom Document/Activity Types",
    backOffice: "Timesheets, Invoices, Shifts, Payments, Rate Cards, POs",
    workflowConsulting: "15 hours of workflow consulting (can buy more)",
    training: "Include end-user",
    postGoLiveSupport: "3x Q&A clinics + monthly reviews",
    ongoingCSM: "CSM",
    accountReview: "QBRs",
    scopingDocuments: "Fully Scoped",
  },
};

// Acceptable Usage Policy
const ACCEPTABLE_USAGE = {
  Launch: {
    campaign: "N/A",
    automation: "No Access",
    eva: "5 prompts/user/hour",
    texts: "Subscription Required",
    checks: "Subscription Required",
    onboards: "Subscription Required",
  },
  Core: {
    campaign: "N/A",
    automation: "No Access",
    eva: "5 prompts/user/hour",
    texts: "Subscription Required",
    checks: "Subscription Required",
    onboards: "Subscription Required",
  },
  Professional: {
    campaign: "1,250 sends/user/month",
    automation: "250 automations/user/month",
    eva: "25 prompts/user/hour",
    texts: "Subscription Required",
    checks: "Subscription Required",
    onboards: "Subscription Required",
  },
  Enterprise: {
    campaign: "2,500 sends/user/month",
    automation: "500 automations/user/month",
    eva: "50 prompts/user/hour",
    texts: "Subscription Required",
    checks: "Subscription Required",
    onboards: "Subscription Required",
  },
};

// Plan order for consistent iteration
const PLAN_ORDER = ["Launch", "Core", "Professional", "Enterprise"];

// Utility function to format currency
const formatCurrency = (amount, currency, showSymbol = true) => {
  const curr = CURRENCIES[currency];
  const formatted = new Intl.NumberFormat("en-GB", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
  return showSymbol ? `${curr.symbol}${formatted}` : formatted;
};

// Calculate volume discount threshold
const getVolumeDiscountMax = (users) => {
  if (users <= 10) return 0;
  if (users <= 25) return 10;
  if (users <= 40) return 20;
  return 30;
};

// Calculate term discount suggestion
const getTermDiscountSuggestion = (years) => {
  if (years >= 3) return 10;
  if (years === 2) return 5;
  return 0;
};

// Main App Component
export default function TrackerSalesTool() {
  const [activeTab, setActiveTab] = useState("calculator");
  const [currency, setCurrency] = useState("GBP");
  const [plan, setPlan] = useState("Professional");
  const [users, setUsers] = useState(10);
  const [billingFrequency, setBillingFrequency] = useState("annual");
  const [contractYears, setContractYears] = useState(1);
  const [termDiscount, setTermDiscount] = useState(0);
  const [volumeDiscount, setVolumeDiscount] = useState(0);
  const [includeJobsPlus, setIncludeJobsPlus] = useState(false);
  const [onboardingPlan, setOnboardingPlan] = useState("same");
  const [dataMigrationSupplement, setDataMigrationSupplement] = useState(0);
  const [selectedTextBundle, setSelectedTextBundle] = useState(null);
  const [selectedBgCheckBundle, setSelectedBgCheckBundle] = useState(null);
  const [showExportModal, setShowExportModal] = useState(false);
  const [referenceView, setReferenceView] = useState("features");
  const [referencePlan, setReferencePlan] = useState("Launch");
  const [copySuccess, setCopySuccess] = useState(false);
  const exportRef = useRef(null);

  const effectiveOnboardingPlan =
    onboardingPlan === "same" ? plan : onboardingPlan;

  const calculations = useMemo(() => {
    const basePrice = LICENSE_PRICING[plan][currency];
    const monthlyPremium = billingFrequency === "monthly" ? 1.05 : 1;
    const effectivePrice = basePrice * monthlyPremium;
    const discountMultiplier = (100 - volumeDiscount - termDiscount) / 100;
    const discountedPrice = effectivePrice * discountMultiplier;
    const monthlyLicenseCost = discountedPrice * users;
    const totalAnnualLicense = monthlyLicenseCost * 12;
    const jobsPlusSetup = includeJobsPlus
      ? JOBS_PLUS_PRICING.setup[currency]
      : 0;
    const jobsPlusAnnual = includeJobsPlus
      ? JOBS_PLUS_PRICING.ongoing[currency] * 12
      : 0;
    const textBundleCost = selectedTextBundle
      ? selectedTextBundle[currency] * 12
      : 0;
    const bgCheckBundleCost = selectedBgCheckBundle
      ? selectedBgCheckBundle[currency] * 12
      : 0;
    const totalAnnualSubscription =
      totalAnnualLicense + jobsPlusAnnual + textBundleCost + bgCheckBundleCost;
    const onboardingConfig = ONBOARDING[effectiveOnboardingPlan];
    const onboardingRate = onboardingConfig.rate;
    const onboardingMinimumUSD = onboardingConfig.minimum;
    const minimumInCurrency =
      Math.round(
        (onboardingMinimumUSD *
          (CURRENCIES[currency].rate / CURRENCIES.USD.rate)) /
          50
      ) * 50;
    const calculatedOnboarding = totalAnnualSubscription * onboardingRate;
    const minimumApplied = calculatedOnboarding < minimumInCurrency;
    const onboardingBase = minimumApplied
      ? minimumInCurrency
      : calculatedOnboarding;
    const onboardingCost = onboardingBase + dataMigrationSupplement;
    const totalOneTimeFees = jobsPlusSetup + onboardingCost;
    const totalContractValue =
      totalAnnualSubscription * contractYears + totalOneTimeFees;

    return {
      basePrice,
      effectivePrice,
      discountedPrice,
      monthlyLicenseCost,
      totalAnnualLicense,
      jobsPlusSetup,
      jobsPlusAnnual,
      textBundleCost,
      bgCheckBundleCost,
      totalAnnualSubscription,
      totalARRForOnboarding: totalAnnualSubscription,
      onboardingRate,
      onboardingCost,
      onboardingMinimumUSD,
      minimumInCurrency,
      calculatedOnboarding,
      minimumApplied,
      onboardingBase,
      totalOneTimeFees,
      totalContractValue,
      volumeDiscountMax: getVolumeDiscountMax(users),
      termDiscountSuggestion: getTermDiscountSuggestion(contractYears),
    };
  }, [
    plan,
    currency,
    users,
    billingFrequency,
    contractYears,
    volumeDiscount,
    termDiscount,
    includeJobsPlus,
    selectedTextBundle,
    selectedBgCheckBundle,
    effectiveOnboardingPlan,
    dataMigrationSupplement,
  ]);

  const generateExportHTML = useCallback(() => {
    const items = [];
    items.push({
      description: `${plan} Plan License (${users} users × ${formatCurrency(
        calculations.discountedPrice,
        currency
      )}/user/month${
        billingFrequency === "monthly" ? " - Monthly Billing" : ""
      })`,
      serviceType: "License",
      term: `${contractYears * 12} Month/s`,
      quantity: users.toFixed(2),
      salesPrice: `${CURRENCIES[currency].name.split(" ")[0]} ${formatCurrency(
        calculations.discountedPrice,
        currency,
        false
      )}`,
      discount:
        volumeDiscount + termDiscount > 0
          ? `${volumeDiscount + termDiscount}%`
          : "",
      oneTime: "",
      annual: `${CURRENCIES[currency].name.split(" ")[0]} ${formatCurrency(
        calculations.totalAnnualLicense,
        currency,
        false
      )}`,
    });
    if (includeJobsPlus) {
      items.push({
        description: "Jobs+ Setup",
        serviceType: "One-Time",
        term: "",
        quantity: "1.00",
        salesPrice: `${
          CURRENCIES[currency].name.split(" ")[0]
        } ${formatCurrency(
          JOBS_PLUS_PRICING.setup[currency],
          currency,
          false
        )}`,
        discount: "",
        oneTime: `${CURRENCIES[currency].name.split(" ")[0]} ${formatCurrency(
          calculations.jobsPlusSetup,
          currency,
          false
        )}`,
        annual: "",
      });
      items.push({
        description: "Jobs+ Monthly Hosting",
        serviceType: "Subscription",
        term: `${contractYears * 12} Month/s`,
        quantity: "1.00",
        salesPrice: `${
          CURRENCIES[currency].name.split(" ")[0]
        } ${formatCurrency(
          JOBS_PLUS_PRICING.ongoing[currency],
          currency,
          false
        )}`,
        discount: "",
        oneTime: "",
        annual: `${CURRENCIES[currency].name.split(" ")[0]} ${formatCurrency(
          calculations.jobsPlusAnnual,
          currency,
          false
        )}`,
      });
    }
    if (selectedTextBundle) {
      items.push({
        description: `Text Message Bundle (${selectedTextBundle.volume.toLocaleString()} texts/month)`,
        serviceType: "Subscription",
        term: `${contractYears * 12} Month/s`,
        quantity: "1.00",
        salesPrice: `${
          CURRENCIES[currency].name.split(" ")[0]
        } ${formatCurrency(selectedTextBundle[currency], currency, false)}`,
        discount: "",
        oneTime: "",
        annual: `${CURRENCIES[currency].name.split(" ")[0]} ${formatCurrency(
          calculations.textBundleCost,
          currency,
          false
        )}`,
      });
    }
    if (selectedBgCheckBundle) {
      items.push({
        description: `Background Checks Bundle (${selectedBgCheckBundle.volume} checks/month)`,
        serviceType: "Subscription",
        term: `${contractYears * 12} Month/s`,
        quantity: "1.00",
        salesPrice: `${
          CURRENCIES[currency].name.split(" ")[0]
        } ${formatCurrency(selectedBgCheckBundle[currency], currency, false)}`,
        discount: "",
        oneTime: "",
        annual: `${CURRENCIES[currency].name.split(" ")[0]} ${formatCurrency(
          calculations.bgCheckBundleCost,
          currency,
          false
        )}`,
      });
    }
    items.push({
      description: `Onboarding Engagement - ${effectiveOnboardingPlan} (${
        calculations.onboardingRate * 100
      }% of ARR${
        dataMigrationSupplement > 0 ? " + Data Migration Supplement" : ""
      })`,
      serviceType: "One-Time",
      term: "",
      quantity: "1.00",
      salesPrice: `${CURRENCIES[currency].name.split(" ")[0]} ${formatCurrency(
        calculations.onboardingCost,
        currency,
        false
      )}`,
      discount: "",
      oneTime: `${CURRENCIES[currency].name.split(" ")[0]} ${formatCurrency(
        calculations.onboardingCost,
        currency,
        false
      )}`,
      annual: "",
    });

    const tableStyle =
      "border-collapse: collapse; font-family: Calibri,Arial,sans-serif; font-size: 11pt;";
    const headerStyle =
      "font-weight: bold; border: 1px solid #d4cfc0; padding: 8px; font-family: Calibri,Arial,sans-serif; font-size: 11pt; background-color: #edeadf;";
    const cellStyle =
      "border: 1px solid #d4cfc0; padding: 8px; font-family: Calibri,Arial,sans-serif; font-size: 11pt;";
    const totalRowStyle = "background-color: #edeadf; font-weight: bold;";

    let html = `<table style="${tableStyle}" border="1" width="100%" cellspacing="0" cellpadding="8"><thead><tr>
<th style="${headerStyle}" align="left">Item Description</th><th style="${headerStyle}" align="left">Service Type</th>
<th style="${headerStyle}" align="left">Term (months)</th><th style="${headerStyle}" align="right">Quantity</th>
<th style="${headerStyle}" align="right">Sales Price</th><th style="${headerStyle}" align="right">Discount %</th>
<th style="${headerStyle}" align="right">Total One-Time Fees</th><th style="${headerStyle}" align="right">Total Annual Subscription</th>
</tr></thead><tbody>`;
    items.forEach((item) => {
      html += `<tr><td style="${cellStyle}">${
        item.description
      }</td><td style="${cellStyle}">${item.serviceType}</td>
<td style="${cellStyle}">${
        item.term
      }</td><td style="${cellStyle}" align="right">${item.quantity}</td>
<td style="${cellStyle}" align="right">${
        item.salesPrice
      }</td><td style="${cellStyle}" align="right">${item.discount}</td>
<td style="${cellStyle}" align="right">${
        item.oneTime || "&nbsp;"
      }</td><td style="${cellStyle}" align="right">${
        item.annual || "&nbsp;"
      }</td></tr>`;
    });
    html += `<tr style="${totalRowStyle}"><td style="${cellStyle} ${totalRowStyle}">TOTALS</td>
<td style="${cellStyle} ${totalRowStyle}">&nbsp;</td><td style="${cellStyle} ${totalRowStyle}">&nbsp;</td>
<td style="${cellStyle} ${totalRowStyle}" align="right">&nbsp;</td><td style="${cellStyle} ${totalRowStyle}" align="right">&nbsp;</td>
<td style="${cellStyle} ${totalRowStyle}" align="right">&nbsp;</td>
<td style="${cellStyle} ${totalRowStyle}" align="right">${
      CURRENCIES[currency].name.split(" ")[0]
    } ${formatCurrency(calculations.totalOneTimeFees, currency, false)}</td>
<td style="${cellStyle} ${totalRowStyle}" align="right">${
      CURRENCIES[currency].name.split(" ")[0]
    } ${formatCurrency(
      calculations.totalAnnualSubscription,
      currency,
      false
    )}</td>
</tr></tbody></table>`;
    return html;
  }, [
    currency,
    plan,
    users,
    billingFrequency,
    contractYears,
    calculations,
    includeJobsPlus,
    selectedTextBundle,
    selectedBgCheckBundle,
    effectiveOnboardingPlan,
    dataMigrationSupplement,
    volumeDiscount,
    termDiscount,
  ]);

  const copyToClipboard = async () => {
    const html = generateExportHTML();
    if (navigator.clipboard && typeof ClipboardItem !== "undefined") {
      try {
        const htmlBlob = new Blob([html], { type: "text/html" });
        const textBlob = new Blob([html], { type: "text/plain" });
        await navigator.clipboard.write([
          new ClipboardItem({ "text/html": htmlBlob, "text/plain": textBlob }),
        ]);
        setCopySuccess(true);
        setTimeout(() => setCopySuccess(false), 3000);
        return;
      } catch (err) {
        console.log("ClipboardItem failed, trying fallback...", err);
      }
    }
    try {
      const container = document.createElement("div");
      container.innerHTML = html;
      container.style.position = "fixed";
      container.style.left = "-9999px";
      container.style.top = "0";
      document.body.appendChild(container);
      const range = document.createRange();
      range.selectNodeContents(container);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      document.execCommand("copy");
      selection.removeAllRanges();
      document.body.removeChild(container);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 3000);
    } catch (err) {
      console.error("Copy failed:", err);
      alert("Copy failed. Please try selecting the table manually.");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: `linear-gradient(135deg, ${COLORS.background} 0%, #E2E8F0 100%)`,
        fontFamily: "'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      <header
        style={{
          background: `linear-gradient(135deg, ${COLORS.secondary} 0%, #1A202C 100%)`,
          padding: "20px 40px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <img
            src="https://my.tracker-rms.com/Styles/images/logos/PNG655x200.png"
            alt="Tracker"
            style={{ height: "45px", width: "auto" }}
          />
          <div style={{ color: "white" }}>
            <h1 style={{ margin: 0, fontSize: "20px", fontWeight: "600" }}>
              Sales Pricing Tool
            </h1>
            <p style={{ margin: 0, fontSize: "13px", opacity: 0.7 }}>
              Rate Card Calculator & Reference
            </p>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <span style={{ color: "white", opacity: 0.7, fontSize: "14px" }}>
            Currency:
          </span>
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            style={{
              padding: "10px 16px",
              borderRadius: "8px",
              border: "none",
              background: "rgba(255,255,255,0.15)",
              color: "white",
              fontSize: "14px",
              fontWeight: "600",
              cursor: "pointer",
            }}
          >
            {Object.keys(CURRENCIES).map((c) => (
              <option key={c} value={c} style={{ color: "#333" }}>
                {CURRENCIES[c].name}
              </option>
            ))}
          </select>
        </div>
      </header>

      <nav
        style={{
          background: "white",
          padding: "0 40px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
          borderBottom: `3px solid ${COLORS.border}`,
        }}
      >
        {[
          { id: "calculator", label: "💰 Pricing Calculator" },
          { id: "reference", label: "📚 Reference" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              padding: "18px 28px",
              background: "none",
              border: "none",
              fontSize: "15px",
              color: activeTab === tab.id ? COLORS.primary : COLORS.textLight,
              fontWeight: "600",
              cursor: "pointer",
              transition: "all 0.2s",
              borderBottom:
                activeTab === tab.id
                  ? `3px solid ${COLORS.primaryDark}`
                  : "3px solid transparent",
              marginBottom: "-3px",
            }}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      <main
        style={{ padding: "30px 40px", maxWidth: "1600px", margin: "0 auto" }}
      >
        {activeTab === "calculator" && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 400px",
              gap: "30px",
            }}
          >
            <div
              style={{ display: "flex", flexDirection: "column", gap: "24px" }}
            >
              <section
                style={{
                  background: "white",
                  borderRadius: "16px",
                  padding: "24px",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                }}
              >
                <h2
                  style={{
                    margin: "0 0 20px 0",
                    fontSize: "18px",
                    color: COLORS.text,
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                  }}
                >
                  <span
                    style={{
                      background: COLORS.primary,
                      color: "white",
                      borderRadius: "50%",
                      width: "28px",
                      height: "28px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "14px",
                    }}
                  >
                    1
                  </span>
                  Select Plan
                </h2>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(4, 1fr)",
                    gap: "16px",
                  }}
                >
                  {PLAN_ORDER.map((p) => (
                    <button
                      key={p}
                      onClick={() => setPlan(p)}
                      style={{
                        padding: "20px 12px",
                        borderRadius: "12px",
                        border:
                          plan === p
                            ? `3px solid ${COLORS.primary}`
                            : `2px solid ${COLORS.border}`,
                        background:
                          plan === p
                            ? `linear-gradient(135deg, ${COLORS.primary}15 0%, ${COLORS.primary}05 100%)`
                            : "white",
                        cursor: "pointer",
                        transition: "all 0.2s",
                        textAlign: "center",
                      }}
                    >
                      <div
                        style={{
                          fontSize: "16px",
                          fontWeight: "700",
                          color: plan === p ? COLORS.primary : COLORS.text,
                          marginBottom: "8px",
                        }}
                      >
                        {p}
                      </div>
                      <div
                        style={{
                          fontSize: "22px",
                          fontWeight: "700",
                          color: COLORS.text,
                        }}
                      >
                        {formatCurrency(LICENSE_PRICING[p][currency], currency)}
                      </div>
                      <div
                        style={{ fontSize: "11px", color: COLORS.textLight }}
                      >
                        per user/month
                      </div>
                    </button>
                  ))}
                </div>
              </section>

              <section
                style={{
                  background: "white",
                  borderRadius: "16px",
                  padding: "24px",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                }}
              >
                <h2
                  style={{
                    margin: "0 0 20px 0",
                    fontSize: "18px",
                    color: COLORS.text,
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                  }}
                >
                  <span
                    style={{
                      background: COLORS.primary,
                      color: "white",
                      borderRadius: "50%",
                      width: "28px",
                      height: "28px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "14px",
                    }}
                  >
                    2
                  </span>
                  Billing Frequency
                </h2>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "16px",
                  }}
                >
                  <button
                    onClick={() => setBillingFrequency("annual")}
                    style={{
                      padding: "20px",
                      borderRadius: "12px",
                      border:
                        billingFrequency === "annual"
                          ? `3px solid ${COLORS.primary}`
                          : `2px solid ${COLORS.border}`,
                      background:
                        billingFrequency === "annual"
                          ? `linear-gradient(135deg, ${COLORS.primary}15 0%, ${COLORS.primary}05 100%)`
                          : "white",
                      cursor: "pointer",
                      transition: "all 0.2s",
                      textAlign: "center",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "18px",
                        fontWeight: "700",
                        color:
                          billingFrequency === "annual"
                            ? COLORS.primary
                            : COLORS.text,
                        marginBottom: "4px",
                      }}
                    >
                      Annual
                    </div>
                    <div
                      style={{
                        fontSize: "13px",
                        color: COLORS.success,
                        fontWeight: "600",
                      }}
                    >
                      Standard Rate
                    </div>
                  </button>
                  <button
                    onClick={() => setBillingFrequency("monthly")}
                    style={{
                      padding: "20px",
                      borderRadius: "12px",
                      border:
                        billingFrequency === "monthly"
                          ? `3px solid ${COLORS.accent}`
                          : `2px solid ${COLORS.border}`,
                      background:
                        billingFrequency === "monthly"
                          ? `linear-gradient(135deg, ${COLORS.accent}15 0%, ${COLORS.accent}05 100%)`
                          : "white",
                      cursor: "pointer",
                      transition: "all 0.2s",
                      textAlign: "center",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "18px",
                        fontWeight: "700",
                        color:
                          billingFrequency === "monthly"
                            ? COLORS.accent
                            : COLORS.text,
                        marginBottom: "4px",
                      }}
                    >
                      Monthly
                    </div>
                    <div
                      style={{
                        fontSize: "13px",
                        color: COLORS.accent,
                        fontWeight: "600",
                      }}
                    >
                      +5% Premium
                    </div>
                  </button>
                </div>
                {billingFrequency === "monthly" && (
                  <div
                    style={{
                      marginTop: "12px",
                      padding: "12px 16px",
                      background: `${COLORS.accent}15`,
                      borderRadius: "8px",
                      fontSize: "13px",
                      color: COLORS.text,
                    }}
                  >
                    ⚠️ Monthly billing adds a <strong>5% premium</strong> to
                    license fees (
                    {formatCurrency(LICENSE_PRICING[plan][currency], currency)}{" "}
                    →{" "}
                    {formatCurrency(
                      LICENSE_PRICING[plan][currency] * 1.05,
                      currency
                    )}
                    /user/month)
                  </div>
                )}
              </section>

              <section
                style={{
                  background: "white",
                  borderRadius: "16px",
                  padding: "24px",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                }}
              >
                <h2
                  style={{
                    margin: "0 0 20px 0",
                    fontSize: "18px",
                    color: COLORS.text,
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                  }}
                >
                  <span
                    style={{
                      background: COLORS.primary,
                      color: "white",
                      borderRadius: "50%",
                      width: "28px",
                      height: "28px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "14px",
                    }}
                  >
                    3
                  </span>
                  Number of Users
                </h2>
                <div
                  style={{ display: "flex", alignItems: "center", gap: "20px" }}
                >
                  <input
                    type="range"
                    min="1"
                    max="100"
                    value={users}
                    onChange={(e) => setUsers(parseInt(e.target.value))}
                    style={{ flex: 1, height: "8px", cursor: "pointer" }}
                  />
                  <input
                    type="number"
                    min="1"
                    max="500"
                    value={users}
                    onChange={(e) =>
                      setUsers(Math.max(1, parseInt(e.target.value) || 1))
                    }
                    style={{
                      width: "80px",
                      padding: "12px",
                      borderRadius: "8px",
                      border: `2px solid ${COLORS.border}`,
                      fontSize: "18px",
                      fontWeight: "700",
                      textAlign: "center",
                    }}
                  />
                </div>
                <div
                  style={{
                    marginTop: "12px",
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: "13px",
                    color: COLORS.textLight,
                  }}
                >
                  <span>1 user</span>
                  <span>
                    Max volume discount available:{" "}
                    <strong style={{ color: COLORS.success }}>
                      {calculations.volumeDiscountMax}%
                    </strong>
                  </span>
                  <span>100 users</span>
                </div>
              </section>

              <section
                style={{
                  background: "white",
                  borderRadius: "16px",
                  padding: "24px",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                }}
              >
                <h2
                  style={{
                    margin: "0 0 20px 0",
                    fontSize: "18px",
                    color: COLORS.text,
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                  }}
                >
                  <span
                    style={{
                      background: COLORS.primary,
                      color: "white",
                      borderRadius: "50%",
                      width: "28px",
                      height: "28px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "14px",
                    }}
                  >
                    4
                  </span>
                  Contract Term
                </h2>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(4, 1fr)",
                    gap: "12px",
                  }}
                >
                  {[1, 2, 3, 5].map((years) => (
                    <button
                      key={years}
                      onClick={() => setContractYears(years)}
                      style={{
                        padding: "16px",
                        borderRadius: "10px",
                        border:
                          contractYears === years
                            ? `3px solid ${COLORS.primary}`
                            : `2px solid ${COLORS.border}`,
                        background:
                          contractYears === years
                            ? `${COLORS.primary}15`
                            : "white",
                        cursor: "pointer",
                        transition: "all 0.2s",
                      }}
                    >
                      <div
                        style={{
                          fontSize: "20px",
                          fontWeight: "700",
                          color:
                            contractYears === years
                              ? COLORS.primary
                              : COLORS.text,
                        }}
                      >
                        {years}
                      </div>
                      <div
                        style={{ fontSize: "12px", color: COLORS.textLight }}
                      >
                        {years === 1 ? "Year" : "Years"}
                      </div>
                      {years >= 2 && (
                        <div
                          style={{
                            fontSize: "11px",
                            color: COLORS.success,
                            marginTop: "4px",
                          }}
                        >
                          Suggest {getTermDiscountSuggestion(years)}% off
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </section>

              <section
                style={{
                  background: "white",
                  borderRadius: "16px",
                  padding: "24px",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                }}
              >
                <h2
                  style={{
                    margin: "0 0 20px 0",
                    fontSize: "18px",
                    color: COLORS.text,
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                  }}
                >
                  <span
                    style={{
                      background: COLORS.primary,
                      color: "white",
                      borderRadius: "50%",
                      width: "28px",
                      height: "28px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "14px",
                    }}
                  >
                    5
                  </span>
                  Discounts
                </h2>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "20px",
                  }}
                >
                  <div>
                    <label
                      style={{
                        display: "block",
                        marginBottom: "8px",
                        fontSize: "13px",
                        fontWeight: "600",
                        color: COLORS.textLight,
                      }}
                    >
                      Volume Discount (max {calculations.volumeDiscountMax}%)
                    </label>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                      }}
                    >
                      <input
                        type="range"
                        min="0"
                        max={calculations.volumeDiscountMax}
                        value={volumeDiscount}
                        onChange={(e) =>
                          setVolumeDiscount(parseInt(e.target.value))
                        }
                        style={{ flex: 1 }}
                      />
                      <span
                        style={{
                          background: COLORS.success,
                          color: "white",
                          padding: "6px 12px",
                          borderRadius: "6px",
                          fontWeight: "700",
                          minWidth: "50px",
                          textAlign: "center",
                        }}
                      >
                        {volumeDiscount}%
                      </span>
                    </div>
                  </div>
                  <div>
                    <label
                      style={{
                        display: "block",
                        marginBottom: "8px",
                        fontSize: "13px",
                        fontWeight: "600",
                        color: COLORS.textLight,
                      }}
                    >
                      Term Discount (suggested:{" "}
                      {calculations.termDiscountSuggestion}%)
                    </label>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                      }}
                    >
                      <input
                        type="range"
                        min="0"
                        max="15"
                        value={termDiscount}
                        onChange={(e) =>
                          setTermDiscount(parseInt(e.target.value))
                        }
                        style={{ flex: 1 }}
                      />
                      <span
                        style={{
                          background: COLORS.primary,
                          color: "white",
                          padding: "6px 12px",
                          borderRadius: "6px",
                          fontWeight: "700",
                          minWidth: "50px",
                          textAlign: "center",
                        }}
                      >
                        {termDiscount}%
                      </span>
                    </div>
                  </div>
                </div>
                {volumeDiscount + termDiscount > 0 && (
                  <div
                    style={{
                      marginTop: "16px",
                      padding: "12px 16px",
                      background: `${COLORS.success}15`,
                      borderRadius: "8px",
                      fontSize: "13px",
                      color: COLORS.text,
                    }}
                  >
                    ✨ Total discount:{" "}
                    <strong>{volumeDiscount + termDiscount}%</strong> —
                    Effective rate:{" "}
                    <strong>
                      {formatCurrency(calculations.discountedPrice, currency)}
                    </strong>
                    /user/month (down from{" "}
                    {formatCurrency(calculations.effectivePrice, currency)})
                  </div>
                )}
              </section>

              <section
                style={{
                  background: "white",
                  borderRadius: "16px",
                  padding: "24px",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                }}
              >
                <h2
                  style={{
                    margin: "0 0 20px 0",
                    fontSize: "18px",
                    color: COLORS.text,
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                  }}
                >
                  <span
                    style={{
                      background: COLORS.primary,
                      color: "white",
                      borderRadius: "50%",
                      width: "28px",
                      height: "28px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "14px",
                    }}
                  >
                    6
                  </span>
                  Add-ons & Bundles
                </h2>
                <div style={{ marginBottom: "20px" }}>
                  <label
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      padding: "16px",
                      borderRadius: "10px",
                      border: `2px solid ${
                        includeJobsPlus ? COLORS.primary : COLORS.border
                      }`,
                      background: includeJobsPlus
                        ? `${COLORS.primary}10`
                        : "white",
                      cursor: "pointer",
                      transition: "all 0.2s",
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={includeJobsPlus}
                      onChange={(e) => setIncludeJobsPlus(e.target.checked)}
                      style={{
                        width: "20px",
                        height: "20px",
                        cursor: "pointer",
                      }}
                    />
                    <div>
                      <div style={{ fontWeight: "600", color: COLORS.text }}>
                        Jobs+ (Career Site)
                      </div>
                      <div
                        style={{ fontSize: "12px", color: COLORS.textLight }}
                      >
                        Setup:{" "}
                        {formatCurrency(
                          JOBS_PLUS_PRICING.setup[currency],
                          currency
                        )}{" "}
                        | Monthly:{" "}
                        {formatCurrency(
                          JOBS_PLUS_PRICING.ongoing[currency],
                          currency
                        )}
                      </div>
                    </div>
                  </label>
                </div>
                <div style={{ marginBottom: "20px" }}>
                  <label
                    style={{
                      display: "block",
                      marginBottom: "8px",
                      fontSize: "13px",
                      fontWeight: "600",
                      color: COLORS.textLight,
                    }}
                  >
                    Text Message Bundle (texts/month)
                  </label>
                  <select
                    value={selectedTextBundle ? selectedTextBundle.volume : ""}
                    onChange={(e) => {
                      const vol = parseInt(e.target.value);
                      setSelectedTextBundle(
                        vol ? TEXT_BUNDLES.find((b) => b.volume === vol) : null
                      );
                    }}
                    style={{
                      width: "100%",
                      padding: "12px 16px",
                      borderRadius: "8px",
                      border: `2px solid ${COLORS.border}`,
                      fontSize: "14px",
                      cursor: "pointer",
                    }}
                  >
                    <option value="">No Text Bundle</option>
                    {TEXT_BUNDLES.map((b) => (
                      <option key={b.volume} value={b.volume}>
                        {b.volume.toLocaleString()} texts/month -{" "}
                        {formatCurrency(b[currency], currency)}/month
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    style={{
                      display: "block",
                      marginBottom: "8px",
                      fontSize: "13px",
                      fontWeight: "600",
                      color: COLORS.textLight,
                    }}
                  >
                    Background Checks Bundle (checks/month)
                  </label>
                  <select
                    value={
                      selectedBgCheckBundle ? selectedBgCheckBundle.volume : ""
                    }
                    onChange={(e) => {
                      const vol = parseInt(e.target.value);
                      setSelectedBgCheckBundle(
                        vol
                          ? BACKGROUND_CHECK_BUNDLES.find(
                              (b) => b.volume === vol
                            )
                          : null
                      );
                    }}
                    style={{
                      width: "100%",
                      padding: "12px 16px",
                      borderRadius: "8px",
                      border: `2px solid ${COLORS.border}`,
                      fontSize: "14px",
                      cursor: "pointer",
                    }}
                  >
                    <option value="">No Background Checks Bundle</option>
                    {BACKGROUND_CHECK_BUNDLES.map((b) => (
                      <option key={b.volume} value={b.volume}>
                        {b.volume} checks/month -{" "}
                        {formatCurrency(b[currency], currency)}/month
                      </option>
                    ))}
                  </select>
                </div>
              </section>

              <section
                style={{
                  background: "white",
                  borderRadius: "16px",
                  padding: "24px",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                }}
              >
                <h2
                  style={{
                    margin: "0 0 20px 0",
                    fontSize: "18px",
                    color: COLORS.text,
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                  }}
                >
                  <span
                    style={{
                      background: COLORS.primary,
                      color: "white",
                      borderRadius: "50%",
                      width: "28px",
                      height: "28px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "14px",
                    }}
                  >
                    7
                  </span>
                  Onboarding Package
                </h2>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(5, 1fr)",
                    gap: "10px",
                    marginBottom: "20px",
                  }}
                >
                  {[
                    {
                      value: "same",
                      label: "Same as Plan",
                      sublabel: `(${plan})`,
                    },
                    { value: "Launch", label: "Launch", sublabel: "(5%)" },
                    { value: "Core", label: "Core", sublabel: "(10%)" },
                    {
                      value: "Professional",
                      label: "Professional",
                      sublabel: "(20%)",
                    },
                    {
                      value: "Enterprise",
                      label: "Enterprise",
                      sublabel: "(30%)",
                    },
                  ].map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => setOnboardingPlan(opt.value)}
                      disabled={
                        opt.value !== "same" &&
                        ONBOARDING[opt.value]?.threshold >
                          calculations.totalARRForOnboarding &&
                        opt.value !== plan
                      }
                      style={{
                        padding: "12px 8px",
                        borderRadius: "10px",
                        border:
                          onboardingPlan === opt.value
                            ? `3px solid ${COLORS.primary}`
                            : `2px solid ${COLORS.border}`,
                        background:
                          onboardingPlan === opt.value
                            ? `${COLORS.primary}15`
                            : "white",
                        cursor: "pointer",
                        transition: "all 0.2s",
                        opacity:
                          opt.value !== "same" &&
                          ONBOARDING[opt.value]?.threshold >
                            calculations.totalARRForOnboarding &&
                          opt.value !== plan
                            ? 0.5
                            : 1,
                      }}
                    >
                      <div
                        style={{
                          fontSize: "11px",
                          fontWeight: "600",
                          color:
                            onboardingPlan === opt.value
                              ? COLORS.primary
                              : COLORS.text,
                        }}
                      >
                        {opt.label}
                      </div>
                      <div
                        style={{ fontSize: "10px", color: COLORS.textLight }}
                      >
                        {opt.sublabel}
                      </div>
                    </button>
                  ))}
                </div>
                <div>
                  <label
                    style={{
                      display: "block",
                      marginBottom: "8px",
                      fontSize: "13px",
                      fontWeight: "600",
                      color: COLORS.textLight,
                    }}
                  >
                    Data Migration Supplement (additional one-time fee)
                  </label>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                    }}
                  >
                    <span style={{ color: COLORS.text, fontWeight: "600" }}>
                      {CURRENCIES[currency].symbol}
                    </span>
                    <input
                      type="number"
                      min="0"
                      step="500"
                      value={dataMigrationSupplement}
                      onChange={(e) =>
                        setDataMigrationSupplement(
                          Math.max(0, parseFloat(e.target.value) || 0)
                        )
                      }
                      style={{
                        flex: 1,
                        padding: "12px 16px",
                        borderRadius: "8px",
                        border: `2px solid ${COLORS.border}`,
                        fontSize: "14px",
                      }}
                    />
                  </div>
                </div>
              </section>
            </div>

            <div
              style={{ position: "sticky", top: "30px", alignSelf: "start" }}
            >
              <div
                style={{
                  background: `linear-gradient(135deg, ${COLORS.secondary} 0%, #1A202C 100%)`,
                  borderRadius: "20px",
                  padding: "28px",
                  color: "white",
                  boxShadow: "0 10px 40px rgba(0,0,0,0.2)",
                }}
              >
                <h3
                  style={{
                    margin: "0 0 24px 0",
                    fontSize: "20px",
                    fontWeight: "700",
                  }}
                >
                  Order Summary
                </h3>
                <div style={{ marginBottom: "20px" }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: "12px",
                      opacity: 0.8,
                    }}
                  >
                    <span>
                      {plan} Plan × {users} users
                      {billingFrequency === "monthly" ? " (Monthly)" : ""}
                    </span>
                    <span>
                      {formatCurrency(
                        calculations.totalAnnualLicense,
                        currency
                      )}
                      /yr
                    </span>
                  </div>
                  {billingFrequency === "monthly" && (
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        marginBottom: "12px",
                        color: COLORS.accent,
                        fontSize: "12px",
                      }}
                    >
                      <span>Monthly billing premium (+5%)</span>
                      <span>Included above</span>
                    </div>
                  )}
                  {volumeDiscount + termDiscount > 0 && (
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        marginBottom: "12px",
                        color: COLORS.success,
                        fontSize: "12px",
                      }}
                    >
                      <span>
                        Discounts applied ({volumeDiscount + termDiscount}%)
                      </span>
                      <span>Included above</span>
                    </div>
                  )}
                  {includeJobsPlus && (
                    <>
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          marginBottom: "12px",
                          opacity: 0.8,
                        }}
                      >
                        <span>Jobs+ Monthly</span>
                        <span>
                          {formatCurrency(
                            calculations.jobsPlusAnnual,
                            currency
                          )}
                          /yr
                        </span>
                      </div>
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          marginBottom: "12px",
                          opacity: 0.8,
                        }}
                      >
                        <span>Jobs+ Setup</span>
                        <span>
                          {formatCurrency(calculations.jobsPlusSetup, currency)}{" "}
                          (one-time)
                        </span>
                      </div>
                    </>
                  )}
                  {selectedTextBundle && (
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        marginBottom: "12px",
                        opacity: 0.8,
                      }}
                    >
                      <span>
                        Text Bundle (
                        {selectedTextBundle.volume.toLocaleString()}/mo)
                      </span>
                      <span>
                        {formatCurrency(calculations.textBundleCost, currency)}
                        /yr
                      </span>
                    </div>
                  )}
                  {selectedBgCheckBundle && (
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        marginBottom: "12px",
                        opacity: 0.8,
                      }}
                    >
                      <span>BG Checks ({selectedBgCheckBundle.volume}/mo)</span>
                      <span>
                        {formatCurrency(
                          calculations.bgCheckBundleCost,
                          currency
                        )}
                        /yr
                      </span>
                    </div>
                  )}
                  <div style={{ marginBottom: "12px" }}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        opacity: 0.8,
                      }}
                    >
                      <span>
                        Onboarding ({effectiveOnboardingPlan} -{" "}
                        {calculations.onboardingRate * 100}%)
                      </span>
                      <span>
                        {formatCurrency(calculations.onboardingCost, currency)}{" "}
                        (one-time)
                      </span>
                    </div>
                    {calculations.minimumApplied && (
                      <div
                        style={{
                          marginTop: "6px",
                          padding: "8px 12px",
                          background: "rgba(246, 173, 85, 0.2)",
                          borderRadius: "6px",
                          fontSize: "11px",
                        }}
                      >
                        <div
                          style={{
                            color: COLORS.accent,
                            fontWeight: "600",
                            marginBottom: "2px",
                          }}
                        >
                          ⚠️ Minimum Fee Applied
                        </div>
                        <div style={{ opacity: 0.9 }}>
                          Calculated ({calculations.onboardingRate * 100}% of
                          ARR):{" "}
                          {formatCurrency(
                            calculations.calculatedOnboarding,
                            currency
                          )}
                        </div>
                        <div style={{ opacity: 0.9 }}>
                          Minimum for {effectiveOnboardingPlan}:{" "}
                          {formatCurrency(
                            calculations.minimumInCurrency,
                            currency
                          )}{" "}
                          (${calculations.onboardingMinimumUSD.toLocaleString()}{" "}
                          USD)
                        </div>
                      </div>
                    )}
                    {dataMigrationSupplement > 0 && (
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          marginTop: "6px",
                          fontSize: "12px",
                          opacity: 0.7,
                          paddingLeft: "12px",
                        }}
                      >
                        <span>↳ incl. Data Migration Supplement</span>
                        <span>
                          +{formatCurrency(dataMigrationSupplement, currency)}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
                <div
                  style={{
                    borderTop: "1px solid rgba(255,255,255,0.2)",
                    paddingTop: "20px",
                    marginBottom: "20px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: "12px",
                    }}
                  >
                    <span style={{ fontWeight: "600" }}>
                      Annual Subscription
                    </span>
                    <span style={{ fontWeight: "700", fontSize: "18px" }}>
                      {formatCurrency(
                        calculations.totalAnnualSubscription,
                        currency
                      )}
                    </span>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: "12px",
                    }}
                  >
                    <span style={{ fontWeight: "600" }}>One-Time Fees</span>
                    <span style={{ fontWeight: "700", fontSize: "18px" }}>
                      {formatCurrency(calculations.totalOneTimeFees, currency)}
                    </span>
                  </div>
                </div>
                <div
                  style={{
                    background: "rgba(255,255,255,0.1)",
                    borderRadius: "12px",
                    padding: "16px",
                    marginBottom: "20px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <div>
                      <div style={{ fontSize: "12px", opacity: 0.7 }}>
                        Total Contract Value ({contractYears}{" "}
                        {contractYears === 1 ? "year" : "years"})
                      </div>
                      <div style={{ fontSize: "28px", fontWeight: "700" }}>
                        {formatCurrency(
                          calculations.totalContractValue,
                          currency
                        )}
                      </div>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setShowExportModal(true)}
                  style={{
                    width: "100%",
                    padding: "16px",
                    borderRadius: "12px",
                    border: "none",
                    background: `linear-gradient(135deg, ${COLORS.primary} 0%, ${COLORS.primaryDark} 100%)`,
                    color: "white",
                    fontSize: "16px",
                    fontWeight: "700",
                    cursor: "pointer",
                    transition: "all 0.2s",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                  }}
                >
                  📋 Export to CRM
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === "reference" && (
          <div>
            <div
              style={{
                display: "flex",
                gap: "12px",
                marginBottom: "24px",
                flexWrap: "wrap",
              }}
            >
              {[
                { id: "features", label: "Package Features" },
                { id: "onboarding", label: "Onboarding Details" },
                { id: "aup", label: "Acceptable Usage" },
                { id: "bundles", label: "Bundle Pricing" },
              ].map((view) => (
                <button
                  key={view.id}
                  onClick={() => setReferenceView(view.id)}
                  style={{
                    padding: "12px 24px",
                    borderRadius: "10px",
                    border:
                      referenceView === view.id
                        ? "none"
                        : `2px solid ${COLORS.border}`,
                    background:
                      referenceView === view.id ? COLORS.primary : "white",
                    color: referenceView === view.id ? "white" : COLORS.text,
                    fontSize: "14px",
                    fontWeight: "600",
                    cursor: "pointer",
                    transition: "all 0.2s",
                  }}
                >
                  {view.label}
                </button>
              ))}
            </div>

            {referenceView === "features" && (
              <div
                style={{
                  background: "white",
                  borderRadius: "16px",
                  padding: "24px",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                }}
              >
                <div
                  style={{ display: "flex", gap: "12px", marginBottom: "24px" }}
                >
                  {PLAN_ORDER.map((p) => (
                    <button
                      key={p}
                      onClick={() => setReferencePlan(p)}
                      style={{
                        padding: "12px 24px",
                        borderRadius: "10px",
                        border:
                          referencePlan === p
                            ? `3px solid ${COLORS.primary}`
                            : `2px solid ${COLORS.border}`,
                        background:
                          referencePlan === p ? `${COLORS.primary}15` : "white",
                        color:
                          referencePlan === p ? COLORS.primary : COLORS.text,
                        fontSize: "14px",
                        fontWeight: "600",
                        cursor: "pointer",
                        transition: "all 0.2s",
                      }}
                    >
                      {p}
                    </button>
                  ))}
                </div>
                <h3 style={{ margin: "0 0 16px 0", color: COLORS.primary }}>
                  {referencePlan} Features
                </h3>
                <div style={{ display: "grid", gap: "12px" }}>
                  {PACKAGE_FEATURES[referencePlan].map((feature, idx) => (
                    <div
                      key={idx}
                      style={{
                        padding: "16px",
                        borderRadius: "10px",
                        background: feature.highlight
                          ? `${COLORS.primary}10`
                          : COLORS.background,
                        border: feature.highlight
                          ? `2px solid ${COLORS.primary}30`
                          : "none",
                      }}
                    >
                      <div
                        style={{
                          fontWeight: "600",
                          color: COLORS.text,
                          marginBottom: "4px",
                        }}
                      >
                        {feature.highlight ? "⭐ " : "✓ "}
                        {feature.name}
                      </div>
                      {feature.description && (
                        <div
                          style={{ fontSize: "13px", color: COLORS.textLight }}
                        >
                          {feature.description}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {referenceView === "onboarding" && (
              <div
                style={{
                  background: "white",
                  borderRadius: "16px",
                  padding: "24px",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                }}
              >
                <h2
                  style={{
                    margin: "0 0 20px 0",
                    fontSize: "20px",
                    color: COLORS.primary,
                  }}
                >
                  🎓 Onboarding Engagement Matrix
                </h2>
                <div style={{ overflowX: "auto" }}>
                  <table
                    style={{
                      width: "100%",
                      borderCollapse: "collapse",
                      fontSize: "13px",
                    }}
                  >
                    <thead>
                      <tr style={{ background: COLORS.tableHeader }}>
                        <th
                          style={{
                            padding: "12px 16px",
                            textAlign: "left",
                            fontWeight: "600",
                            borderBottom: `2px solid ${COLORS.tableBorder}`,
                          }}
                        >
                          Aspect
                        </th>
                        {PLAN_ORDER.map((p) => (
                          <th
                            key={p}
                            style={{
                              padding: "12px 16px",
                              textAlign: "left",
                              fontWeight: "600",
                              borderBottom: `2px solid ${COLORS.tableBorder}`,
                            }}
                          >
                            {p}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        {
                          key: "rate",
                          label: "% of ARR",
                          render: (p) => `${ONBOARDING[p].rate * 100}%`,
                        },
                        {
                          key: "minimum",
                          label: "Minimum Fee",
                          render: (p) => {
                            const minUSD = ONBOARDING[p].minimum;
                            return (
                              <div
                                style={{ fontSize: "12px", lineHeight: "1.6" }}
                              >
                                <div
                                  style={{
                                    fontWeight: "600",
                                    marginBottom: "4px",
                                  }}
                                >
                                  ${minUSD.toLocaleString()} USD
                                </div>
                                <div style={{ color: COLORS.textLight }}>
                                  {Object.entries(CURRENCIES)
                                    .filter(([code]) => code !== "USD")
                                    .map(([code, curr]) => {
                                      const converted =
                                        Math.round(
                                          (minUSD *
                                            (curr.rate / CURRENCIES.USD.rate)) /
                                            50
                                        ) * 50;
                                      return (
                                        <div key={code}>
                                          {curr.symbol}
                                          {converted.toLocaleString()} {code}
                                        </div>
                                      );
                                    })}
                                </div>
                              </div>
                            );
                          },
                        },
                        {
                          key: "threshold",
                          label: "ARR Threshold",
                          render: (p) =>
                            ONBOARDING[p].threshold > 0
                              ? `> $${ONBOARDING[p].threshold.toLocaleString()}`
                              : "None",
                        },
                        { key: "systemSetup", label: "System Setup" },
                        {
                          key: "dataMigrationTier",
                          label: "Data Migration Tier",
                        },
                        { key: "maxDataSources", label: "Max Data Sources" },
                        { key: "customFields", label: "Custom Fields" },
                        { key: "dataIterations", label: "Data Iterations" },
                        { key: "dataIncluded", label: "Data Included" },
                        { key: "historicData", label: "Historic Data" },
                        { key: "mapping", label: "Mapping" },
                        { key: "backOffice", label: "Back-Office" },
                        {
                          key: "workflowConsulting",
                          label: "Workflow Consulting",
                        },
                        { key: "training", label: "Training" },
                        {
                          key: "postGoLiveSupport",
                          label: "Post Go-Live Support",
                        },
                        { key: "ongoingCSM", label: "Ongoing CSM" },
                        { key: "accountReview", label: "Account Review" },
                        { key: "scopingDocuments", label: "Scoping Documents" },
                      ].map((row, idx) => (
                        <tr
                          key={row.key}
                          style={{
                            background:
                              idx % 2 === 0 ? "white" : COLORS.background,
                          }}
                        >
                          <td
                            style={{
                              padding: "12px 16px",
                              fontWeight: "600",
                              borderBottom: `1px solid ${COLORS.border}`,
                              verticalAlign: "top",
                            }}
                          >
                            {row.label}
                          </td>
                          {PLAN_ORDER.map((p) => (
                            <td
                              key={p}
                              style={{
                                padding: "12px 16px",
                                borderBottom: `1px solid ${COLORS.border}`,
                                verticalAlign: "top",
                              }}
                            >
                              {row.render
                                ? row.render(p)
                                : ONBOARDING_DETAILS[p][row.key]}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {referenceView === "aup" && (
              <div
                style={{
                  background: "white",
                  borderRadius: "16px",
                  padding: "24px",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                }}
              >
                <h2
                  style={{
                    margin: "0 0 20px 0",
                    fontSize: "20px",
                    color: COLORS.primary,
                  }}
                >
                  📋 Acceptable Usage Policy
                </h2>
                <p
                  style={{
                    color: COLORS.textLight,
                    marginBottom: "20px",
                    fontSize: "14px",
                  }}
                >
                  In order to remain fair to all clients, the Acceptable Usage
                  Policy (AUP) ensures that clients using more of the core
                  features pay for the running and ongoing improvements to these
                  services.
                </p>
                <div style={{ overflowX: "auto" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead>
                      <tr style={{ background: COLORS.tableHeader }}>
                        <th
                          style={{
                            padding: "12px 16px",
                            textAlign: "left",
                            fontWeight: "600",
                            borderBottom: `2px solid ${COLORS.tableBorder}`,
                          }}
                        >
                          Function
                        </th>
                        <th
                          style={{
                            padding: "12px 16px",
                            textAlign: "left",
                            fontWeight: "600",
                            borderBottom: `2px solid ${COLORS.tableBorder}`,
                          }}
                        >
                          Unit
                        </th>
                        {PLAN_ORDER.map((p) => (
                          <th
                            key={p}
                            style={{
                              padding: "12px 16px",
                              textAlign: "center",
                              fontWeight: "600",
                              borderBottom: `2px solid ${COLORS.tableBorder}`,
                            }}
                          >
                            {p}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        {
                          key: "campaign",
                          label: "Campaign",
                          unit: "sends/user/month",
                        },
                        {
                          key: "automation",
                          label: "Automation",
                          unit: "automations/user/month",
                        },
                        { key: "eva", label: "EVA", unit: "prompts/user/hour" },
                        { key: "texts", label: "Texts", unit: "Text" },
                        {
                          key: "checks",
                          label: "Checks",
                          unit: "Background Check",
                        },
                        { key: "onboards", label: "Onboards", unit: "Onboard" },
                      ].map((row, idx) => (
                        <tr
                          key={row.key}
                          style={{
                            background:
                              idx % 2 === 0 ? "white" : COLORS.background,
                          }}
                        >
                          <td
                            style={{
                              padding: "12px 16px",
                              fontWeight: "600",
                              borderBottom: `1px solid ${COLORS.border}`,
                            }}
                          >
                            {row.label}
                          </td>
                          <td
                            style={{
                              padding: "12px 16px",
                              borderBottom: `1px solid ${COLORS.border}`,
                              color: COLORS.textLight,
                              fontSize: "13px",
                            }}
                          >
                            {row.unit}
                          </td>
                          {PLAN_ORDER.map((p) => (
                            <td
                              key={p}
                              style={{
                                padding: "12px 16px",
                                textAlign: "center",
                                borderBottom: `1px solid ${COLORS.border}`,
                                color:
                                  ACCEPTABLE_USAGE[p][row.key] ===
                                    "No Access" ||
                                  ACCEPTABLE_USAGE[p][row.key] === "N/A"
                                    ? COLORS.textLight
                                    : COLORS.text,
                              }}
                            >
                              {ACCEPTABLE_USAGE[p][row.key]}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div
                  style={{
                    marginTop: "20px",
                    padding: "16px",
                    background: `${COLORS.warning}15`,
                    borderRadius: "10px",
                    fontSize: "13px",
                    color: COLORS.text,
                  }}
                >
                  <strong>Soft Limits:</strong> As part of our "Soft Limits"
                  policy, clients will be able to use 10% more than quota for 2
                  consecutive months before needing to upgrade their
                  subscriptions.
                </div>
              </div>
            )}

            {referenceView === "bundles" && (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "24px",
                }}
              >
                <div
                  style={{
                    background: "white",
                    borderRadius: "16px",
                    padding: "24px",
                    boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                  }}
                >
                  <h2
                    style={{
                      margin: "0 0 20px 0",
                      fontSize: "20px",
                      color: COLORS.primary,
                    }}
                  >
                    📱 Text Message Bundles
                  </h2>
                  <div style={{ overflowX: "auto" }}>
                    <table
                      style={{ width: "100%", borderCollapse: "collapse" }}
                    >
                      <thead>
                        <tr style={{ background: COLORS.background }}>
                          <th
                            style={{
                              padding: "12px 16px",
                              textAlign: "left",
                              fontWeight: "600",
                            }}
                          >
                            Volume (texts/month)
                          </th>
                          {Object.keys(CURRENCIES).map((c) => (
                            <th
                              key={c}
                              style={{
                                padding: "12px 16px",
                                textAlign: "right",
                                fontWeight: "600",
                              }}
                            >
                              {CURRENCIES[c].name}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {TEXT_BUNDLES.map((bundle, idx) => (
                          <tr
                            key={bundle.volume}
                            style={{
                              background:
                                idx % 2 === 0 ? "white" : COLORS.background,
                            }}
                          >
                            <td
                              style={{
                                padding: "12px 16px",
                                fontWeight: "600",
                              }}
                            >
                              {bundle.volume.toLocaleString()}
                            </td>
                            {Object.keys(CURRENCIES).map((c) => (
                              <td
                                key={c}
                                style={{
                                  padding: "12px 16px",
                                  textAlign: "right",
                                }}
                              >
                                {formatCurrency(bundle[c], c)}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
                <div
                  style={{
                    background: "white",
                    borderRadius: "16px",
                    padding: "24px",
                    boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                  }}
                >
                  <h2
                    style={{
                      margin: "0 0 20px 0",
                      fontSize: "20px",
                      color: COLORS.primary,
                    }}
                  >
                    🔍 Background Checks Bundles
                  </h2>
                  <div style={{ overflowX: "auto" }}>
                    <table
                      style={{ width: "100%", borderCollapse: "collapse" }}
                    >
                      <thead>
                        <tr style={{ background: COLORS.background }}>
                          <th
                            style={{
                              padding: "12px 16px",
                              textAlign: "left",
                              fontWeight: "600",
                            }}
                          >
                            Volume (checks/month)
                          </th>
                          {Object.keys(CURRENCIES).map((c) => (
                            <th
                              key={c}
                              style={{
                                padding: "12px 16px",
                                textAlign: "right",
                                fontWeight: "600",
                              }}
                            >
                              {CURRENCIES[c].name}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {BACKGROUND_CHECK_BUNDLES.map((bundle, idx) => (
                          <tr
                            key={bundle.volume}
                            style={{
                              background:
                                idx % 2 === 0 ? "white" : COLORS.background,
                            }}
                          >
                            <td
                              style={{
                                padding: "12px 16px",
                                fontWeight: "600",
                              }}
                            >
                              {bundle.volume}
                            </td>
                            {Object.keys(CURRENCIES).map((c) => (
                              <td
                                key={c}
                                style={{
                                  padding: "12px 16px",
                                  textAlign: "right",
                                }}
                              >
                                {formatCurrency(bundle[c], c)}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
                <div
                  style={{
                    background: "white",
                    borderRadius: "16px",
                    padding: "24px",
                    boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                  }}
                >
                  <h2
                    style={{
                      margin: "0 0 20px 0",
                      fontSize: "20px",
                      color: COLORS.primary,
                    }}
                  >
                    💼 Jobs+ Pricing
                  </h2>
                  <div style={{ overflowX: "auto" }}>
                    <table
                      style={{ width: "100%", borderCollapse: "collapse" }}
                    >
                      <thead>
                        <tr style={{ background: COLORS.background }}>
                          <th
                            style={{
                              padding: "12px 16px",
                              textAlign: "left",
                              fontWeight: "600",
                            }}
                          >
                            Item
                          </th>
                          {Object.keys(CURRENCIES).map((c) => (
                            <th
                              key={c}
                              style={{
                                padding: "12px 16px",
                                textAlign: "right",
                                fontWeight: "600",
                              }}
                            >
                              {CURRENCIES[c].name}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        <tr
                          style={{ borderBottom: `1px solid ${COLORS.border}` }}
                        >
                          <td
                            style={{ padding: "12px 16px", fontWeight: "600" }}
                          >
                            Setup (One-Time)
                          </td>
                          {Object.keys(CURRENCIES).map((c) => (
                            <td
                              key={c}
                              style={{
                                padding: "12px 16px",
                                textAlign: "right",
                              }}
                            >
                              {formatCurrency(JOBS_PLUS_PRICING.setup[c], c)}
                            </td>
                          ))}
                        </tr>
                        <tr
                          style={{ borderBottom: `1px solid ${COLORS.border}` }}
                        >
                          <td
                            style={{ padding: "12px 16px", fontWeight: "600" }}
                          >
                            Monthly Hosting
                          </td>
                          {Object.keys(CURRENCIES).map((c) => (
                            <td
                              key={c}
                              style={{
                                padding: "12px 16px",
                                textAlign: "right",
                              }}
                            >
                              {formatCurrency(JOBS_PLUS_PRICING.ongoing[c], c)}
                            </td>
                          ))}
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {showExportModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0,0,0,0.6)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
            padding: "20px",
          }}
        >
          <div
            style={{
              background: "white",
              borderRadius: "20px",
              maxWidth: "1000px",
              width: "100%",
              maxHeight: "90vh",
              overflow: "auto",
              boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
            }}
          >
            <div
              style={{
                padding: "24px",
                borderBottom: `1px solid ${COLORS.border}`,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                position: "sticky",
                top: 0,
                background: "white",
                zIndex: 10,
              }}
            >
              <h2 style={{ margin: 0, color: COLORS.text }}>
                Export Order Summary
              </h2>
              <button
                onClick={() => setShowExportModal(false)}
                style={{
                  background: "none",
                  border: "none",
                  fontSize: "24px",
                  cursor: "pointer",
                  color: COLORS.textLight,
                }}
              >
                ×
              </button>
            </div>
            <div style={{ padding: "24px" }}>
              <p style={{ marginTop: 0, color: COLORS.textLight }}>
                Copy this table and paste it into your CRM or email. The
                formatting will be preserved.
              </p>
              <div
                ref={exportRef}
                style={{
                  border: `1px solid ${COLORS.border}`,
                  borderRadius: "8px",
                  overflow: "auto",
                  marginBottom: "20px",
                }}
                dangerouslySetInnerHTML={{ __html: generateExportHTML() }}
              />
              <div
                style={{
                  display: "flex",
                  gap: "12px",
                  justifyContent: "flex-end",
                }}
              >
                <button
                  onClick={() => setShowExportModal(false)}
                  style={{
                    padding: "12px 24px",
                    borderRadius: "10px",
                    border: `2px solid ${COLORS.border}`,
                    background: "white",
                    color: COLORS.text,
                    fontSize: "14px",
                    fontWeight: "600",
                    cursor: "pointer",
                  }}
                >
                  Cancel
                </button>
                <button
                  onClick={copyToClipboard}
                  style={{
                    padding: "12px 24px",
                    borderRadius: "10px",
                    border: "none",
                    background: copySuccess ? COLORS.success : COLORS.primary,
                    color: "white",
                    fontSize: "14px",
                    fontWeight: "600",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    transition: "background 0.3s",
                  }}
                >
                  {copySuccess ? "✓ Copied!" : "📋 Copy Table to Clipboard"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <footer
        style={{
          background: COLORS.secondary,
          color: "white",
          padding: "20px 40px",
          textAlign: "center",
          marginTop: "40px",
        }}
      >
        <p style={{ margin: 0, opacity: 0.7, fontSize: "13px" }}>
          Tracker Sales Pricing Tool • Internal Use Only • ©{" "}
          {new Date().getFullYear()} TrackerRMS
        </p>
      </footer>
    </div>
  );
}
