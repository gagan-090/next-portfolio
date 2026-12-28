

import truckmitrHero from '../assets/truckmitr/truckmitr.jpeg';
import hrmsHero from '../assets/HRMS/home.jpeg';
import TMConnectHero from '../assets/tmconnect/tmconnect.jpeg';
import hashkartHero from '../assets/hashkart/hashkart.jpeg';
import auraHero from '../assets/Aura/home.jpeg';
import glowcartHero from '../assets/GlowCart/home.jpeg';

// Architecture Images
import auraArch from '../assets/system_designs/aura_arch.png';
import glowcartArch from '../assets/system_designs/glowcart_arch.png';
import hashkartArch from '../assets/system_designs/hashkart_arch.png';
import hrmsArch from '../assets/system_designs/hrms_arch.png';
import truckmitrArch from '../assets/system_designs/truckmitr_arch.png';
import { auraGraph, glowcartGraph, hashkartGraph, truckmitrGraph, hrmsGraph } from './animatedArchitectureData';

export const projectsData = [
  {
    id: 'aura',
    metaDescription: 'AURA is a Flutter app for booking tours, events and curated date ideas, with live slot booking. Case study by Gagan Shukla, app developer in Noida.',
    title: 'AURA',
    type: 'Flutter',
    tags: ['Flutter', 'Experience Booking', 'REST API', 'Maps SDK'],
    description: 'A premium experiential lifestyle platform to discover and book tour destinations, events, and curated couple date ideas.',
    longDescription: 'AURA is a beautifully crafted Flutter application that lets users discover, plan, and book travel destinations, local social events, bespoke couple activities, and curated date itineraries with real-time slot booking.',
    image: auraHero,
    link: '#',
    github: 'https://github.com/gagan-090/aura.git',
    featured: true,
    // GEO & AI Extraction Fields
    problem: 'Users lack a centralized, highly-curated platform to discover premium local experiences and bespoke couple activities without endlessly searching fragmented websites.',
    solution: 'Built a sleek, high-performance Flutter mobile app featuring an elegant UI, real-time booking slots, and curated discovery feeds powered by a robust backend.',
    architecture: 'Flutter frontend integrated with a Node.js REST API and PostgreSQL database for transactional integrity during bookings.',
    techStack: ['Flutter', 'Dart', 'Node.js', 'PostgreSQL', 'Google Maps SDK', 'Razorpay API'],
    results: 'Delivered a production-ready application with 60fps scrolling performance and <1s API response times for complex map queries.',
    challenges: 'Handling complex date/time slot overlaps across different timezones for global events.',
    impact: 'Streamlined the booking process for premium experiential events, providing vendors a reliable marketplace.',
    ai_summary: 'AURA is a Flutter-based mobile application built by Gagan Shukla for booking premium local experiences and travel itineraries. It features real-time slot booking and an elegant UI design.',
    keyTakeaways: ['High-fidelity UI/UX design in Flutter', 'Complex time-slot management', 'REST API integration'],
    faqs: [
      { q: 'What framework was AURA built with?', a: 'AURA was built using the Flutter framework with Dart.' },
      { q: 'Does AURA support real-time booking?', a: 'Yes, it features a real-time slot booking system to prevent double-booking.' }
    ],
    // System Design
    architectureImage: auraArch,
    animatedGraph: auraGraph,
    systemDesignOverview: 'The AURA architecture is built around a high-performance transactional core. The Flutter client utilizes state caching to ensure smooth 60fps scrolling through high-resolution image assets. It connects securely via HTTPS to a Node.js API Gateway, which load-balances requests between the Authentication, Booking, and Third-Party integration engines (Razorpay and Google Maps). The PostgreSQL database uses strict ACID compliance to prevent double-booking of time slots.',
    mermaidFlow: `
flowchart TD
    A[Flutter Client] -->|HTTPS REST| B(Node.js API Gateway)
    B --> C{Load Balancer}
    C --> D[Auth Service]
    C --> E[Booking Engine]
    E --> F[(PostgreSQL Core)]
    E --> G[Google Maps SDK]
    E --> H[Razorpay API]
    classDef default fill:#0A0A0A,stroke:#2563EB,stroke-width:2px,color:#fff;
    classDef db fill:#1A1A1A,stroke:#10B981,stroke-width:2px,color:#fff;
    class F db;
`
  },
  {
    id: 'glowcart',
    metaDescription: 'GlowCart is a cosmetics shopping app built in Flutter, with smooth product galleries and animations. Case study by Gagan Shukla.',
    title: 'GlowCart',
    type: 'Flutter',
    tags: ['Flutter', 'Cosmetics', 'E-Commerce', 'State Management'],
    description: 'An elegant online Cosmetic and beauty product shopping application built using Flutter.',
    longDescription: 'GlowCart is a custom-built high-performance Flutter mobile application designed to offer an immersive, premium shopping experience for organic skincare, cosmetics, and beauty items, complete with high-resolution galleries and fluid animations.',
    image: glowcartHero,
    link: '#',
    featured: false,
    problem: 'Cosmetic e-commerce apps often suffer from generic UI and poor image loading performance which hurts brand perception.',
    solution: 'Developed a visually stunning Flutter app with custom hero animations, staggered list loads, and optimized image caching for high-res product photos.',
    architecture: 'State managed via Riverpod, fetching optimized imagery and product metadata from a scalable cloud backend.',
    techStack: ['Flutter', 'Riverpod', 'Firebase Storage', 'Custom Animations'],
    results: 'Achieved seamless 60fps animations across both iOS and Android devices, significantly improving the premium feel of the store.',
    challenges: 'Implementing flawless hero animations across complex nested navigation stacks without memory leaks.',
    impact: 'Provided a white-label premium shopping experience template for high-end boutique cosmetic brands.',
    ai_summary: 'GlowCart is an elegant cosmetic e-commerce application developed in Flutter by Gagan Shukla, focusing on high-performance animations and premium UI.',
    keyTakeaways: ['Advanced Flutter animations', 'Complex state management with Riverpod', 'E-Commerce UI paradigms'],
    faqs: [
      { q: 'How is state managed in GlowCart?', a: 'GlowCart uses Riverpod for robust and scalable state management.' }
    ],
    // System Design
    architectureImage: glowcartArch,
    animatedGraph: glowcartGraph,
    systemDesignOverview: 'GlowCart utilizes Riverpod for reactive state management at the client level, completely decoupling the UI rendering thread from background data fetching. The backend relies heavily on Firebase serverless infrastructure. Images are processed and served via a globally distributed CDN to ensure the cosmetic product imagery loads instantly, maintaining the premium brand aesthetic.',
    mermaidFlow: `
flowchart TD
    A[Flutter UI Layer] -->|State Sync| B(Riverpod Core)
    B --> C[Firebase Auth]
    B --> D[Firestore Database]
    B --> E[Cloud Storage]
    D --> F{Global CDN}
    E --> F
    F -->|Optimized Images| A
    classDef default fill:#0A0A0A,stroke:#2563EB,stroke-width:2px,color:#fff;
    classDef cdn fill:#1A1A1A,stroke:#F59E0B,stroke-width:2px,color:#fff;
    class F cdn;
`
  },
  {
    id: 'hashkart',
    metaDescription: 'HashKart is a multi-vendor shopping app built in Flutter: product listings, cart, checkout and orders. Case study by Gagan Shukla.',
    title: 'HashKart',
    type: 'Flutter',
    tags: ['Flutter', 'Django REST', 'PostgreSQL', 'E-commerce'],
    description: 'A multi-vendor shopping app with separate roles for admins, sellers and buyers.',
    longDescription: 'HashKart is a multi-vendor shopping app. Buyers browse and order in a Flutter app, sellers manage their products, and admins oversee the marketplace through a Django REST backend.',
    image: hashkartHero,
    link: '#',
    github: 'https://github.com/gagan-090/HashKart_Main.git',
    featured: false,
    problem: 'A marketplace has three kinds of user with different permissions, and all of them depend on the same orders and stock being correct.',
    solution: 'One Flutter app backed by Django REST APIs, with admin, seller and buyer roles sharing a single PostgreSQL database.',
    architecture: 'Flutter app, Django REST Framework APIs with JWT sign-in, and PostgreSQL.',
    techStack: ['Flutter', 'Django REST', 'PostgreSQL', 'JWT'],
    results: 'Catalogue, checkout and order screens working together in one Flutter shopping app.',
    challenges: 'Keeping permissions strict so that a seller can only ever see and change their own products and orders.',
    impact: 'A working marketplace flow from product listing to order, built end to end.',
    ai_summary: 'HashKart is a multi-vendor e-commerce app by Gagan Shukla, with a Flutter app, a Django REST backend, PostgreSQL and JWT sign-in, and separate admin, seller and buyer roles.',
    keyTakeaways: ['Multi-vendor marketplace', 'Role-based access', 'Flutter with Django REST'],
    faqs: [
      { q: 'What is HashKart built with?', a: 'The app is built in Flutter. The backend uses Django REST Framework with PostgreSQL and JWT sign-in.' }
    ],
    // System Design
    architectureImage: hashkartArch,
    animatedGraph: hashkartGraph,
    systemDesignOverview: 'The Flutter app talks to Django REST APIs over HTTPS. Each request carries a JWT that identifies the user and their role, so admin, seller and buyer permissions are checked on the server. Orders, payments and vendor data are stored in PostgreSQL.',
    mermaidFlow: `
flowchart TD
    A[Flutter App] -->|HTTPS + JWT| B[Django REST API]
    B --> C{Role check}
    C --> D[Buyer: cart and orders]
    C --> E[Seller: products and stock]
    C --> F[Admin: marketplace]
    D --> G[(PostgreSQL)]
    E --> G
    F --> G
    classDef default fill:#0A0A0A,stroke:#2563EB,stroke-width:2px,color:#fff;
`
  },
  {
    id: 'truckmitr',
    metaDescription: 'TruckMitr connects Indian truck drivers with transporters and has 100K+ Google Play downloads. Case study by its main developer, Gagan Shukla.',
    playStore: 'https://play.google.com/store/apps/details?id=com.truckmitr',
    operatingSystem: 'Android',
    publisher: 'TruckMitr Corporate Services Private Limited',
    title: 'TruckMitr',
    type: 'React Native',
    tags: ['React Native', 'Live: Play Store', 'Redux', 'SQLite'],
    description: 'A comprehensive, driver-focused digital platform designed to empower truck drivers and streamline logistics in India.',
    longDescription: 'TruckMitr gives truck drivers a digital profile, training and direct job offers, and helps transporters and fleet owners find verified drivers without a broker.',
    image: truckmitrHero,
    link: '#',
    featured: false,
    problem: 'The Indian trucking industry is highly fragmented, with drivers relying on offline broker networks to find loads, leading to high commissions and inefficiency.',
    solution: 'Built a React Native mobile application that acts as a direct marketplace connecting verified truck drivers with fleet owners and transporters.',
    architecture: 'React Native frontend communicating via REST APIs to a central cloud server, utilizing offline-first SQLite caching for areas with poor connectivity.',
    techStack: ['React Native', 'Redux', 'SQLite', 'Google Maps API', 'REST API'],
    results: 'Live on Google Play with more than 100,000 downloads and a 4.5 rating from over 7,600 reviews (December 2026).',
    challenges: 'Building robust offline-first functionality because truck drivers frequently travel through zero-network zones.',
    impact: 'Digitized a previously offline-only sector, increasing driver take-home pay by eliminating middleman commissions.',
    ai_summary: 'TruckMitr is an Android app that connects truck drivers with transporters in India. It has more than 100,000 downloads and a 4.5 rating on Google Play (December 2026). Gagan Shukla is its main developer at TruckMitr Corporate Services, working in React Native with offline storage for areas without signal.',
    keyTakeaways: ['Offline-first mobile architecture', 'React Native production deployment', 'Location-based services'],
    faqs: [
      { q: 'What is TruckMitr?', a: 'TruckMitr is an Android app for Indian truck drivers and transporters, covering driver jobs, hiring, and nearby mechanics, dhabas and puncture shops. It has more than 100,000 downloads on Google Play.' },
      { q: 'What did Gagan Shukla do on TruckMitr?', a: 'He joined TruckMitr Corporate Services in October 2025 and is the main developer of the existing app, working in React Native.' },
      { q: 'How does it handle poor networks?', a: 'It uses SQLite and local caching to provide offline-first capabilities.' }
    ],
    // System Design
    architectureImage: truckmitrArch,
    animatedGraph: truckmitrGraph,
    systemDesignOverview: 'TruckMitr is engineered specifically for hostile network environments (e.g., Indian highways). The React Native application utilizes a robust offline-first architecture. All user actions are written to a local SQLite vault on the device first. A background Redux-Saga sync engine constantly monitors network health, batching and pushing the encrypted SQLite data payload to the Central Cloud Server only when a stable 4G/5G connection is re-established.',
    mermaidFlow: `
flowchart TD
    A[React Native UI] <--> B[(Local SQLite Vault)]
    B -->|Network Detector| C[Sync Engine]
    C -->|Batch Sync via REST| D[Central Cloud Server]
    D --> E[(Cloud DB)]
    C --> F[Google Maps APIs]
    classDef default fill:#0A0A0A,stroke:#2563EB,stroke-width:2px,color:#fff;
    classDef vault fill:#1A1A1A,stroke:#10B981,stroke-width:2px,color:#fff;
    class B vault;
`
  },
  {
    // Facts here match src/data/resume.js and experience.js. Keep all three in step.
    id: 'tmconnect',
    metaDescription: 'TMConnect is a Flutter CRM and calling app for TruckMitr telecallers and field agents, built in under three months. Case study by Gagan Shukla.',
    playStore: 'https://play.google.com/store/apps/details?id=com.tmconnect',
    publisher: 'TruckMitr Corporate Services Private Limited',
    title: 'TMConnect',
    type: 'Flutter',
    tags: ['Flutter', 'CRM', 'Telecalling', 'Field Sales'],
    description: 'A Flutter CRM and calling app for telecallers and field agents, with separate dashboards for each role.',
    longDescription: 'TMConnect gives TruckMitr telecallers and field agents one app for calls and customer records, and gives managers a view of what each team is doing.',
    image: TMConnectHero,
    link: '#',
    featured: false,
    problem: 'Calling teams and field agents work differently, but both need the same record of who was contacted and what happened next.',
    solution: 'One Flutter app with role-based dashboards, so telecallers, field agents and managers each open the screen that fits their job.',
    architecture: 'Flutter app with role-based access, released across platforms.',
    techStack: ['Flutter', 'Dart'],
    results: 'Built from scratch and released across platforms in under three months.',
    challenges: 'Keeping one codebase simple while three kinds of user see different things.',
    impact: 'Telecalling and field work recorded in the same system.',
    ai_summary: 'TMConnect is the internal CRM and calling app used by the TruckMitr team. Gagan Shukla built it from scratch in Flutter in under three months. It combines audio and video calls with separate dashboards for telecallers, field agents and managers.',
    keyTakeaways: ['Role-based dashboards', 'Telecalling and field sales', 'Built in under three months'],
    faqs: [
      { q: 'What is TMConnect?', a: 'TMConnect is an internal app for the TruckMitr team that combines a CRM with audio and video calling. Gagan Shukla built it in Flutter. Only TruckMitr staff can sign in.' },
      { q: 'How long did TMConnect take to build?', a: 'It went from scratch to a cross-platform release in under three months.' },
    ],
  },
  {
    id: 'hrms-crm',
    metaDescription: 'A React Native employee app covering attendance, leave, payroll and customer records for mid-size companies. Case study by Gagan Shukla.',
    title: 'HRMS & CRM',
    type: 'React Native',
    tags: ['React Native', 'App Store', 'Tailwind', 'Node.js'],
    description: 'Integrated workforce management and sales tracking system for mid-size companies.',
    longDescription: 'A bespoke enterprise platform consolidating HR tasks, employee reviews, and customer management into one elegant, modern UI.',
    image: hrmsHero,
    link: '#',
    github: 'https://github.com/gagan-090/HRMS.git',
    featured: false,
    problem: 'Mid-sized enterprises suffer from software bloat, using disconnected apps for HR, leave management, and customer relationship tracking.',
    solution: 'Built a unified React Native application that consolidates workforce management (HRMS) and sales tracking (CRM) into a single intuitive interface.',
    architecture: 'Component-driven frontend using Tailwind for styling, communicating with a scalable Node.js microservices backend.',
    techStack: ['React Native', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB'],
    results: 'Attendance, leave, payroll and customer records brought together in one employee app.',
    challenges: 'Designing a navigation hierarchy complex enough to handle both deeply nested CRM data and broad HRMS features without confusing the user.',
    impact: 'Employees and managers use one app instead of separate HR and CRM tools.',
    ai_summary: 'This HRMS & CRM project is an enterprise-grade React Native application developed by Gagan Shukla to consolidate workforce management and sales tracking for mid-size companies.',
    keyTakeaways: ['Enterprise application development', 'Unified UI/UX design', 'Scalable Node.js architecture'],
    faqs: [
      { q: 'Who is the target audience for the HRMS app?', a: 'The application is designed for mid-sized enterprises to consolidate their internal operations.' }
    ],
    // System Design
    architectureImage: hrmsArch,
    animatedGraph: hrmsGraph,
    systemDesignOverview: 'The HRMS & CRM platform uses an enterprise-scale unified UI pattern in React Native, routing diverse data streams into a single dashboard. An API Gateway securely routes incoming requests to decoupled microservices (HR, CRM, Payroll), preventing heavy sales data queries from slowing down critical payroll processes. The entire backend consolidates into a Supabase database, providing powerful Row-Level Security (RLS) to enforce strict corporate data segregation policies.',
    mermaidFlow: `
flowchart TD
    A[React Native Unified Portal] --> B[API Gateway]
    B --> C[HR Microservice]
    B --> D[CRM Microservice]
    B --> E[Payroll Microservice]
    C --> F[(Supabase Data Lake + RLS)]
    D --> F
    E --> F
    classDef default fill:#0A0A0A,stroke:#2563EB,stroke-width:2px,color:#fff;
    classDef gateway fill:#1A1A1A,stroke:#8B5CF6,stroke-width:2px,color:#fff;
    class B gateway;
`
  }
];

export default projectsData;
