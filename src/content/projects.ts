export type ProjectVisualKind = "toolkit" | "soc" | "shop" | "mobile";

export type ProjectImage = {
  /** Path inside /public. */
  src: string;
  /** Intrinsic pixel size of the original screenshot (keeps the aspect ratio exact). */
  width: number;
  height: number;
  alt: string;
  caption: string;
};

export type Project = {
  slug: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  details: string[];
  /** Optional case-study sections, rendered on the detail page when present. */
  problem?: string;
  solution?: string;
  role?: string[];
  featuresLabel: string;
  features: string[];
  stack: string[];
  status: string;
  /** Concept / work-in-progress notice shown on the card and detail page. */
  notice?: string;
  /** Illustrative fallback, used only when no real screenshot exists. */
  visual: ProjectVisualKind;
  /** Real screenshot of the product. */
  image?: ProjectImage;
  /** Only set when a real repository URL exists. */
  github?: string;
  /** Only set when a real live URL exists. */
  live?: string;
};

export const projects: Project[] = [
  {
    slug: "gamiphil-toolkit-enterprise",
    number: "01",
    title: "Gamiphil Toolkit Enterprise",
    tagline: "Unified Windows system toolkit",
    description:
      "A Windows-based system toolkit designed to bring system diagnostics, health monitoring and performance management into a unified desktop application.",
    details: [
      "Gamiphil Toolkit Enterprise is a Windows desktop application built with C#, .NET and WPF using the MVVM pattern.",
      "The goal is a single place for system diagnostics, health monitoring and performance management, rather than a collection of separate utilities.",
    ],
    featuresLabel: "Feature areas",
    features: ["Dashboard", "System diagnostics", "Health monitoring", "Performance metrics", "Disk monitoring", "System utilities"],
    stack: ["C#", ".NET", "WPF", "MVVM"],
    status: "In Development",
    visual: "toolkit",
    image: {
      src: "/images/projects/gamiphil-toolkit.png",
      width: 1917,
      height: 1034,
      alt: "Gamiphil Toolkit Enterprise dashboard showing system health, CPU load, memory and disk usage, active alerts, recommendations and optimization opportunities.",
      caption: "Dashboard of the Windows desktop application: system health, CPU, memory and disk usage, active alerts and optimization opportunities.",
    },
  },
  {
    slug: "gamiphil-soc-analyst",
    number: "02",
    title: "Gamiphil SOC Analyst",
    tagline: "Mini Security Operations Center concept",
    description:
      "A Windows-based mini Security Operations Center concept designed to explore security monitoring and defensive security workflows within a virtual lab environment.",
    details: [
      "This is a concept and learning project for exploring how security monitoring and defensive workflows fit together inside an isolated virtual lab.",
      "It is a work in progress. No production capabilities are claimed.",
    ],
    featuresLabel: "Lab environment",
    features: ["Windows", "Kali Linux", "VirtualBox", "Security monitoring tools"],
    stack: ["Windows", "Kali Linux", "VirtualBox", "Security monitoring tools"],
    status: "Concept / Work in Progress",
    notice: "Concept project exploring defensive security workflows in a virtual lab. Not a finished product.",
    visual: "soc",
  },
  {
    slug: "gamiphil-it-shop",
    number: "03",
    title: "Gamiphil IT Shop",
    tagline: "Computer products e-commerce platform",
    description:
      "An e-commerce platform for computer products, featuring product discovery, category filtering, product details, shopping cart functionality and WhatsApp checkout.",
    details: [
      "A storefront for computer products built with HTML, CSS and JavaScript and hosted on Netlify.",
      "Customers browse and filter products, review product details, fill a cart and complete checkout through WhatsApp.",
    ],
    featuresLabel: "Features",
    features: ["Product discovery", "Category filtering", "Product details", "Shopping cart", "WhatsApp checkout"],
    stack: ["HTML", "CSS", "JavaScript", "Netlify"],
    status: "Built",
    visual: "shop",
    image: {
      src: "/images/projects/gamiphil-it-shop.png",
      width: 1910,
      height: 915,
      alt: "Gamiphil IT Shop product listing with category filters, laptop prices, view details and add to cart buttons.",
      caption: "Product listing with category filters, prices, product details and add-to-cart actions.",
    },
  },
  {
    slug: "ledgerly-sikaly",
    number: "04",
    title: "Ledgerly / Sikaly",
    tagline: "Mobile financial record management",
    description:
      "Mobile application development projects exploring financial record management and practical mobile application experiences.",
    details: [
      "Ledgerly and Sikaly are mobile projects built with Flutter and Dart, exploring how financial records can be managed in a practical mobile experience.",
    ],
    featuresLabel: "Focus",
    features: ["Financial record management", "Practical mobile experiences", "Cross-platform development"],
    stack: ["Flutter", "Dart"],
    status: "In Development",
    visual: "mobile",
    image: {
      src: "/images/projects/sikaly.png",
      width: 1914,
      height: 904,
      alt: "Sikaly landing page with the headline 'Know your money every day' beside a preview of the mobile app showing balance, today's profit and recent entries.",
      caption: "Sikaly landing page alongside a preview of the mobile app interface.",
    },
  },
  {
    slug: "nkabom",
    number: "05",
    title: "Nkabom",
    tagline: "Web application / FinTech for susu and savings groups",
    description:
      "A digital savings-group management platform that helps susu groups track contributions, manage collection schedules and maintain transparent payout records.",
    details: [
      "Nkabom is designed to simplify how traditional susu and savings groups manage their contributions and payouts. Instead of relying entirely on manual records and constant communication, members can access a shared view of their group's payment progress, collection schedule and payout history from their phones.",
      "The platform focuses on transparency, organisation and making savings-group management easier for everyone involved.",
    ],
    problem:
      "Susu and rotating savings groups usually run on notebooks, memory and long chat threads. Members ask the organiser again and again who has paid this month, who collects next and when the last pot was handed over, and a single lost record can create disputes.",
    solution:
      "Nkabom gives every group one shared record. The organiser marks contributions as paid, confirms each payout and keeps the collection order up to date, while every member sees the same schedule, payment status and payout history live on their own phone.",
    role: [
      "Designed and built the application end to end from a single Flutter codebase.",
      "Modelled groups, members, contribution cycles and payouts, including the rule that the turn only moves on once a payout is confirmed.",
      "Implemented phone-number sign-in and live shared groups with Firebase Authentication and Cloud Firestore, with security rules so only the organiser can change records.",
      "Designed the dashboard, group detail and schedule interfaces.",
    ],
    featuresLabel: "Key features",
    features: [
      "Monthly contribution tracking",
      "Member payment status (paid / unpaid)",
      "Savings-group creation and management",
      "Collection and payout scheduling",
      "Visibility into who collects next",
      "Shared access to group schedules",
      "Payout history and records",
      "Reminders to unpaid members",
    ],
    stack: ["Flutter", "Dart", "Firebase Authentication", "Cloud Firestore", "Firebase Hosting"],
    status: "Working MVP",
    visual: "mobile",
    image: {
      src: "/images/projects/nkabom.png",
      width: 1901,
      height: 913,
      alt: "Nkabom dashboard showing a savings group's monthly contribution, the member collecting this month, pot progress, payout due date and each member's paid or unpaid status.",
      caption: "Group dashboard: this month's collector, pot progress, payout due date and each member's contribution status.",
    },
  },
  {
    slug: "bookryx",
    number: "06",
    title: "BOOKRYX",
    tagline: "Clinic intake forms and appointment readiness (AnchorCare ERP)",
    description:
      "A clinic front-desk web app that gets intake forms completed before the visit, including for clients who have no phone of their own.",
    details: [
      "BOOKRYX, shown in the app as AnchorCare ERP, gives each service its own intake form and tracks every appointment from payment to form dispatch to completed answers.",
      "Staff can see at a glance which forms came back early, which are still waiting and which are held until payment is recorded. Every step is written to an audit log.",
      "The screenshot shows the app loaded with its built-in sample data. The people in it are fictional.",
    ],
    problem:
      "Intake paperwork filled in at the front desk slows every visit, and sending a form by text does not work for clients with no phone or a shared one.",
    solution:
      "Each booking anchors the record. The form can go out as a link, a printed QR slip or through an alternate contact, or staff can fill it in with the client. Walk-ins are matched by booking reference, ID number or name and date of birth, never by name alone.",
    featuresLabel: "Key features",
    features: [
      "A separate intake form for each service",
      "Form links sent from the staff phone by SMS",
      "Printable QR token slips",
      "Alternate contacts for clients without a phone",
      "Tiered identity matching with in-person confirmation",
      "Payment status tracking before dispatch",
      "Dispatch and channel audit log",
      "Google sign-in with per-staff data access rules",
    ],
    stack: ["React", "TypeScript", "Tailwind CSS", "Vite", "Firebase Authentication", "Cloud Firestore"],
    status: "Working Prototype",
    visual: "toolkit",
    image: {
      src: "/images/projects/bookryx.png",
      width: 1920,
      height: 1020,
      alt: "BOOKRYX overview screen showing form readiness counts, a table of appointments with payment and form status, and the channels used to complete intake.",
      caption: "Form readiness overview, shown with fictional sample data.",
    },
    github: "https://github.com/Gamsonike/BOOKRYX",
  },
  {
    slug: "commoncard",
    number: "07",
    title: "CommonCard",
    tagline: "Digital customer loyalty and retention cards",
    description:
      "A loyalty platform where one customer wallet holds separate stamp and points cards for many independent businesses.",
    details: [
      "CommonCard has four workspaces: a customer wallet, a business owner dashboard, a staff validation screen and a platform admin console.",
      "A scan on its own earns nothing. Staff verify each purchase before stamps or points are credited, and every change is recorded in a ledger.",
      "This is a working prototype with its own API and file-based storage. The screenshot shows built-in demo data, and the people and businesses in it are sample records.",
    ],
    problem:
      "Paper stamp cards get lost and easily forged, and small businesses learn little from them about who comes back.",
    solution:
      "Customers carry one identity with a short-lived QR code. Each business runs its own programme and sees only its own customers, with analytics on repeat purchases, spend and referrals.",
    featuresLabel: "Key features",
    features: [
      "Visit, points and hybrid loyalty programmes",
      "Signed customer QR codes that expire quickly",
      "Staff-verified purchases and reward redemption",
      "Referrals and campaigns",
      "Catalogue with rule-based cross-selling",
      "Branch-level analytics",
      "Role-based access with separation between businesses",
      "Per-channel marketing consent",
    ],
    stack: ["React", "TypeScript", "Express", "Zod", "Tailwind CSS", "Recharts"],
    status: "Working Prototype",
    visual: "shop",
    image: {
      src: "/images/projects/commoncard.png",
      width: 1920,
      height: 1020,
      alt: "CommonCard customer wallet showing loyalty cards for a wellness centre, a coffee roaster and a grooming club, with visit stamps, points and ready rewards.",
      caption: "Customer wallet with cards from several businesses, shown with demo data.",
    },
    github: "https://github.com/Gamsonike/Digital-Customer-Loyalty-Retention-Card",
  },
  {
    slug: "presently-staff-attendance",
    number: "08",
    title: "Presently",
    tagline: "Staff attendance by QR code, on your own server",
    description:
      "A self-hosted attendance system where staff sign in and out by scanning a rotating entrance QR code with their own phone.",
    details: [
      "Presently records sign-ins and sign-outs, flags lateness and overtime, and gives managers and HR a live dashboard and monthly reports.",
      "It runs on the organisation's own server. The public repository holds the product website, and the screenshot shows fictional demo data.",
    ],
    featuresLabel: "Key features",
    features: [
      "Rotating entrance QR code with optional location check",
      "Live attendance dashboard",
      "Late and overtime tracking",
      "Shifts, rosters and departments",
      "Correction requests with approval",
      "CSV, Excel and PDF reports",
      "Role-based access and audit log",
      "Two-step login for admin and HR accounts",
    ],
    stack: ["JavaScript", "Node.js", "SQLite", "Docker"],
    status: "Built",
    visual: "toolkit",
    image: {
      src: "/images/projects/staff-attendance.png",
      width: 1440,
      height: 900,
      alt: "Presently attendance dashboard showing 22 of 25 staff present, with counts for absent, on time, late and working now.",
      caption: "Attendance dashboard, shown with fictional demo data.",
    },
    github: "https://github.com/Gamsonike/Staff-attendance-website",
  },
  {
    slug: "mdigicad",
    number: "09",
    title: "mDigicad",
    tagline: "Digital membership and community management",
    description:
      "A mobile app that gives members of churches, associations, clubs and other organisations a digital membership identity.",
    details: [
      "mDigicad is a Flutter app backed by Supabase. Members join organisations and keep a digital card with a membership number for each one.",
      "It is still in development. QR verification, contributions and payments are not available yet. The screens show fictional sample data.",
    ],
    featuresLabel: "Key features",
    features: [
      "Account sign-up, sign-in and password recovery",
      "Organisation registration",
      "Membership applications and approval",
      "Member management for administrators",
      "Digital membership card",
      "Membership numbers per organisation",
    ],
    stack: ["Flutter", "Dart", "Supabase", "Riverpod"],
    status: "In Development",
    visual: "mobile",
    image: {
      src: "/images/projects/mdigicad.png",
      width: 1920,
      height: 1020,
      alt: "Two mDigicad phone screens: the member home screen with an identity card, and the digital card with an organisation membership number.",
      caption: "Member home and digital card, shown with fictional sample data.",
    },
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
