import type { Project } from "~/types";

export const projectsData: Record<string, Project> = {
	"the-cape-farms": {
		title: "The Cape Farms",
		description:
			"Direct-to-consumer and B2B agricultural e-commerce marketplace with an isolated internal operations admin console.",
		image: "capefarms",
		technologies: [
			"Next.js",
			"React",
			"TypeScript",
			"Tailwind CSS",
			"Supabase",
			"Paystack",
			"Zustand",
		],
		category: ["Web App", "Fullstack"],
		duration: "N/A",
		teamSize: "1",
		role: "Fullstack Engineer",
		liveUrl: "https://thecapefarms.org",
		githubUrl: "",
		overview:
			"The Cape Farms is a fullstack farm-to-doorstep e-commerce platform and internal operations console built for an agricultural estate in Igede-Ekiti, Ekiti State, Nigeria. It sells produce raised and processed across six core estate farm units (Poultry, Fishery, Piggery, Snailery, Livestock Ranch, and Produce & Inputs) alongside commercial farm services like cold-room storage, veterinary-supervised meat processing, guided tours, and wholesale bulk supply. The platform pairs a public storefront with a strictly isolated /admin operations console, Paystack NGN checkout with integer Kobo precision and HMAC SHA-512 webhook verification, and server-rendered PDF invoices and official receipts.",
		subProjects: [
			{
				name: "The Cape Farms Storefront",
				type: "Web App (Next.js App Router)",
				description:
					"Public D2C and B2B marketplace featuring catalog browsing across 6 farm units, persisted Zustand cart, delivery zone pricing, Paystack checkout, and downloadable PDF invoices/receipts.",
				image: "capefarms",
			},
			{
				name: "The Cape Farms Admin Console",
				type: "Internal Operations Console",
				description:
					"Strictly isolated /admin operations console (returns 404 to unauthenticated or non-admin users) for managing catalog inventory, orders, invoices, and estate operations.",
				image: "capefarms",
			},
		],
		features: [
			"Direct-to-consumer & B2B catalog across 6 estate farm units and 4 commercial services",
			"Strictly isolated /admin operations console with zero public links and 404 cloaking",
			"Paystack NGN payments with integer Kobo precision & HMAC SHA-512 webhook verification",
			"Server-rendered PDF invoices (/api/invoices/[id]/pdf) and official receipts",
			"Supabase PostgreSQL with Row Level Security (RLS) and Auth",
			"Resend transactional email notifications",
			"Flat high-contrast Tailwind CSS v4 design system with persisted Zustand cart",
			"Vitest unit/integration suite and production zero-mock bundle verification",
		],
		implementation:
			"Architected as a fullstack Next.js 16 (App Router) + React 19 + TypeScript application backed by Supabase (PostgreSQL, Auth, and Row Level Security). State and server caching are handled with Zustand and TanStack Query v5, forms with React Hook Form + Zod v4, and transactional PDFs with @react-pdf/renderer. Built with an automatic development Mock Mode fallback and a custom build gate (check:no-mocks) to guarantee zero mock leakage in production bundles.",
		challenges:
			"Ensuring strict security isolation for the internal /admin console within a single Next.js deployment so unauthorized requests receive a true 404 without leaking admin route existence, while maintaining exact integer Kobo currency arithmetic and idempotent Paystack webhook handling.",
		techStack: [
			{
				name: "Frontend",
				items: [
					"Next.js 16",
					"React 19",
					"TypeScript",
					"Tailwind CSS v4",
					"Zustand",
					"TanStack Query v5",
					"React Hook Form",
					"Zod v4",
					"Base UI",
					"Motion",
				],
			},
			{
				name: "Backend & Services",
				items: [
					"Supabase (PostgreSQL & Auth)",
					"Row Level Security (RLS)",
					"Paystack API & Webhooks",
					"@react-pdf/renderer",
					"Resend",
				],
			},
			{
				name: "Testing & Tooling",
				items: ["Vitest", "ESLint", "Vercel"],
			},
		],
		allowIframe: false,
	},

	farmx: {
		title: "FarmX",
		description:
			"Agritech marketplace and real-time logistics ecosystem spanning Next.js web portals and dual React Native mobile apps.",
		image: "farmx",
		technologies: [
			"Next.js",
			"React Native",
			"Expo",
			"TypeScript",
			"Firebase",
			"TanStack Query",
			"Paystack",
		],
		category: ["Web App", "Mobile App"],
		duration: "N/A",
		teamSize: "5+",
		role: "Frontend & Mobile Engineer",
		liveUrl: "https://usefarmx.com",
		githubUrl: "",
		overview:
			"FarmX (usefarmx.com) is an agricultural technology marketplace and logistics ecosystem based in Lagos, Nigeria, connecting farmers, suppliers, aggregators, and buyers directly to streamline the agricultural supply chain and cut post-harvest losses. The ecosystem comprises the main web marketplace and trackers web portal built with Next.js, alongside two dedicated React Native (Expo) mobile apps: the primary FarmX Marketplace app for buyers/sellers and the FarmX Trackers app for delivery drivers and fleet partners handling farm-to-market fulfillment.",
		subProjects: [
			{
				name: "FarmX Web App",
				type: "Web App (Next.js)",
				description:
					"Primary web marketplace and admin dashboard connecting farmers, aggregators, and buyers with product listings, order management, and escrow-backed checkout.",
				image: "farmx",
			},
			{
				name: "FarmX Trackers Portal",
				type: "Web Portal (Next.js)",
				description:
					"Logistics and fleet management portal for coordinating farm-to-market deliveries, monitoring active shipments, and managing tracker partners.",
				image: "farmx",
			},
			{
				name: "FarmX Mobile App",
				type: "Mobile App (React Native / Expo)",
				description:
					"Cross-platform iOS & Android marketplace application with Paystack checkout, interactive maps, location services, push notifications, and real-time order updates.",
				image: "farmx",
			},
			{
				name: "FarmX Trackers App",
				type: "Mobile App (React Native / Expo)",
				description:
					"Dedicated React Native + NativeWind app for logistics drivers and riders to accept delivery jobs, track routes via GPS, confirm drop-offs, and monitor delivery earnings.",
				image: "farmx",
			},
		],
		features: [
			"Direct farm-to-buyer agricultural marketplace with escrow-backed Paystack payments",
			"Real-time shipment tracking, GPS location updates, and route coordination",
			"Dedicated React Native marketplace app and separate Trackers logistics app",
			"Driver job dispatch, digital delivery confirmation, and earnings dashboards",
			"Firebase Authentication, Firestore real-time sync, and security rules testing",
			"Push notifications via Expo Notifications and Resend transactional emails",
		],
		implementation:
			"Built across a multi-app architecture sharing Firebase (Auth & Firestore) and REST services. The web marketplace and trackers portal use Next.js and TypeScript; both mobile apps run on React Native 0.81 + Expo 54 with React Navigation, TanStack Query, NativeWind, Expo Location, React Native Maps, and Paystack WebView integration. Firestore security rules are verified with automated emulator tests.",
		challenges:
			"Synchronizing real-time order state and GPS delivery status reliably across four client surfaces (web marketplace, trackers portal, buyer mobile app, and driver mobile app) while maintaining smooth mobile UX under intermittent network conditions.",
		techStack: [
			{
				name: "Web",
				items: [
					"Next.js",
					"React",
					"TypeScript",
					"Tailwind CSS",
					"TanStack Query",
					"Docker",
				],
			},
			{
				name: "Mobile",
				items: [
					"React Native",
					"Expo",
					"NativeWind",
					"React Navigation",
					"React Native Maps",
					"Expo Location",
					"Expo Notifications",
					"Paystack WebView",
				],
			},
			{
				name: "Backend & Cloud",
				items: ["Firebase", "Firestore", "Resend", "GitHub Actions"],
			},
		],
		allowIframe: false,
	},

	"simple-url-shortener": {
		title: "Simple URL Shortener API",
		description:
			"Production-ready .NET 10 Minimal API URL shortener with Base62 codes, click analytics, rate limiting, and automated expiry cleanup.",
		image: "urlShortener",
		technologies: [
			"C#",
			".NET 10",
			"ASP.NET Core Minimal API",
			"EF Core",
			"SQLite",
			"Swagger",
			"Docker",
		],
		category: "API",
		duration: "N/A",
		teamSize: "1",
		role: "Backend Engineer",
		liveUrl: "https://simple-url-shortener-xebb.onrender.com/swagger/index.html",
		githubUrl: "https://github.com/s8nclone/simple-url-shortener",
		overview:
			"A production-ready URL Shortener backend service built with C#, .NET 10, and ASP.NET Core Minimal APIs. It generates cryptographically random 7-character Base62 short codes with collision retries, supports custom aliases with reserved-route protection, deduplicates active URLs, enforces time-based and click-count expirations, tracks atomic click analytics, and runs a periodic background worker to purge expired links.",
		features: [
			"Cryptographically random 7-character Base62 codes via RandomNumberGenerator with collision retries",
			"Custom aliases (3–32 chars) with reserved-route protection and expired alias reclamation",
			"Active-link deduplication (returns 200 OK for active duplicates, 201 Created for new/expired)",
			"Flexible link expiration by duration (Minutes/Hours/Days), MaxClicks limit, or both",
			"Concurrency-safe 302 redirects with atomic SQL ExecuteUpdateAsync click counting",
			"Detailed click event logs (User-Agent, Referer, timestamp) and stats endpoint",
			"Periodic BackgroundService cleanup worker with configurable grace period",
			"Per-IP rate limiting (shorten & redirect policies) with RFC 9457 ProblemDetails errors",
		],
		implementation:
			"Implemented using .NET 10 Minimal APIs and Entity Framework Core (SQLite WAL mode by default, with optional SQL Server provider support). Automatic EF Core migrations run on startup, OpenAPI/Swagger UI documents all routes, and the service is containerized with a multi-stage Dockerfile and Render Blueprint. Covered by unit tests and WebApplicationFactory integration tests including concurrency stress tests.",
		challenges:
			"Preventing race conditions during concurrent redirects near a link's MaxClicks limit—solved by using atomic SQL ExecuteUpdateAsync predicates rather than read-modify-write cycles, alongside strict reserved-path validation to protect API and Swagger routes from alias collisions.",
		techStack: [
			{
				name: "Backend",
				items: [
					"C#",
					".NET 10",
					"ASP.NET Core Minimal APIs",
					"Entity Framework Core",
					"SQLite (WAL)",
					"SQL Server",
					"ASP.NET Rate Limiting",
					"BackgroundService",
				],
			},
			{
				name: "Docs, Testing & DevOps",
				items: [
					"OpenAPI / Swagger UI",
					"xUnit",
					"WebApplicationFactory",
					"Docker",
					"Render",
				],
			},
		],
		allowIframe: false,
	},

	"markdown-note-api": {
		title: "Markdown Notes API",
		description:
			"Authenticated .NET 10 Controller-based REST API for Markdown note-taking with JWT rotation and sanitized HTML rendering.",
		image: "markdownNotesApi",
		technologies: [
			"C#",
			".NET 10",
			"ASP.NET Core Controllers",
			"EF Core",
			"Identity & JWT",
			"Markdig",
			"Swagger",
		],
		category: "API",
		duration: "N/A",
		teamSize: "1",
		role: "Backend Engineer",
		liveUrl: "https://markdown-note-api.onrender.com/swagger/index.html",
		githubUrl: "https://github.com/s8nclone/markdown-note-api",
		overview:
			"An authenticated Markdown note-taking REST API built with C#, .NET 10, and ASP.NET Core Controllers. Users register and authenticate via ASP.NET Core Identity with JWT Bearer access tokens and rotating refresh tokens, manage personal Markdown notes with strict ownership enforcement, and retrieve server-rendered HTML converted via Markdig and sanitized against XSS using Ganss.Xss (HtmlSanitizer).",
		features: [
			"ASP.NET Core Identity user registration and login",
			"JWT Bearer authentication with rotating refresh token flow",
			"Full CRUD controller endpoints for Markdown notes with per-user authorization",
			"Server-side Markdown-to-HTML rendering powered by Markdig",
			"XSS-safe HTML sanitization via Ganss.Xss (HtmlSanitizer)",
			"Interactive Swagger UI documentation and /health monitoring endpoint",
			"Automated EF Core production migrations and reverse-proxy forwarded headers",
		],
		implementation:
			"Structured with classic ASP.NET Core MVC Controllers, EF Core + SQLite persistence, and layered service abstractions for authentication, token rotation, and Markdown rendering. Packaged with a multi-stage .NET 10 Dockerfile and Render Blueprint (render.yaml) with auto-generated 256-bit JWT signing keys and automated unit/integration test coverage.",
		challenges:
			"Safely rendering user-authored Markdown to HTML without introducing stored XSS vectors—resolved by piping Markdig output through a strict Ganss.Xss HtmlSanitizer allowlist, while implementing secure refresh-token rotation and proxy-aware Kestrel port binding for Render.",
		techStack: [
			{
				name: "Backend",
				items: [
					"C#",
					".NET 10",
					"ASP.NET Core Controllers",
					"ASP.NET Core Identity",
					"JWT Bearer & Refresh Tokens",
					"Entity Framework Core",
					"SQLite",
					"Markdig",
					"Ganss.Xss (HtmlSanitizer)",
				],
			},
			{
				name: "Docs, Testing & DevOps",
				items: ["Swagger UI", "xUnit", "Docker", "Render"],
			},
		],
		allowIframe: false,
	},

	"expense-tracker-api": {
		title: "Expense Tracker API",
		description:
			"RESTful .NET 10 Minimal API for personal expense tracking with filtering, sorting, pagination, and category/monthly summaries.",
		image: "expenseTrackerApi",
		technologies: [
			"C#",
			".NET 10",
			"ASP.NET Core Minimal API",
			"EF Core 10",
			"SQLite",
			"xUnit",
			"Docker",
		],
		category: "API",
		duration: "N/A",
		teamSize: "1",
		role: "Backend Engineer",
		liveUrl: "https://expense-tracker-api-mj9c.onrender.com/swagger/index.html",
		githubUrl: "https://github.com/s8nclone/expense-tracker",
		overview:
			"A clean RESTful Expense Tracker backend built with C#, .NET 10 Minimal APIs, Entity Framework Core 10, and SQLite. It provides full CRUD expense management, flexible query filtering by category and date range, dynamic sorting and pagination, aggregated spending summaries grouped by category and month, RFC 9457 ProblemDetails error responses, and interactive Swagger UI.",
		features: [
			"Full RESTful CRUD endpoints (/api/expenses) with proper HTTP status codes and Location headers",
			"Filtering by case-insensitive category and inclusive date range (fromDate / toDate)",
			"Dynamic sorting (date, amount, category, title) and pagination (page / pageSize)",
			"Aggregated spending summary endpoint (/api/expenses/summary) grouped by category and month",
			"Built-in .NET 10 Data Annotations validation (AddValidation())",
			"Consistent RFC 9457 ProblemDetails / ValidationProblemDetails via IExceptionHandler",
			"Built-in OpenAPI (/openapi/v1.json) + Swagger UI (/swagger)",
			"Automated xUnit integration tests using WebApplicationFactory with isolated in-memory SQLite",
		],
		implementation:
			"Built with .NET 10 Minimal APIs following clean REST conventions and centralized exception handling via IExceptionHandler. Uses EF Core 10 with SQLite migrations for persistence, built-in OpenAPI generation paired with Swagger UI, and a multi-stage Dockerfile + Render Blueprint for deployment.",
		challenges:
			"Designing expressive yet safe dynamic sorting and filtering queries over EF Core without risking invalid column lookups or N+1 queries, and ensuring every validation or runtime failure maps cleanly to RFC 9457 application/problem+json responses.",
		techStack: [
			{
				name: "Backend",
				items: [
					"C#",
					".NET 10",
					"ASP.NET Core Minimal APIs",
					"Entity Framework Core 10",
					"SQLite",
					"RFC 9457 ProblemDetails",
				],
			},
			{
				name: "Docs, Testing & DevOps",
				items: [
					"OpenAPI / Swagger UI",
					"xUnit",
					"WebApplicationFactory",
					"Docker",
					"Render",
				],
			},
		],
		allowIframe: false,
	},

	/*
	amalacloud: {
		title: "AmalaCloud",
		description: "Data and financial management fintech platform.",
		image: "amala",
		technologies: [
			"ReactJs",
			"TypeScript",
			"Tailwind CSS",
			"Zustand",
			"C#",
			"Google Cloud Platform (GCP)",
		],
		category: ["Web App", "Mobile App"],
		duration: "N/A",
		teamSize: "5-7",
		role: "Frontend Developer",
		liveUrl: "https://amala.cloud",
		githubUrl: "",
		overview:
			"Amala is a fintech/data infrastructure platform focused on identity verification, verified address services, and secure data-access APIs for emerging markets, particularly Nigeria. The platform is also developer-first, exposing REST APIs for integration into financial systems and onboarding flows. One of its core features is AmalaCompare, which enables users to compare financial products to make informed decisions. I built a significant part of the frontend of the platform using ReactJs, TypeScript and Tailwind, optimizing it for performance, and offline-first capability to ensure seamless user experience even in areas with poor connectivity. I also contributed to the backend codebase using C#, .NET Core and PostgreSQL.",
		subProjects: [
			{
				name: "AmalaCloud SP",
				type: "Service Provider Web Portal",
				description:
					"Administrative and management platform for service providers.",
				image: "amala",
			},
			{
				name: "AmalaCloud Individual",
				type: "Web & Mobile App",
				description:
					"Client-facing application for individuals, available on web and mobile.",
				image: "amala",
			},
			{
				name: "Amala Admin Platform",
				type: "Web App",
				description: "Admin platform for AmalaCloud.",
				image: "amala",
			},
		],
		features: [
			"Data & Access management",
			"Financial tracking",
			"Responsive design",
			"Identity Verification",
			"Address Verification",
			"Product Comparison",
			"Secure API Integrations",
			"API key management",
			"User authentication & authorizations",
		],
		implementation:
			"The whole platform functions in a microservices architecture. The frontend is built with ReactJs, TypeScript and Tailwind. Backend is built with C#, ASP.NET Core, Python and PostgreSQL. The frontend platforms are all hosted and managed on Google Cloud Platform (GCP). The backend services are all hosted and managed on Microsoft Azure using Docker and Kubernetes.",
		challenges:
			"The whole platform was initially built as a monolithic application. It was time consuming to migrate to microservices. I had to refactor the whole frontend application to split it into microservices and also build new components to handle the new features we wanted to add. This was a challenging but rewarding experience.",
		techStack: [
			{
				name: "Frontend",
				items: [
					"ReactJs",
					"TypeScript",
					"Tailwind CSS",
					"Tanstack Query",
					"React Hook Form",
					"Zod",
					"Role Based Access Control (RBAC)",
				],
			},
			{
				name: "Backend",
				items: ["C#", "ASP.NET Core", "PostgreSQL", "Elasticsearch", "Python"],
			},
			{
				name: "Mobile",
				items: ["Flutter"],
			},
			{
				name: "Cloud Infrastructure",
				items: [
					"Google Cloud Platform (GCP)",
					"Microsoft Azure",
					"Docker",
					"Kubernetes",
				],
			},
		],
		allowIframe: false,
	},
	*/

	teeketing: {
		title: "Teeketing",
		description: "Teeketing Event Services platform.",
		image: "teeketing",
		technologies: ["NextJs", "Tailwind CSS"],
		category: ["Web App", "Mobile App"],
		duration: "N/A",
		teamSize: "7",
		role: "Frontend Developer",
		liveUrl: "https://teeketing.com",
		githubUrl: "",
		overview:
			"Teeketing is an event management and ticketing platform designed for event organizers and attendees. The platform focuses on ticket sales, attendee management, fraud prevention, and event discovery. The platform has handled the Enugu Tech Fest (ETF) in 2025 & 2026 consecutive years, with over 50k+ registrations.",
		subProjects: [
			{
				name: "Teeketing",
				type: "Web App",
				description:
					"Primary web platform for event creation, registration and event management.",
				image: "teeketing",
			},
			{
				name: "Teeketing Mobile",
				type: "Mobile App",
				description:
					"Mobile application for scanning and checking in attendees.",
				image: "teeketing",
			},
		],
		features: [
			"Event discovery",
			"Event creation",
			"Ticket sales",
			"Event management",
			"Ticketing system",
			"Event analytics",
			"Attendee management",
			"Responsive design",
		],
		implementation:
			"Built with NextJs for SSR & SEO. Modular component structure for easy maintenance and scalability. It features a dedicated dashboard for event organizers and supports ticket validation using scanners on the web app or using the mobile app.",
		challenges: "N/A",
		techStack: [
			{
				name: "Frontend",
				items: ["NextJs", "Tailwind CSS", "TanStack Query", "Material UI"],
			},
			{
				name: "Mobile",
				items: ["React Native"],
			},
			{
				name: "Cloud Infrastructure",
				items: ["Amazon Web Services (AWS)", "Docker"],
			},
		],
		allowIframe: true,
	},

	transactease: {
		title: "Transactease",
		description:
			"Transactease - A digital financial solution main website with i18n.",
		image: "transactease",
		technologies: [
			"ReactJs",
			"TypeScript",
			"Tailwind CSS",
			"Mailchimp API",
			"i18n",
		],
		category: "Website",
		duration: "4 weeks",
		teamSize: "2",
		role: "Fullstack Developer",
		liveUrl: "https://transactease.net",
		githubUrl: "",
		overview:
			"TransactEase is a fintech/payment infrastructure platform that provides secure payment processing solutions for both low-risk and high-risk businesses. The platform focuses on enabling merchants to accept multiple forms of payments globally while simplifying transaction management and compliance. The platform will support multi-currency transactions including cryptocurrencies, instant global transfers, digital wallets, smart currency conversion using latest and best rates and so on.",
		features: [
			"Financial solutions",
			"Internationalization (i18n)",
			"Waitlist",
			"Newsletter subscription",
			"Responsive design",
		],
		implementation:
			"Built with React, Tailwind and i18n for multi-language support. Integrated Mailchimp API with a Nodejs powered backend to handle waitlist & newsletter subscription. I also setup loggers using Winston to monitor the backend. Both the frontend and backend are hosted on cPanel shared hosting using proxy reverse tunnels.",
		challenges:
			"One of the challenges was setting up a CI/CD pipeline for the frontend, as it was hosted on cPanel shared hosting. I was able to do that using GitHub Actions and deploying to cPanel via FTP. Another challenge was that the backend kept sleeping after some minutes of inactivity, which made registration fail frequently. I was able to solve that by setting up a cron job to ping the backend every 5 minutes, 15 minutes and 30 minutes so it doesn't sleep.",
		techStack: [
			{
				name: "Frontend",
				items: ["ReactJs", "TypeScript", "Tailwind CSS", "i18n"],
			},
			{
				name: "Backend",
				items: ["NodeJs", "TypeScript", "ExpressJs", "Mailchimp API"],
			},
			{
				name: "Domain & Hosting",
				items: ["Namecheap shared hosting", "cPanel"],
			},
		],
		allowIframe: true,
	},

	"prioclen-technologies": {
		title: "Prioclen Technologies",
		description: "Main website for Prioclen Technologies.",
		image: "prioclenTech",
		technologies: ["NextJs", "TypeScript", "GSAP", "Tailwind CSS"],
		category: "Website",
		duration: "6 weeks",
		teamSize: "2",
		role: "Frontend Developer",
		liveUrl: "https://prioclen.tech",
		githubUrl: "",
		overview:
			"Prioclen Technologies is a software engineering/digital solutions company focused on web platforms, software systems, and technology services. This is their offical website.",
		features: [
			"Company information",
			"Smooth animations with GSAP",
			"Responsive design",
		],
		implementation:
			"Built the website using NextJs, TypeScript, GSAP and Tailwind. Following the modular component architecture for reusability, scalability, and easier maintenance. Optimized GSAP to make the animations run smoothly, using useRef, ScrollTrigger and gsap's matchMedia for device specific optimizations. Integrated HubSpot Form API to handle contact form submissions.",
		challenges:
			"Optimizing the website for better SEO performance and also ensuring that the animations run smoothly without any lag. Configuring the scroll animations also posed a challenge. I spent (wasted, to be fair) significant amount of time trying to manually tune the scroll effect using intersection observer, rather than using GSAP's scrollTrigger which was the recommended method.",
		techStack: [
			{
				name: "Frontend",
				items: [
					"NextJs",
					"TypeScript",
					"GSAP",
					"Tailwind CSS",
					"Framer Motion",
					"HubSpot Form API",
				],
			},
			{
				name: "Cloud Infrastructure",
				items: [
					"Google Cloud Platform (GCP)",
					"CI/CD Pipeline",
					"Google Cloud Run",
					"Cloudbuild",
				],
			},
		],
		allowIframe: true,
	},

	golux: {
		title: "GoLux",
		description:
			"Experience a new standard of comfort and elite chauffeur service with GoLux.",
		image: "golux",
		technologies: [
			"ReactJs",
			"NextJs",
			"C#",
			"Tailwind CSS",
			"Flutter",
			"Google Cloud Platform (GCP)",
		],
		category: ["Website", "Web App", "Mobile App", "API"],
		duration: "4 months",
		teamSize: "5",
		role: "Software Engineer",
		liveUrl: "https://golux.ng",
		githubUrl: "",
		overview:
			"Instant access to a private fleet of exotic vehicles. Experience elite chauffeur service with verified drivers and transparent pricing.",
		subProjects: [
			{
				name: "GoLux Website",
				type: "Website",
				description:
					"Main landing page showcasing elite chauffeur services and private fleet.",
				image: "golux",
			},
			{
				name: "GoLux Admin Portal",
				type: "Web App",
				description:
					"Comprehensive administrative dashboard for managing drivers, riders, bookings and support tickets.",
				image: "goluxAdmin",
			},
			{
				name: "GoLux App",
				type: "Mobile App",
				description:
					"Mobile application for riders and drivers to seamlessly book and track rides.",
				image: "golux",
			},
			{
				name: "GoLux Backend",
				type: "API",
				description: "Robust backend infrastructure and APIs built with C#.",
				image: "golux",
			},
		],
		features: [
			"Luxury car service",
			"Chauffeur service",
			"Premium transportation",
			"Real-time tracking",
			"Payment Integration",
			"Offline-first Admin dashboard",
		],
		implementation:
			"I ochestrated the high level system design and architecture of the platform. I also implemented the admin portal using NextJs, TypeScript and Tailwind. The admin portal features a comprehensive administrative dashboard with role based access control (RBAC) for managing drivers, riders, bookings, logs, support tickets and much more. The admin portal also features an offline-first architecture with proper caching strategies and is built with the modular component architecture for reusability, scalability, and easier maintenance. I contributed to the development of the mobile app as well. The mobile app is built with Flutter and features a comprehensive mobile application for riders to book rides with ease and drivers to receive and execute rides. I also contributed to the backend of the platform. The API is built with C# and features a comprehensive API for authentication, authorization, managing live trips, drivers, riders, bookings, logs, support tickets, and every other server activity. I also configured and deployed the entire platform on Google Cloud Platform including setting up the CI/CD pipelines.",
		challenges:
			"The most significant challenge was architecting a scalable, offline-first admin portal that could function reliably with intermittent connectivity. Implementing caching strategies, ensuring data consistency across sessions, and designing a modular architecture for easier maintenance required careful planning and iterative refinement.",
		techStack: [
			{
				name: "Frontend",
				items: [
					"ReactJs",
					"NextJs",
					"TypeScript",
					"TailwindCSS",
					"Tanstack Query",
					"Zustand",
					"Framer Motion",
					"Role Based Access Control (RBAC)",
					"Vitest",
					"Cypress",
				],
			},
			{
				name: "Backend",
				items: ["c#", "ASP.NET Core", "MongoDB", "SignalR", "JWT"],
			},
			{
				name: "Mobile App",
				items: [
					"Flutter",
					"Dart",
					"Firebase",
					"Google Maps API",
					"Google OAuth",
					"WebSockets",
				],
			},
			{
				name: "Cloud and DevOps",
				items: ["Google Cloud Platform (GCP)", "Docker", "Cloudbuild"],
			},
		],
	},

	"greenfield-university-portal": {
		title: "Greenfield University Portal",
		description:
			"World-class online education platform for African learners — student, staff & admin portal.",
		image: "greenfield",
		technologies: ["Angular", "SASS", "GSAP", "Three.js", "Lenis"],
		category: ["Web App", "Practice"],
		duration: "N/A",
		teamSize: "1",
		role: "Frontend Developer",
		liveUrl: "https://greenfield-portal-chi.vercel.app/",
		githubUrl: "",
		overview:
			"Greenfield University Portal is a feature-rich academic management platform designed to deliver world-class online education to African learners. The platform serves three distinct user groups —  students, staff, and administrators — each with their own tailored dashboard experience. It features a clean sidebar-driven navigation system, role-based access control, and immersive 3D visuals powered by Three.js. Smooth scroll behaviour is handled by Lenis, while GSAP drives polished page transitions and micro-animations throughout the interface.",
		features: [
			"Student, Staff & Admin role-based dashboards",
			"Course management & enrolment",
			"Immersive 3D hero visuals (Three.js)",
			"Smooth scroll experience (Lenis)",
			"GSAP-powered page transitions & animations",
			"Responsive sidebar navigation",
			"User authentication & authorisation",
			"Academic records & result management",
			"Announcements & notification system",
		],
		implementation:
			"Built as a single-page application using Angular with a modular component architecture. SASS is used for the design system — CSS custom properties drive theming across student, staff, and admin colour accents. Three.js renders the interactive 3D canvas on the landing/hero section, providing an engaging first impression. Lenis replaces the native scroll driver for buttery-smooth momentum scrolling. GSAP handles scroll-triggered reveals, route transition animations, and staggered list entrances. The platform is deployed and hosted on Vercel.",
		challenges:
			"Integrating Three.js and GSAP within Angular's change-detection lifecycle required careful use of NgZone to prevent unnecessary re-renders triggered by animation frames. Coordinating Lenis's virtual scroll position with GSAP's ScrollTrigger needed a custom tick synchronisation loop to keep scroll-based animations accurate.",
		techStack: [
			{
				name: "Frontend",
				items: [
					"Angular",
					"TypeScript",
					"SASS",
					"GSAP",
					"Three.js",
					"Lenis",
				],
			},
			{
				name: "Hosting",
				items: ["Vercel"],
			},
		],
		allowIframe: true,
	},
};

export default projectsData;
