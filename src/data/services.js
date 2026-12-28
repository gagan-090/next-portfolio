// Service landing pages. Each one targets a distinct buyer search intent
// ("hire flutter developer", "custom crm development", ...) and links to real case studies as proof.

export const engagementModels = [
  {
    icon: 'task_alt',
    title: 'Fixed-Scope Project',
    desc: 'Clear scope, milestones and a fixed quote. Best for MVPs, websites and well-defined apps.',
  },
  {
    icon: 'event_repeat',
    title: 'Monthly Retainer',
    desc: 'Ongoing feature work, maintenance, and performance fixes with a reserved block of hours each month.',
  },
  {
    icon: 'badge',
    title: 'Dedicated Developer',
    desc: 'A reserved share of my working week for teams that need a developer over several months, with a shared task list and regular releases.',
  },
];

export const processSteps = [
  { step: '01', title: 'Written project brief', desc: 'Tell me what you want built and who will use it. I reply with questions, then a written scope and price.' },
  { step: '02', title: 'Plan & Design', desc: 'User flows, database schema and clickable UI screens, approved by you before any code is written.' },
  { step: '03', title: 'Build in Sprints', desc: 'Reviewable releases on a staging link. Written updates and review deadlines are agreed in the proposal.' },
  { step: '04', title: 'Launch', desc: 'Play Store / App Store submission, domain, hosting, SSL and analytics, handled end to end.' },
  { step: '05', title: 'Support & Scale', desc: 'Support, warranty, monitoring and future releases are scoped explicitly in the contract.' },
];

export const servicesData = [
  {
    "slug": "logistics-app-development",
    "name": "Logistics App Development",
    "shortName": "Logistics & Fleet Software",
    "icon": "local_shipping",
    "headline": "Driver apps, dispatch dashboards and fleet workflows that keep working when the signal drops.",
    "metaTitle": "Logistics & Driver App Developer | Gagan Shukla",
    "metaDescription": "Driver apps, dispatch dashboards and fleet software from the main developer of the TruckMitr app. Offline trips, GPS and proof of delivery.",
    "keywords": [
      "logistics app developer",
      "freelance logistics software developer",
      "fleet management software development",
      "transport management system developer",
      "truck booking app development",
      "logistics CRM development"
    ],
    "intro": "I build driver apps, dispatch dashboards and transport CRMs for logistics companies. I am the main developer of TruckMitr, an app for Indian truck drivers and transporters with over 100,000 Google Play downloads, so I know what happens to a trip record when the phone loses signal halfway down a highway.",
    "problems": [
      "Drivers and field staff work in areas where mobile connectivity is unreliable.",
      "Jobs, driver records and follow-ups are split across calls, messages and spreadsheets.",
      "Your operations team needs a shared view while drivers need a simple mobile workflow.",
      "A generic CRM does not reflect the roles and tasks in your transport business."
    ],
    "deliverables": [
      {
        "icon": "smartphone",
        "title": "Driver & field-team apps",
        "desc": "Android and iOS workflows for the tasks your drivers or agents need to complete."
      },
      {
        "icon": "cloud_off",
        "title": "Offline workflows",
        "desc": "Plan local storage, retries and synchronisation for unreliable networks."
      },
      {
        "icon": "location_on",
        "title": "Location & tracking",
        "desc": "Scope GPS updates, map displays and location permissions around operational needs."
      },
      {
        "icon": "dashboard",
        "title": "Operations dashboard",
        "desc": "Web views of jobs, assignments, records and status for your office team."
      },
      {
        "icon": "groups",
        "title": "Logistics CRM",
        "desc": "Customer, transporter and agent workflows with agreed roles and permissions."
      },
      {
        "icon": "integration_instructions",
        "title": "APIs & integrations",
        "desc": "Assess existing APIs, notification providers and business systems before quoting."
      }
    ],
    "techStack": [
      "Flutter",
      "React Native",
      "Next.js",
      "Node.js",
      "PostgreSQL",
      "SQLite",
      "WebSockets"
    ],
    "relatedProjects": [
      "truckmitr",
      "tmconnect",
      "hrms-crm"
    ],
    "relatedGuides": [
      "logistics-app-development-requirements",
      "offline-driver-app",
      "proof-of-delivery-app",
      "e-way-bill-transport-app",
      "freelance-software-development-cost"
    ],
    "faqs": [
      {
        "q": "Who can build a logistics app for my transport company?",
        "a": "I am a freelance developer and the main developer of TruckMitr, a logistics app for truck drivers and transporters with over 100,000 downloads on Google Play. I build driver apps, dispatch dashboards and transport CRMs for companies in India and abroad."
      },
      {
        "q": "What should the first version of a logistics app include?",
        "a": "One complete trip: create it, assign a driver, update its status, capture proof of delivery and show all of that to the office. Rates, invoices and customer portals are easier to add once drivers are using the basics every day."
      },
      {
        "q": "How does a driver app work without internet?",
        "a": "The day’s trips are stored on the phone. Status changes, photos and signatures are saved locally and sent when the connection returns, and the office can see which updates are still waiting."
      },
      {
        "q": "Can you add live GPS tracking?",
        "a": "Yes. Continuous tracking uses more battery and mobile data, so I first ask which decisions depend on it. Many fleets only need location at pickup, at delivery and when a trip is running late."
      },
      {
        "q": "Can the app connect to our existing TMS or CRM?",
        "a": "If it has an API or a scheduled export, usually yes. Share the product name and its documentation before I quote, because access rules and fees differ a lot between vendors."
      }
    ],
    "buyerSections": [
      {
        "heading": "Start with one trip, end to end",
        "text": "I ask you to walk me through one real trip: who creates it, who the driver hears from, what is signed at delivery and who gets paid. Then we go through the bad days, such as a truck swapped at the last minute, a dead phone or a customer who refuses the load. Those cases decide the design far more than the feature list does."
      },
      {
        "heading": "What moves the price of a logistics app",
        "text": "Three things matter most: how much must work offline, whether location is tracked continuously or only at key stops, and how many outside systems it has to talk to. A driver app with a simple office dashboard is a very different project from one that also syncs with a transport management system and an accounting package."
      }
    ],
    "comparison": {
      "headers": [
        "Scope option",
        "What we define",
        "Quote depends on"
      ],
      "rows": [
        [
          "Driver workflow",
          "Assigned jobs, status updates and delivery evidence",
          "Offline queue, permissions and retry behaviour"
        ],
        [
          "Dispatcher dashboard",
          "Assignment rules, driver visibility and exception reports",
          "Map provider, GPS source and notification events"
        ],
        [
          "Connected fleet platform",
          "Driver app, operations console and integrations",
          "Existing TMS APIs, data migration and tracking requirements"
        ]
      ],
      "caption": ""
    },
    "cta": "Send your logistics brief"
  },
  {
    "slug": "bid-management-software",
    "name": "Bid Management Software Development",
    "shortName": "Bid & Tender Management",
    "icon": "description",
    "headline": "One place for every tender: deadlines, documents, approvals and the reason you won or lost.",
    "metaTitle": "Bid & Tender Management Software | Gagan Shukla",
    "metaDescription": "Custom bid and tender management software: deadline tracking, document checklists, approvals and win-loss reports, built around how your team already bids.",
    "keywords": [
      "bid management software development",
      "tender management system developer",
      "procurement software developer",
      "custom bidding software",
      "bid management software for IT services"
    ],
    "intro": "I build bid management systems for companies that tender regularly and are tired of tracking deadlines in spreadsheets. The system keeps each opportunity, its documents, its approvals and its submission date together, so nobody finds out on the last afternoon that a certificate has expired or a signature is missing.",
    "problems": [
      "Bid documents and deadlines are spread across spreadsheets and inboxes.",
      "Your approval process needs clear owners and visibility.",
      "Generic tools do not fit your procurement workflow."
    ],
    "deliverables": [
      {
        "icon": "dashboard",
        "title": "Opportunity workspace",
        "desc": "A shared view of tenders, bids, owners and current status."
      },
      {
        "icon": "folder",
        "title": "Document workflows",
        "desc": "Organise supporting documents and submission requirements."
      },
      {
        "icon": "event",
        "title": "Deadline tracking",
        "desc": "Track due dates and agree on reminder channels during discovery."
      },
      {
        "icon": "verified_user",
        "title": "Roles & approvals",
        "desc": "Permissions and review stages designed around your team."
      },
      {
        "icon": "monitoring",
        "title": "Reporting",
        "desc": "Choose the bid status and outcome reports your business needs."
      },
      {
        "icon": "integration_instructions",
        "title": "Integration planning",
        "desc": "Scope connections to your CRM, ERP or existing data sources."
      }
    ],
    "techStack": [
      "React",
      "Next.js",
      "Node.js",
      "PostgreSQL"
    ],
    "relatedProjects": [
      "hrms-crm"
    ],
    "faqs": [
      {
        "q": "What is bid management software?",
        "a": "It is a system that tracks each tender from discovery to result: the deadline, required documents, responsible people, approvals, submitted price and outcome. It replaces the mix of spreadsheets, email threads and shared folders most teams start with."
      },
      {
        "q": "When is custom bid software better than a ready-made tool?",
        "a": "When your approval chain, document rules or pricing sheet do not fit the standard tool, or when per-user fees grow faster than the value. If your process is simple, a ready-made product is cheaper and I will say so."
      },
      {
        "q": "Can it remind us about expiring documents?",
        "a": "Yes. Certificates, registrations and bank guarantees can each carry an expiry date, with reminders to a named person and a warning when an open bid depends on a document that will lapse."
      },
      {
        "q": "Can tenders be imported automatically?",
        "a": "Sometimes. It depends on whether the portal offers a feed or an export and what its terms allow. I check the portals you use before promising automation, and design manual entry to be fast either way."
      },
      {
        "q": "Do you build bid software for IT services companies?",
        "a": "Yes. IT services bids reuse a lot: case studies, team CVs, security answers and rate cards. The system keeps an approved library of each, so a new response starts from current material and not from last year’s document."
      }
    ],
    "buyerSections": [
      {
        "heading": "Map one bid you nearly missed",
        "text": "The best starting point is a tender that went wrong. We trace who found it, who decided to bid, which documents were late and who approved the price. That gives us the roles, the checklist and the reminders for the first version, and it shows which reports your management will actually open."
      },
      {
        "heading": "What moves the price of a bid system",
        "text": "The main factors are the number of approval levels, how your document library is organised and whether tenders are typed in or pulled from a portal. Importing from government or private portals depends on what each one allows, so I treat it as a separate step instead of hiding it in the base price."
      }
    ],
    "comparison": {
      "headers": [
        "Scope option",
        "What we define",
        "Quote depends on"
      ],
      "rows": [
        [
          "Tender register",
          "Opportunities, owners, deadlines and reminders",
          "Existing spreadsheet fields and import rules"
        ],
        [
          "Approval workflow",
          "Submission checks, permissions and audit history",
          "Who can approve, revise or withdraw a bid"
        ],
        [
          "Connected bid system",
          "Document storage, reporting and integrations",
          "Retention rules and the systems providing tender data"
        ]
      ],
      "caption": ""
    },
    "cta": "Send your tender workflow",
    "relatedGuides": [
      "freelance-software-development-cost",
      "plan-custom-software-project"
    ]
  },
  {
    "slug": "mobile-app-development",
    "name": "Flutter & React Native App Development",
    "shortName": "Mobile Apps",
    "icon": "smartphone",
    "headline": "One codebase for Android and iOS, tested on the phones your users actually own.",
    "metaTitle": "Freelance Flutter & React Native Developer | Gagan Shukla",
    "metaDescription": "Freelance Flutter and React Native developer in India. Android and iOS apps with offline sync, payments, maps and push, through to store release.",
    "relatedGuides": [
      "flutter-vs-react-native-for-business",
      "offline-driver-app",
      "freelance-software-development-cost"
    ],
    "keywords": [
      "Mobile App Development Services",
      "Hire Flutter Developer",
      "Hire React Native Developer",
      "Android App Developer India",
      "iOS App Developer",
      "Cross Platform App Development"
    ],
    "intro": "I build Android and iOS apps in Flutter and React Native, and native Android apps in Kotlin when a project needs it. I take an app from the first screens to the Play Store and App Store, including the parts that are easy to forget: permissions, offline behaviour, crash reports and store review.",
    "problems": [
      "Your app idea needs to launch on Android and iOS without paying for two separate teams.",
      "Your current app is slow, crashes, or breaks when users lose network connection.",
      "You need real features (payments, live tracking, push notifications), not just screens."
    ],
    "deliverables": [
      {
        "icon": "devices",
        "title": "Android + iOS from one codebase",
        "desc": "Flutter or React Native, chosen based on your team and product needs."
      },
      {
        "icon": "cloud_off",
        "title": "Offline-first sync",
        "desc": "Local SQLite storage that syncs to the cloud when the network returns, already proven in logistics apps."
      },
      {
        "icon": "payments",
        "title": "Payments",
        "desc": "Razorpay, Stripe and UPI checkout flows with server-side verification."
      },
      {
        "icon": "location_on",
        "title": "Maps & live tracking",
        "desc": "Google Maps SDK, live GPS tracking, geofencing and route display."
      },
      {
        "icon": "notifications_active",
        "title": "Push notifications",
        "desc": "Firebase Cloud Messaging with role-based and scheduled notifications."
      },
      {
        "icon": "rocket_launch",
        "title": "Store launch",
        "desc": "Play Store & App Store submission, listing assets and release management."
      }
    ],
    "techStack": [
      "Flutter",
      "Dart",
      "React Native",
      "Redux Toolkit",
      "Riverpod",
      "Firebase",
      "Supabase",
      "Node.js",
      "SQLite"
    ],
    "relatedProjects": [
      "truckmitr",
      "aura",
      "tmconnect"
    ],
    "faqs": [
      {
        "q": "Should I hire a Flutter or a React Native developer?",
        "a": "Choose Flutter for a design-led app that must look identical on every phone. Choose React Native if your team already works in React or needs to share code with a web app. I build with both, so the recommendation follows your project."
      },
      {
        "q": "Can you publish the app to the Play Store and App Store?",
        "a": "Yes. I prepare the builds, store listings, privacy answers and test tracks. The developer accounts should be in your company name, and review times are decided by Google and Apple."
      },
      {
        "q": "Can you fix or finish an existing app?",
        "a": "Yes. I begin with a short review of the code, the crash reports and the release setup. You get a plain list of what is broken, what is risky and what is fine before deciding how much to spend."
      },
      {
        "q": "Do you build native Android apps in Kotlin?",
        "a": "Yes, when the app depends heavily on device features or only needs Android. For a product that must run on iPhone as well, one Flutter or React Native codebase is normally the better value."
      },
      {
        "q": "What happens after the app is launched?",
        "a": "Phones, operating systems and store rules keep changing, so plan for maintenance. I can handle crash fixes, yearly SDK updates and new features on a monthly arrangement or as separate small projects."
      }
    ],
    "buyerSections": [
      {
        "heading": "Pick the framework after the features",
        "text": "Flutter suits apps with a strong visual design and one look on every phone. React Native suits teams that already have React developers. I choose after seeing which device features you need, such as background location, Bluetooth or a particular payment SDK, because a missing plugin costs more than any difference between the frameworks."
      },
      {
        "heading": "What moves the price of a mobile app",
        "text": "User roles, payments, maps, chat and offline support each add real work, and so does the backend behind them. An app that reads from an API you already have is much smaller than one that needs a server, an admin panel and a login system built alongside it. I list those parts separately, so you can see what each one costs."
      }
    ],
    "comparison": {
      "headers": [
        "Scope option",
        "What we define",
        "Quote depends on"
      ],
      "rows": [
        [
          "First mobile release",
          "One user journey, authentication and essential screens",
          "Android, iOS, offline needs and API availability"
        ],
        [
          "Business app",
          "Multiple roles, notifications and admin tools",
          "Permissions, device testing and backend ownership"
        ],
        [
          "Existing app improvement",
          "A defined feature, bug fix or release update",
          "Repository access, dependencies and reproduction steps"
        ]
      ],
      "caption": ""
    },
    "cta": "Send your app brief"
  },
  {
    "slug": "web-development",
    "name": "Next.js Website & Web App Development",
    "shortName": "Websites & Web Apps",
    "icon": "language",
    "headline": "Fast websites that bring enquiries, and web apps your team can work in all day.",
    "metaTitle": "Freelance Next.js Web Developer | Gagan Shukla",
    "metaDescription": "Freelance Next.js developer for business websites, dashboards and customer portals. Fast pages, clean technical SEO and enquiry forms that are tested.",
    "relatedGuides": [
      "choose-best-freelance-developer",
      "plan-custom-software-project",
      "freelance-software-development-cost"
    ],
    "keywords": [
      "Website Development Services",
      "Next.js Developer",
      "React Developer India",
      "Web Application Development",
      "Business Website Development",
      "Freelance Web Developer India"
    ],
    "intro": "I build business websites, customer portals and internal dashboards with Next.js and React. For a website, the job is simple to describe: load fast on an ordinary phone, answer the visitor’s question and make it easy to get in touch. For a web app, it is making daily work quicker for the people using it.",
    "problems": [
      "Your website does not show up on Google, or loads too slowly on mobile.",
      "You need a customer portal, booking system or dashboard, not just a brochure site.",
      "Your team is stuck editing content through a developer for every change."
    ],
    "deliverables": [
      {
        "icon": "speed",
        "title": "Core Web Vitals optimised",
        "desc": "Server rendering, optimised images and fonts for top Lighthouse scores."
      },
      {
        "icon": "travel_explore",
        "title": "Technical SEO built in",
        "desc": "Metadata, sitemaps, JSON-LD schema and clean URLs on every page."
      },
      {
        "icon": "dashboard",
        "title": "Dashboards & portals",
        "desc": "Role-based admin panels, customer portals and internal tools."
      },
      {
        "icon": "edit_note",
        "title": "Editable content",
        "desc": "CMS or Supabase-backed content so your team can update pages without code."
      },
      {
        "icon": "api",
        "title": "APIs & integrations",
        "desc": "REST APIs, payment gateways, email (Resend), CRMs and third-party services."
      },
      {
        "icon": "cloud_upload",
        "title": "Deployment & hosting",
        "desc": "Vercel or AWS deployment, custom domain, SSL, CI/CD and analytics."
      }
    ],
    "techStack": [
      "Next.js",
      "React.js",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Supabase",
      "Vercel",
      "AWS"
    ],
    "relatedProjects": [
      "hashkart",
      "hrms-crm"
    ],
    "faqs": [
      {
        "q": "Why use Next.js for a business website?",
        "a": "Pages are generated ahead of time, so they open quickly and search engines can read them without running scripts. The same project can grow into a customer portal later without starting again."
      },
      {
        "q": "Will my new website rank on Google?",
        "a": "I set up the technical side properly: clean page titles, structured data, a sitemap, redirects from your old URLs and fast loading. Ranking also depends on useful content and other sites linking to you, which take time and nobody can guarantee."
      },
      {
        "q": "Can I edit the website myself?",
        "a": "Yes, if we include a content editor. Tell me which parts change often, such as prices, projects or blog posts, and those become editable without touching any code."
      },
      {
        "q": "Can you rebuild my old website without losing its search traffic?",
        "a": "Yes. I list every existing URL first, keep the ones that bring visitors and redirect the rest to the closest new page. Skipping that step is the most common reason traffic drops after a redesign."
      }
    ],
    "buyerSections": [
      {
        "heading": "Decide what a visitor should do next",
        "text": "A page that tries to do everything gets nothing done. For each important page we agree one action, such as asking for a quote, booking a visit or signing in, and remove whatever competes with it. The content is written around the questions customers already ask you on the phone."
      },
      {
        "heading": "What moves the price of a website or web app",
        "text": "For a website: the number of distinct page designs, who writes the content and whether your team needs to edit it. For a web app: logins, permissions, reports and data brought over from the old system. A ten-page website and a customer portal can look alike in a browser and be completely different amounts of work."
      }
    ],
    "comparison": {
      "headers": [
        "Scope option",
        "What we define",
        "Quote depends on"
      ],
      "rows": [
        [
          "Lead generation website",
          "Service pages, clear contact routes and editable content",
          "Copy, assets, CMS needs and enquiry routing"
        ],
        [
          "Business web app",
          "Roles, dashboards and operational workflows",
          "Data model, integrations and permissions"
        ],
        [
          "Website improvement",
          "A bounded performance, accessibility or SEO task",
          "Current code, crawl evidence and acceptance checks"
        ]
      ],
      "caption": ""
    },
    "cta": "Send your website brief"
  },
  {
    "slug": "crm-development",
    "name": "Custom CRM Development",
    "shortName": "CRM Systems",
    "icon": "support_agent",
    "headline": "A CRM shaped around your calling and field team, not the other way round.",
    "metaTitle": "Custom CRM Developer for Field Sales | Gagan Shukla",
    "metaDescription": "Custom CRM development for telecalling and field sales teams: lead stages, follow-up reminders, visit records, mobile apps and reports managers will use.",
    "keywords": [
      "Custom CRM Development",
      "CRM Software Development India",
      "Mobile CRM App",
      "Lead Management Software",
      "Sales CRM Developer",
      "Telecaller CRM App"
    ],
    "intro": "I build CRMs for teams that sell by phone and in the field. I built TMConnect, a Flutter CRM and calling app for telecallers and field agents, so the starting point is always the person making sixty calls a day. If logging a call takes longer than making one, the data will be wrong by the end of the week.",
    "problems": [
      "Leads are scattered across WhatsApp, Excel sheets and notebooks, and follow-ups get missed.",
      "Per-user pricing on Salesforce, Zoho or HubSpot is growing faster than your team.",
      "Field agents and telecallers need a simple mobile app, not a complex desktop tool."
    ],
    "deliverables": [
      {
        "icon": "filter_alt",
        "title": "Lead & pipeline management",
        "desc": "Capture leads from forms, ads and calls; move them through custom stages."
      },
      {
        "icon": "call",
        "title": "Telecaller & field-agent apps",
        "desc": "Mobile apps with call logging, visit check-ins and daily targets."
      },
      {
        "icon": "manage_accounts",
        "title": "Role-based access",
        "desc": "Admin, manager and agent roles with row-level data security."
      },
      {
        "icon": "alarm",
        "title": "Follow-up reminders",
        "desc": "Automated push, email and WhatsApp reminders so no lead goes cold."
      },
      {
        "icon": "monitoring",
        "title": "Reports & dashboards",
        "desc": "Conversion funnels, team performance and revenue forecasts in real time."
      },
      {
        "icon": "hub",
        "title": "Integrations",
        "desc": "Connect website forms, Meta/Google lead ads, payment gateways and email."
      }
    ],
    "techStack": [
      "React Native",
      "Flutter",
      "Next.js",
      "Node.js",
      "Supabase",
      "PostgreSQL",
      "Firebase"
    ],
    "relatedProjects": [
      "hrms-crm",
      "tmconnect"
    ],
    "faqs": [
      {
        "q": "When does a custom CRM make sense?",
        "a": "When your team already avoids the CRM you pay for, when per-seat fees keep rising, or when field staff need a simple phone app. If a standard sales pipeline is enough, Zoho or HubSpot will be cheaper and I will tell you that."
      },
      {
        "q": "Can you build a CRM app for telecallers?",
        "a": "Yes. I built TMConnect, a CRM and calling app for TruckMitr’s telecallers and field agents, with separate dashboards by role. A calling screen needs a queue, one-tap outcomes and automatic follow-up dates more than it needs extra fields."
      },
      {
        "q": "Can you move our data from Excel or another CRM?",
        "a": "Yes. Send a sample export first. I check for duplicate numbers, missing owners and mixed-up stages, then run a trial import that you approve before the final one."
      },
      {
        "q": "Can the CRM send WhatsApp messages?",
        "a": "Yes, through an official WhatsApp Business provider. You need an approved business account and message templates, and the provider charges for messages separately."
      }
    ],
    "buyerSections": [
      {
        "heading": "Sit with the person who enters the data",
        "text": "Managers describe the report they want. Callers describe the work that produces it. I start with the callers: what they open first, what they write on paper and what they skip when they are busy. The lead stages come from that, along with short written definitions so two people mark the same lead the same way."
      },
      {
        "heading": "What moves the price of a custom CRM",
        "text": "The number of roles, the lead sources to connect and whether you need a mobile app as well as a web dashboard. Call recording, WhatsApp messaging and telephony come from outside providers with their own charges, so I keep them separate from the build cost."
      }
    ],
    "comparison": {
      "headers": [
        "Scope option",
        "What we define",
        "Quote depends on"
      ],
      "rows": [
        [
          "Configure existing CRM",
          "Standard sales stages and existing integrations",
          "Available plans, limitations and configuration effort"
        ],
        [
          "Custom CRM first release",
          "One sales workflow and role-based access",
          "Lead sources, assignment and reporting rules"
        ],
        [
          "Field sales companion",
          "Mobile visits, offline capture and office sync",
          "Device permissions, conflicts and source CRM APIs"
        ]
      ],
      "caption": ""
    },
    "cta": "Send your sales workflow",
    "relatedGuides": [
      "freelance-software-development-cost",
      "plan-custom-software-project"
    ]
  },
  {
    "slug": "erp-development",
    "name": "Custom ERP Development",
    "shortName": "ERP Systems",
    "icon": "account_tree",
    "headline": "Stock, purchasing, billing and people in one system, rolled out one module at a time.",
    "metaTitle": "Custom ERP Developer for Small Business | Gagan Shukla",
    "metaDescription": "Custom ERP software for growing businesses: inventory, purchase, billing, approvals and live reports, delivered one module at a time without stopping work.",
    "keywords": [
      "Custom ERP Development",
      "ERP Software for SME",
      "ERP Developer India",
      "Inventory Management Software",
      "Billing Software Development",
      "Business Management Software"
    ],
    "intro": "I build custom ERP modules for growing businesses that have outgrown spreadsheets but do not need a giant system. We replace the most painful part first, often stock or purchasing, run it beside the old method until the numbers agree, and only then move on to billing, approvals and reports.",
    "problems": [
      "Stock, orders and billing live in different tools, so nobody trusts the numbers.",
      "Generic ERPs are expensive, bloated and take months to configure.",
      "Owners want live business reports on their phone, not at month-end."
    ],
    "deliverables": [
      {
        "icon": "inventory_2",
        "title": "Inventory & warehouse",
        "desc": "Stock levels, batches, low-stock alerts and multi-location tracking."
      },
      {
        "icon": "receipt_long",
        "title": "Sales, purchase & billing",
        "desc": "Quotations, orders, invoices and GST-ready billing workflows."
      },
      {
        "icon": "groups",
        "title": "HR & payroll module",
        "desc": "Attendance, leave and payroll, built on my production HRMS experience."
      },
      {
        "icon": "query_stats",
        "title": "Live reports",
        "desc": "Sales, stock and cash-flow dashboards on web and mobile."
      },
      {
        "icon": "lock_person",
        "title": "Granular permissions",
        "desc": "Department-level roles and audit trails for every change."
      },
      {
        "icon": "extension",
        "title": "Modular rollout",
        "desc": "Launch one module first, then add more as your team adopts it."
      }
    ],
    "techStack": [
      "Next.js",
      "React Native",
      "Node.js",
      "Django",
      "PostgreSQL",
      "Supabase",
      "Docker",
      "AWS"
    ],
    "relatedProjects": [
      "hrms-crm",
      "hashkart",
      "truckmitr"
    ],
    "faqs": [
      {
        "q": "Should a small business build a custom ERP?",
        "a": "Only when ready-made software does not fit how you buy, make or sell. For standard accounting and billing, a packaged product is usually the right choice. Custom work pays off in the steps that make your business different."
      },
      {
        "q": "Which ERP module should we build first?",
        "a": "The one that causes the most daily arguments, usually inventory or purchasing. It shows results quickly, and it gives billing and reporting modules reliable numbers to build on."
      },
      {
        "q": "Can a custom ERP work alongside Tally?",
        "a": "Often, yes. Operations can run in the custom system while vouchers are exported or synced for accounting. The method depends on your version and setup, so I check that before quoting."
      },
      {
        "q": "How do we switch without stopping work?",
        "a": "Run both for a short period. Staff enter the same transactions in the old and new systems until the reports match, then the old one becomes read-only. It is extra effort for a few weeks and prevents most disasters."
      }
    ],
    "buyerSections": [
      {
        "heading": "Find where the numbers disagree",
        "text": "Almost every ERP project starts because two people have two different answers for the same thing. I look for that point: the stock sheet against the shelf, or the purchase order against the invoice. Fixing it needs one agreed source, a clear owner and a record of every correction, before any screen is designed."
      },
      {
        "heading": "What moves the price of an ERP",
        "text": "The number of modules, the approval levels inside each one and the condition of your existing data. Tax and accounting rules should be confirmed by your accountant and are often better handled by connecting to the software they already use than by rebuilding it."
      }
    ],
    "comparison": {
      "headers": [
        "Scope option",
        "What we define",
        "Quote depends on"
      ],
      "rows": [
        [
          "Operations module",
          "One stock or purchasing workflow",
          "Units, locations, permissions and approval rules"
        ],
        [
          "Connected ERP modules",
          "Shared records across agreed departments",
          "Finance system boundaries and reconciliation"
        ],
        [
          "ERP migration",
          "Import and validation of existing records",
          "Export format, duplicate handling and opening balances"
        ]
      ],
      "caption": ""
    },
    "cta": "Send your operations brief",
    "relatedGuides": [
      "e-way-bill-transport-app",
      "plan-custom-software-project",
      "freelance-software-development-cost"
    ]
  },
  {
    "slug": "hrms-software-development",
    "name": "HRMS & Attendance App Development",
    "shortName": "HRMS & Payroll",
    "icon": "badge",
    "headline": "Attendance, leave and payroll inputs from every site, without the month-end chase.",
    "metaTitle": "HRMS & Attendance App Developer | Gagan Shukla",
    "metaDescription": "HRMS and attendance app development for multi-site and field teams: check-in, leave approvals, employee records and clean payroll inputs every month.",
    "keywords": [
      "HRMS Software Development",
      "Payroll Software Development",
      "Attendance App Development",
      "Leave Management System",
      "Employee Management App",
      "Custom HR Software India"
    ],
    "intro": "I build HR apps for companies whose staff are not sitting at a desk: site teams, drivers, shop staff and field agents. Employees mark attendance and ask for leave on their phone, managers approve it on theirs, and whoever runs payroll gets one clean sheet at the end of the month.",
    "problems": [
      "Attendance and leave are tracked on paper or spreadsheets and payroll takes days.",
      "Mismatches between attendance and salary create disputes every month.",
      "Employees have no self-service app for payslips, leave or announcements."
    ],
    "deliverables": [
      {
        "icon": "fingerprint",
        "title": "Mobile attendance",
        "desc": "Geo-fenced check-in/out with selfie or location verification."
      },
      {
        "icon": "event_busy",
        "title": "Leave management",
        "desc": "Custom leave policies, approvals and balances."
      },
      {
        "icon": "account_balance_wallet",
        "title": "Automated payroll",
        "desc": "Payroll calculated directly from attendance, with payslip generation."
      },
      {
        "icon": "person",
        "title": "Employee self-service",
        "desc": "Payslips, documents, holidays and announcements in one app."
      },
      {
        "icon": "notifications",
        "title": "Notifications",
        "desc": "Push alerts for approvals, reminders and company updates."
      },
      {
        "icon": "insights",
        "title": "HR analytics",
        "desc": "Headcount, attendance trends and payroll cost reports."
      }
    ],
    "techStack": [
      "React Native",
      "Node.js",
      "Supabase",
      "PostgreSQL",
      "Firebase Auth",
      "Redux Toolkit"
    ],
    "relatedProjects": [
      "hrms-crm"
    ],
    "faqs": [
      {
        "q": "Can employees mark attendance from their own phones?",
        "a": "Yes. The app can record time and location at check-in, limit it to approved sites and ask for a selfie if you need stronger proof. Tell staff clearly what is recorded and when tracking stops."
      },
      {
        "q": "Does it calculate salaries?",
        "a": "It can. Many companies start with attendance and leave, then export a verified sheet to the payroll tool they already use. Full salary calculation is worth adding once those inputs have been correct for a few months."
      },
      {
        "q": "Can it connect to a biometric machine?",
        "a": "Often, if the device can export records or offers an API. Send me the brand and model. Older machines sometimes only produce files, which still works with a daily import."
      },
      {
        "q": "What if an employee has no internet at the site?",
        "a": "The check-in is saved on the phone with its original time and uploaded later. Managers see that it arrived late, which discourages misuse without punishing people for poor coverage."
      }
    ],
    "buyerSections": [
      {
        "heading": "Write the attendance rules before the app",
        "text": "What counts as late? Who can correct a missed check-in, and until when? What happens on a weekly off that falls in the middle of leave? Most HR software fails on these questions, not on design. I collect the answers first and turn each one into a test, so payroll can trust the result."
      },
      {
        "heading": "What moves the price of an HRMS",
        "text": "The number of shifts, sites and leave policies matters more than the number of employees. Location or selfie check-in, biometric devices and salary calculation each add work. Statutory deductions must be confirmed by your payroll adviser, so I agree the formulas in writing before coding them."
      }
    ],
    "comparison": {
      "headers": [
        "Scope option",
        "What we define",
        "Quote depends on"
      ],
      "rows": [
        [
          "Attendance workflow",
          "Employee check-ins and manager review",
          "Device access, offline rules and location requirements"
        ],
        [
          "HR operations",
          "Employee records, leave and permissions",
          "Approval chains and export requirements"
        ],
        [
          "HRMS integration",
          "Connections to an existing payroll or HR tool",
          "Documented API, data boundaries and audit requirements"
        ]
      ],
      "caption": ""
    },
    "cta": "Send your HRMS brief",
    "relatedGuides": [
      "freelance-software-development-cost",
      "plan-custom-software-project"
    ]
  },
  {
    "slug": "ecommerce-development",
    "name": "E-commerce App & Website Development",
    "shortName": "E-commerce",
    "icon": "shopping_cart",
    "headline": "Shopping apps and stores where checkout, stock and refunds all agree with each other.",
    "metaTitle": "E-commerce App Developer | Gagan Shukla",
    "metaDescription": "E-commerce apps, online stores and multi-vendor marketplaces: catalogue, checkout, stock, seller payouts and refunds planned as one system from day one.",
    "keywords": [
      "E-commerce App Development",
      "E-commerce Website Development",
      "Multi Vendor Marketplace Development",
      "Shopping App Developer",
      "Razorpay Integration",
      "Flutter E-commerce App"
    ],
    "intro": "I build shopping apps, online stores and multi-vendor marketplaces. HashKart and GlowCart in my portfolio are both Flutter shopping apps. The screens customers see are the easy part. The work that decides whether a store survives is behind them: stock that is right, payments that reconcile and refunds that do not need a phone call.",
    "problems": [
      "Marketplace commissions and Shopify app fees are eating into your margins.",
      "Your current store is slow on mobile and loses customers at checkout.",
      "You need seller onboarding, commissions and order routing for a marketplace."
    ],
    "deliverables": [
      {
        "icon": "storefront",
        "title": "Catalogue & search",
        "desc": "Fast product listings, filters, variants and image galleries."
      },
      {
        "icon": "shopping_bag",
        "title": "Cart & checkout",
        "desc": "Razorpay, Stripe and UPI checkout with order tracking."
      },
      {
        "icon": "store",
        "title": "Multi-vendor marketplace",
        "desc": "Admin / Seller / Buyer roles, commissions and vendor dashboards."
      },
      {
        "icon": "local_shipping",
        "title": "Orders & delivery",
        "desc": "Order states, shipping integrations and customer notifications."
      },
      {
        "icon": "loyalty",
        "title": "Wishlist, coupons & reviews",
        "desc": "The retention features shoppers expect."
      },
      {
        "icon": "analytics",
        "title": "Sales analytics",
        "desc": "Revenue, best-sellers and inventory dashboards."
      }
    ],
    "techStack": [
      "Flutter",
      "React Native",
      "Next.js",
      "Node.js",
      "Django REST",
      "PostgreSQL",
      "MongoDB",
      "Razorpay",
      "Stripe"
    ],
    "relatedProjects": [
      "hashkart",
      "glowcart"
    ],
    "faqs": [
      {
        "q": "Should I use Shopify or build a custom store?",
        "a": "Use Shopify if you sell your own products with normal pricing and delivery. Build custom when you need seller accounts, unusual pricing, a mobile app with its own features or a tight link to your own systems."
      },
      {
        "q": "Can you build a multi-vendor marketplace?",
        "a": "Yes. HashKart, a project in my portfolio, is a multi-vendor shopping app. Settle seller approval, commission, payout timing and return costs before design begins, because they shape the whole database."
      },
      {
        "q": "Which payment gateways can you integrate?",
        "a": "Razorpay and Stripe are common choices, and others work if they provide a mobile SDK or web API. The account must be in your business name, and the gateway decides approval and fees."
      },
      {
        "q": "How do you stop two customers buying the last item?",
        "a": "The stock is reserved for a few minutes when checkout starts and confirmed only when the payment succeeds. If the payment fails or times out, the item is released automatically."
      }
    ],
    "buyerSections": [
      {
        "heading": "Follow one order until the money settles",
        "text": "Take a single order through payment, packing, delivery, a return and the refund. At each step I ask who acts, what the customer is told and what happens to the stock. A marketplace adds one more question: when does the seller get paid, and who carries the cost if the buyer sends the item back?"
      },
      {
        "heading": "What moves the price of a store",
        "text": "A single-brand store is far smaller than a marketplace with seller accounts, commissions and payouts. Product variants, delivery partners and discount rules add up quickly. If your needs are standard, Shopify may be the sensible choice, and I would sooner say that than build you a copy of it."
      }
    ],
    "comparison": {
      "headers": [
        "Scope option",
        "What we define",
        "Quote depends on"
      ],
      "rows": [
        [
          "Storefront",
          "Catalogue, product pages and checkout",
          "Catalogue source, payment provider and fulfilment"
        ],
        [
          "Shopping app",
          "Mobile shopping and order updates",
          "Customer accounts, notifications and backend APIs"
        ],
        [
          "Marketplace",
          "Multiple sellers and order responsibilities",
          "Settlement rules, commission and seller permissions"
        ]
      ],
      "caption": ""
    },
    "cta": "Send your commerce brief",
    "relatedGuides": [
      "freelance-software-development-cost",
      "plan-custom-software-project"
    ]
  },
  {
    "slug": "saas-mvp-development",
    "name": "SaaS & MVP Development",
    "shortName": "SaaS & MVPs",
    "icon": "rocket_launch",
    "headline": "The smallest version worth paying for, built so it does not have to be thrown away.",
    "metaTitle": "Freelance SaaS & MVP Developer | Gagan Shukla",
    "metaDescription": "Freelance SaaS and MVP developer for founders: accounts, roles, subscriptions and an admin panel, with a first release scoped to what users will pay for.",
    "keywords": [
      "MVP Development",
      "SaaS Development",
      "Startup App Developer",
      "Hire Full Stack Developer",
      "MVP Developer India",
      "Technical Co-founder for Hire"
    ],
    "intro": "I help founders turn an idea into a first version that real customers can use. That means accounts, roles, billing and one workflow done properly, on foundations that will carry the next version too. I will also push back on features that can wait, because a shorter first release teaches you more.",
    "problems": [
      "You have an idea and early interest, but no technical co-founder.",
      "Agencies quote six months and a six-figure budget for version one.",
      "Your prototype works in demos but falls over with real users."
    ],
    "deliverables": [
      {
        "icon": "bolt",
        "title": "Rapid MVP",
        "desc": "Core user journey live in weeks, with weekly demos."
      },
      {
        "icon": "key",
        "title": "Auth & user roles",
        "desc": "Email, Google and OTP login with role-based access."
      },
      {
        "icon": "credit_card",
        "title": "Subscriptions",
        "desc": "Recurring billing with Stripe or Razorpay subscriptions."
      },
      {
        "icon": "admin_panel_settings",
        "title": "Admin dashboard",
        "desc": "Manage users, content and metrics from day one."
      },
      {
        "icon": "insights",
        "title": "Product analytics",
        "desc": "Event tracking so you know what users actually do."
      },
      {
        "icon": "trending_up",
        "title": "Built to scale",
        "desc": "Clean architecture, CI/CD and a database designed for growth."
      }
    ],
    "techStack": [
      "Next.js",
      "React Native",
      "Flutter",
      "Node.js",
      "Supabase",
      "PostgreSQL",
      "Stripe",
      "Vercel",
      "Docker"
    ],
    "relatedProjects": [
      "aura",
      "hashkart",
      "truckmitr"
    ],
    "faqs": [
      {
        "q": "How small should an MVP be?",
        "a": "Small enough that you feel slightly uncomfortable, and complete enough that someone can finish a real task and pay for it. One type of user, one main workflow and a way to collect money is a good test."
      },
      {
        "q": "Can you add subscriptions and trials?",
        "a": "Yes. Plans, trials, upgrades and failed payments can run through a provider such as Stripe or Razorpay. Decide early what a customer loses access to when a payment fails, because it affects permissions everywhere."
      },
      {
        "q": "Will the MVP have to be rebuilt later?",
        "a": "It should not. I keep each customer’s data separate, use a standard database and avoid shortcuts in login and billing. Screens will change as you learn, and the foundation should stay."
      },
      {
        "q": "Can you work with a founder who is not technical?",
        "a": "Yes. You describe the customer and the problem, and I explain choices in plain language with their cost. You see a working build at each milestone, not a status report."
      }
    ],
    "buyerSections": [
      {
        "heading": "Choose the one job your product must do",
        "text": "Before any design, finish this sentence: a customer pays because they can now do what? Everything that supports the answer goes into the first release and the rest goes on a dated list. We also agree what you will measure after launch, so the second version is based on use and not on opinion."
      },
      {
        "heading": "What moves the price of an MVP",
        "text": "Separate customer accounts, team roles and subscription billing are the fixed base of most SaaS products. After that, the cost follows your core workflow. A web app alone is quicker than web and mobile together, so I usually suggest proving the idea in a browser unless your users are never at a desk."
      }
    ],
    "comparison": {
      "headers": [
        "Scope option",
        "What we define",
        "Quote depends on"
      ],
      "rows": [
        [
          "Validation release",
          "One customer workflow and account access",
          "What demonstrates value to the first customer"
        ],
        [
          "Paid SaaS MVP",
          "Tenant access, billing and administration",
          "Subscription rules, provider access and entitlements"
        ],
        [
          "Existing SaaS feature",
          "One improvement with acceptance checks",
          "Architecture, tenant boundaries and release process"
        ]
      ],
      "caption": ""
    },
    "cta": "Send your SaaS brief",
    "relatedGuides": [
      "freelance-software-development-cost",
      "plan-custom-software-project"
    ]
  },
  {
    "slug": "ai-chatbot-automation",
    "name": "AI Chatbot & Automation Development",
    "shortName": "AI & Automation",
    "icon": "smart_toy",
    "headline": "Chatbots that answer from your own documents and hand over when they should.",
    "metaTitle": "AI Chatbot Developer in India | Gagan Shukla",
    "metaDescription": "AI chatbot developer in India: website and in-app assistants that answer from your documents, capture enquiries and hand over to a person when unsure.",
    "keywords": [
      "AI Chatbot Development",
      "Website Chatbot",
      "LLM Integration",
      "Business Automation Services",
      "AI Integration Developer",
      "Workflow Automation"
    ],
    "intro": "I build chatbots and small automations that answer questions from your own material, collect enquiries and pass people to your team at the right moment. The assistant on this website is one I built. A good business bot is mostly careful limits: what it may say, what it must not guess and when to call a human.",
    "problems": [
      "Your team answers the same customer questions dozens of times a day.",
      "Website visitors leave without contacting you outside business hours.",
      "Manual data entry between tools wastes hours every week."
    ],
    "deliverables": [
      {
        "icon": "chat",
        "title": "Website & in-app chatbot",
        "desc": "An AI assistant that answers from your own content and FAQs."
      },
      {
        "icon": "person_add",
        "title": "Lead capture",
        "desc": "The bot qualifies visitors and sends hot leads to your CRM or inbox."
      },
      {
        "icon": "description",
        "title": "Document Q&A",
        "desc": "Let staff search manuals, policies and knowledge bases in plain language."
      },
      {
        "icon": "autorenew",
        "title": "Workflow automation",
        "desc": "Automate emails, reports, data syncs and approvals between tools."
      },
      {
        "icon": "shield",
        "title": "Safe & private",
        "desc": "Server-side API keys, rate limiting and no training on your private data."
      },
      {
        "icon": "integration_instructions",
        "title": "Any stack",
        "desc": "Integrates with Next.js, React Native, Flutter, Supabase Edge Functions or Node."
      }
    ],
    "techStack": [
      "LLM APIs",
      "Supabase Edge Functions",
      "Node.js",
      "Next.js",
      "PostgreSQL",
      "Python"
    ],
    "relatedProjects": [
      "hrms-crm",
      "aura"
    ],
    "faqs": [
      {
        "q": "How much does it cost to run an AI chatbot?",
        "a": "There are two costs: building it, and a monthly charge from the AI provider based on how much it is used. A quiet website bot usually costs little to run. I estimate it from your expected conversations and set a spending limit."
      },
      {
        "q": "How do you stop a chatbot from giving wrong answers?",
        "a": "It is told to answer only from material you approve and to say so when it does not know. I test it with questions it should refuse, log the conversations and hand uncertain cases to your team."
      },
      {
        "q": "Can the chatbot work on WhatsApp?",
        "a": "Yes, through an official WhatsApp Business provider. The same knowledge can serve your website and WhatsApp, though WhatsApp has its own approval steps and message charges."
      },
      {
        "q": "What else can be automated besides chat?",
        "a": "Repetitive steps with clear rules: sorting enquiries, filling a CRM from a form, sending reminders or preparing a daily summary. If a rule cannot be written in two sentences, it probably needs a person."
      }
    ],
    "buyerSections": [
      {
        "heading": "Begin with fifty real questions",
        "text": "Pull the last fifty questions from your inbox or WhatsApp. I sort them into three groups: the bot can answer, the bot should collect details, and a person must reply. That list becomes the test we run before launch and again after every change, so you can see whether the answers are getting better or worse."
      },
      {
        "heading": "What moves the price of a chatbot",
        "text": "A bot that answers from a set of documents is a small project. Letting it look up orders, book appointments or update your CRM takes more work, because every action needs permission checks. The AI model is billed by usage on your own account, and I estimate that monthly cost before you commit."
      }
    ],
    "comparison": {
      "headers": [
        "Scope option",
        "What we define",
        "Quote depends on"
      ],
      "rows": [
        [
          "Website assistant",
          "Answers from approved business information",
          "Content ownership, limits and human handover"
        ],
        [
          "Document assistant",
          "Search across agreed source documents",
          "Access permissions, updates and evaluation questions"
        ],
        [
          "Workflow automation",
          "A bounded action through existing tools",
          "API access, human approval and error recovery"
        ]
      ],
      "caption": ""
    },
    "cta": "Send your automation brief",
    "relatedGuides": [
      "ai-chatbot-cost",
      "plan-custom-software-project"
    ]
  }
];

export const getService = (slug) => servicesData.find((s) => s.slug === slug);
