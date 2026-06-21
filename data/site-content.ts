import type { SiteContent } from "@/types/portfolio";
import { q } from "framer-motion/client";

export const siteContent: SiteContent = {
  "name": "Rico Navarro Pasion",
  "role": "AI-powered Full-stack developer & UI/UX Designer | React,Next.js",
  "heroLead": "LET'S BUILD SOMETHING AWESOME TOGETHER!",
  "aboutTitle": "< About Me >",
  "about": [
    "Guided by curiosity (and just a bit of stubborn perseverance), I build software that actually makes life easier instead of harder — whether it’s sleek web apps with React and Node or AI-powered automation tools that saves businesses a lot of time and budget with much more accurately",
    "For me, technology isn’t just code — it’s about bridging gaps, sparking change, and giving people that ‘wow, this actually works!’ moment."
  ],
  "availability": "I'm available for freelancing.",
  "projectCategories": [
    {
      "id": "all",
      "label": "All",
      "description": "Browse every project",
      "group": "system",
      "order": 0
    },
    {
      "id": "web",
      "label": "Web",
      "group": "platform",
      "order": 10
    },
    {
      "id": "ai-data",
      "label": "AI/Data",
      "aliases": [
        "ai",
        "artificial intelligence",
        "data"
      ],
      "group": "solution",
      "order": 30
    },
    {
      "id": "desktop-enterprise-software",
      "label": "Desktop / Enterprise Software",
      "aliases": [
        "enterprise software",
        "desktop software",
        "saas"
      ],
      "group": "solution",
      "order": 60
    },
    {
      "id": "automation-devops",
      "label": "Automation / DevOps",
      "aliases": [
        "automation",
        "devops"
      ],
      "group": "solution",
      "order": 70
    },
    {
      "id": "security-qa",
      "label": "Security / QA",
      "aliases": [
        "security",
        "qa",
        "quality assurance"
      ],
      "group": "solution",
      "order": 80
    },
    {
      "id": "design-3d-multimedia",
      "label": "Design/3D/Multimedia",
      "aliases": [
        "design",
        "3d",
        "multimedia"
      ],
      "group": "solution",
      "order": 90
    }
  ],
  "projects": [

    {
      "title": "UltimaPeak",
      "description": "UltimaPeak is a men’s wellness e-commerce platform focused on performance, vitality, and supplement-driven product marketing through a direct-to-consumer storefront. I worked on presenting conversion-focused product pages, wellness brand storytelling, subscription-ready commerce flows, and high-intent landing page experiences designed to support customer trust, product education, and repeat purchase behavior.",
      "tags": [

      ],
      "href": "https://ultimapeak.com/",
      "rating": 5,
      "badge": "E-Commerce",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/ultimapeak.png",
      "skillTags": [
      ],
      "detailTags": [
        "E-Commerce",
        "Wellness",
        "Supplements",
        "Men's Health",
        "DTC Brand",
        "Subscription Commerce",
        "Product Marketing",
        "DTC Wellness Commerce",
        "Landing Page Funnels",
        "Subscription-Ready UX",
        "Product Storytelling",
        "Conversion-Focused Store",
        "Men's Wellness",
        "Shilajit Gummies",
        "Performance Support",
        "Daily Gummies",
        "Supplement Brand",
        "Product Funnels",
        "FAQ Pages",
        "Policy Pages",
        "Lab Reports",
        "Third-Party Testing Claims",
        "Dover Delaware",
        "U.S. Brand",
        "Multi-Language Store",
        "Subscription Flow",
      ],
      "developmentDate": "2025"
    },
    {
      "title": "E-commerce Order Processing Automation",
      "description": "E-commerce Order Processing Automation is an internal portfolio example focused on reusable workflow design and clearer implementation thinking. I use it to show how I structure product logic, user flow clarity, and production-minded execution even when the live system is private.",
      "tags": [
      ],
      "href": null,
      "categories": [
        "AI",
        "Automation"
      ],
      "image": "/assets/projects/e-commerce-order-processing-automation.png",
      "skillTags": [
        "AI",
        "Automation",
      ],
      "rating": 5,
      "detailTags": [
        "AI Product UX",
        "Conversational UX",
        "Workflow Automation",
        "Private workflow",
        "AI Development",
        "API Integration",
        "Webhooks",
        "Data Transformation",
        "Make"
      ],
      "developmentDate": "2016",
      "badge": "AI",
      "overview": "Internal workflow example prepared for portfolio presentation without a public live URL.",
      "contribution": "Built as a reusable automation concept showing orchestration logic, system flows, and production-minded backend thinking."
    },
    {
      "title": "Customer Support Ticket Routing System",
      "description": "Customer Support Ticket Routing System is an internal portfolio example focused on reusable workflow design and clearer implementation thinking. I use it to show how I structure product logic, user flow clarity, and production-minded execution even when the live system is private.",
      "tags": [
      ],
      "href": null,
      "categories": [
        "AI",
        "Automation"
      ],
      "image": "/assets/projects/customer-support-ticket-routing-system.png",
      "skillTags": [
        "AI",
        "Automation",
        "n8n",
      ],
      "rating": 5,
      "detailTags": [
        "AI Product UX",
        "Conversational UX",
        "Workflow Automation",
        "Private workflow",
        "AI Development",
        "Conditional Logic",
        "Email Integration",
      ],
      "developmentDate": "2016",
      "badge": "AI/Support",
      "overview": "Internal workflow example prepared for portfolio presentation without a public live URL.",
      "contribution": "Built as a reusable automation concept showing orchestration logic, system flows, and production-minded backend thinking."
    },
    {
      "title": "Social Media Content Scheduler",
      "description": "Social Media Content Scheduler is an internal portfolio example focused on reusable workflow design and clearer implementation thinking. I use it to show how I structure product logic, user flow clarity, and production-minded execution even when the live system is private.",
      "tags": [
      ],
      "href": null,
      "categories": [
        "Automation"
      ],
      "image": "/assets/projects/social-media-content-scheduler.png",
      "skillTags": [
        "AI",
        "Automation",
      ],
      "rating": 5,
      "detailTags": [
        "AI Product UX",
        "Social Media API",
        "Content Management",
        "Scheduling",
        "Workflow Automation",
        "Integrations",
        "Private workflow",
        "Make"
      ],
      "developmentDate": "2016",
      "overview": "Internal workflow example prepared for portfolio presentation without a public live URL.",
      "contribution": "Built as a reusable automation concept showing orchestration logic, system flows, and production-minded backend thinking.",
      "badge": "AI"
    },
    {
      "title": "Lead Generation & CRM Sync",
      "description": "Lead Generation & CRM Sync is an internal portfolio example focused on reusable workflow design and clearer implementation thinking. I use it to show how I structure product logic, user flow clarity, and production-minded execution even when the live system is private.",
      "tags": [
      ],
      "href": null,
      "categories": [
        "Automation"
      ],
      "image": "/assets/projects/lead-generation-crm-sync.png",
      "skillTags": [
        "Automation",
        "n8n",
        "CRM",
      ],
      "rating": 5,
      "detailTags": [
        "Workflow Automation",
        "Integrations",
        "Private workflow",
        "CRM Integration",
        "Lead Scoring",
        "Data Enrichment",
        "AI Product UX",
        "Private Workflow"
      ],
      "developmentDate": "2016",
      "overview": "Internal workflow example prepared for portfolio presentation without a public live URL.",
      "contribution": "Built as a reusable automation concept showing orchestration logic, system flows, and production-minded backend thinking.",
      "badge": "AI"
    },
    {
      "title": "Data Migration & ETL Pipeline",
      "description": "Data Migration & ETL Pipeline is an internal portfolio example focused on reusable workflow design and clearer implementation thinking. I use it to show how I structure product logic, user flow clarity, and production-minded execution even when the live system is private.",
      "tags": [

      ],
      "href": null,
      "categories": [
        "Automation"
      ],
      "image": "/assets/projects/data-migration-etl-pipeline.png",
      "skillTags": [
        "n8n",
        "ETL",
        "Automation",
      ],
      "rating": 5,
      "detailTags": [
        "Data Pipeline",
        "Database Integration",
        "Workflow Automation",
        "Integrations",
        "Private workflow",
        "AI Product UX",
        "Private Workflow"
      ],
      "developmentDate": "2016",
      "overview": "Internal workflow example prepared for portfolio presentation without a public live URL.",
      "contribution": "Built as a reusable automation concept showing orchestration logic, system flows, and production-minded backend thinking.",
      "badge": "AI"
    },
    {
      "title": "Inventory Management & Reordering System",
      "description": "Inventory Management & Reordering System is an internal portfolio example focused on reusable workflow design and clearer implementation thinking. I use it to show how I structure product logic, user flow clarity, and production-minded execution even when the live system is private.",
      "tags": [
      ],
      "href": null,
      "categories": [
        "Automation"
      ],
      "image": "/assets/projects/inventory-management-reordering-system.png",
      "skillTags": [
        "n8n",
        "Automation"
      ],
      "rating": 5,
      "detailTags": [
        "Workflow Automation",
        "Integrations",
        "Private workflow",
        "Inventory Management",
        "Supply Chain",
        "Alert System",
        "AI Product UX",
        "Private Workflow"
      ],
      "developmentDate": "2016",
      "badge": "AI",
      "overview": "Internal workflow example prepared for portfolio presentation without a public live URL.",
      "contribution": "Built as a reusable automation concept showing orchestration logic, system flows, and production-minded backend thinking."
    },
    {
      "title": "HR Onboarding & Employee Management",
      "description": "HR Onboarding & Employee Management is an internal portfolio example focused on reusable workflow design and clearer implementation thinking. I use it to show how I structure product logic, user flow clarity, and production-minded execution even when the live system is private.",
      "tags": [
      ],
      "href": null,
      "categories": [
        "Automation"
      ],
      "image": "/assets/projects/hr-onboarding-employee-management.png",
      "skillTags": [
        "n8n",
        "Automation"
      ],
      "rating": 4.7,
      "detailTags": [
        "Workflow Automation",
        "Integrations",
        "Private workflow",
        "HR Automation",
        "Employee Onboarding",
        "Task Management",
        "AI Product UX",
        "Private Workflow"
      ],
      "developmentDate": "2016",
      "overview": "Internal workflow example prepared for portfolio presentation without a public live URL.",
      "contribution": "Built as a reusable automation concept showing orchestration logic, system flows, and production-minded backend thinking.",
      "badge": "AI"
    },
    {
      "title": "API Monitoring & Alert System",
      "description": "API Monitoring & Alert System is an internal portfolio example focused on reusable workflow design and clearer implementation thinking. I use it to show how I structure product logic, user flow clarity, and production-minded execution even when the live system is private.",
      "tags": [
      ],
      "href": null,
      "categories": [
        "Automation"
      ],
      "image": "/assets/projects/api-monitoring-alert-system.png",
      "skillTags": [
        "Make",
        "Automation",
        "AI"
      ],
      "rating": 5,
      "detailTags": [
        "Workflow Automation",
        "Integrations",
        "Private workflow",
        "API Monitoring",
        "Error Tracking",
        "Notification System",
        "AI Product UX"
      ],
      "developmentDate": "2016",
      "badge": "AI",
      "overview": "Internal workflow example prepared for portfolio presentation without a public live URL.",
      "contribution": "Built as a reusable automation concept showing orchestration logic, system flows, and production-minded backend thinking."
    },
    {
      "title": "Gorilla Competitions",
      "description": "Gorilla Competitions is a UK prize-draw platform focused on live and automated competition experiences for high-interest rewards such as cars, tech, and cash prizes. I worked on presenting ticket-based entry flows, winner announcement journeys, compliance-aware draw messaging, and conversion-focused competition pages designed to support repeat participation, transparent prize visibility, and high-engagement web interactions.",
      "tags": [
      ],
      "href": "https://www.gorillacompetitions.co.uk/",
      "rating": 5,
      "badge": "Web Platform",
      "categories": [
        "Web",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/gorillacompetitions.png",
      "skillTags": [
      ],
      "detailTags": [
        "Competition Platform",
        "Prize Draws",
        "Raffle Platform",
        "Web Platform",
        "Ticketing",
        "Live Draws",
        "Consumer Engagement",
        "UK Platform",
        "Competition Web Platform",
        "Ticket Purchase Flow",
        "Winner Reveal UX",
        "Live Draw Experience",
        "Compliance-Aware Messaging",
        "Conversion-Focused Landing Pages",
        "Prize Draw Platform",
        "Cars",
        "Tech Prizes",
        "Cash Prizes",
        "Live Draws",
        "Automatic Draws",
        "Free Postal Entry",
        "Paid Online Entry",
        "Random Number Generator",
        "18+ Only",
        "UK Residents Only",
        "Winner Pages",
        "How to Play",
        "Reffle Powered",
        "Email Prize Notifications"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "WORX",
      "description": "WORX is a consumer power tools and outdoor equipment e-commerce platform focused on cordless innovation, category-driven product discovery, and performance-led shopping experiences for home, garden, and DIY users. I worked on presenting battery-ecosystem messaging, feature-rich product families, trust-focused support flows, and conversion-oriented storefront experiences designed to support homeowners, makers, and advanced DIY customers across a wide range of project needs.",
      "tags": [
      ],
      "href": "https://www.worx.com/",
      "rating": 5,
      "badge": "E-Commerce",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/worx.png",
      "skillTags": [
        "Magento",
        "HubSpot",
        "SEO",
        "Paas",
        "Amazon Web Services",
        "A/B Testing"
      ],
      "detailTags": [
        "E-Commerce",
        "Power Tools",
        "Outdoor Equipment",
        "DIY",
        "Lawn & Garden",
        "Home Improvement",
        "Cordless Tools",
        "Consumer Hardware",
        "Hardware E-Commerce Platform",
        "Category-Driven Storefront",
        "Battery Ecosystem UX",
        "Product-Led Merchandising",
        "Conversion-Focused Shopping",
        "Support-Integrated Retail Experience",
        "PowerShare",
        "20V PowerShare",
        "40V PowerShare",
        "Lawn & Garden",
        "Power Tools",
        "Home & Recreation",
        "Landroid",
        "Nitro",
        "MakerX",
        "Hydroshot",
        "String Trimmers",
        "Lawn Mowers",
        "Robotic Lawn Mowers",
        "Drills & Drivers"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Endorse Learning",
      "description": "Endorse Learning is an online education platform focused on accessible professional training, skills development, and category-based digital learning experiences. I worked on presenting course-led discovery flows, trust-focused educational platform messaging, structured learner journeys, and conversion-oriented enrollment experiences designed to support upskilling, certification-focused learning, and practical knowledge access across multiple industries.",
      "tags": [
      ],
      "href": "https://endorselearning.co.uk/",
      "rating": 5,
      "badge": "EdTech",
      "categories": [
        "Web",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/endorselearning.png",
      "skillTags": [
        "React",
        "PWA",
        "Stripe",
        "Bootstrap"
      ],
      "detailTags": [
        "EdTech",
        "E-Learning",
        "Online Courses",
        "Training Platform",
        "Professional Development",
        "Skills Learning",
        "Digital Education",
        "Web Platform",
        "E-Learning Platform",
        "Course Discovery UX",
        "Enrollment-Focused Web Flow",
        "Category-Driven Learning Portal",
        "Digital Training Experience",
        "Trust-Focused Education Platform",
        "Where Skills Meet Opportunity",
        "United Kingdom",
        "Construction Courses",
        "HR Management",
        "Health and Social Care",
        "First Aid",
        "Artificial Intelligence",
        "Trade and Skills",
        "Online Learning",
        "Digital Course Platform",
        "Learner Support",
        "FAQ Section",
        "Terms and Policies",
        "Support Pages",
        "2024 Copyright"
      ],
      "developmentDate": "2025"
    },

    {
      "title": "Nailster Gel Polishing",
      "description": "Nailster.dk is a Danish online beauty and nail care platform specializing in gel polish, nail extension products, manicure tools, and professional nail accessories. I worked on presenting a product-focused e-commerce experience, highlighting easy product discovery, detailed product information, educational resources, promotional campaigns, and a streamlined shopping journey that helps customers confidently find high-quality nail care products for both home and professional use.",
      "tags": [
      ],
      "href": "https://nailster.dk",
      "rating": 5,
      "badge": "EdTech",
      "categories": [
        "Web",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/nailster.png",
      "skillTags": [
        "React",
        "Next.js",
        "Postgresql",
        "Neon DB",
        "Node.js",
        "PWA",
        "Stripe",
      ],
      "detailTags": [
        "EdTech",
        "E-Learning",
        "Online Courses",
        "Training Platform",
        "Professional Development",
        "Skills Learning",
        "Digital Education",
        "Web Platform",
        "E-Learning Platform",
        "Course Discovery UX",
        "Enrollment-Focused Web Flow",
        "Category-Driven Learning Portal",
        "Digital Training Experience",
        "Trust-Focused Education Platform",
        "Where Skills Meet Opportunity",
        "United Kingdom",
        "Construction Courses",
        "HR Management",
        "Health and Social Care",
        "First Aid",
        "Artificial Intelligence",
        "Trade and Skills",
        "Online Learning",
        "Digital Course Platform",
        "Learner Support",
        "FAQ Section",
        "Terms and Policies",
        "Support Pages",
        "2024 Copyright"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Euro Park Hotel Bursa",
      "description": "Euro Park Hotel Bursa is a hospitality and booking-focused web platform designed to showcase premium accommodation, spa amenities, dining, and event services for both leisure and business travelers. I worked on presenting room categories, event and wedding offerings, service-led hospitality messaging, and conversion-focused booking journeys designed to support hotel discovery, guest trust, and high-intent reservation engagement.",
      "tags": [
      ],
      "href": "https://www.europarkhotelbursa.com/",
      "rating": 5,
      "badge": "Hospitality",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/europarkhotelbursa.png",
      "skillTags": [
        "Animate CSS",
        "Bootstrap",
        "GA4"
      ],
      "detailTags": [
        "Hospitality",
        "Hotel Website",
        "Booking Platform",
        "Spa",
        "Business Travel",
        "Events",
        "Wedding Venue",
        "Accommodation",
        "Hotel Booking Platform",
        "Hospitality Web Experience",
        "Room Discovery UX",
        "Event Venue Presentation",
        "Service-Led Conversion Flow",
        "Trust-Focused Guest Journey",
        "Nilufer Bursa",
        "Turkey",
        "131 Rooms",
        "Standard King Room",
        "Executive Room",
        "Accessible Room",
        "King Suite",
        "Senior Suite",
        "Junior Suite",
        "Restaurant & Bar",
        "Pool & Spa",
        "Fitness Center",
        "Wedding Venue",
        "Meeting & Events",
        "6 Meeting Halls"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "NexMuv",
      "description": "NexMuv is a relocation and moving-services web platform focused on simplifying personal, corporate, and office moves through transparent pricing, centralized coordination, and service-led customer journeys. I worked on presenting quote-driven onboarding, relocation service discovery, financing-supported checkout flows, and trust-focused operational messaging designed to support smoother bookings, clearer expectations, and a more organized moving experience.",
      "tags": [
      ],
      "href": "https://nexmuv.com/",
      "rating": 5,
      "badge": "Web Platform",
      "categories": [
        "Web",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/nexmuv.png",
      "skillTags": [
        "React",
        "Tailwind CSS",
        "Radix UI"
      ],
      "detailTags": [
        "Web Platform",
        "Moving Services",
        "Relocation",
        "Logistics",
        "Corporate Moving",
        "Office Moves",
        "Quote System",
        "Service Platform",
        "Moving Services Platform",
        "Quote-Driven UX",
        "Relocation Workflow Design",
        "Customer Coordination Flow",
        "Financing-Integrated Checkout",
        "Trust-Focused Service Website",
        "Moving Made Simple",
        "Not-to-Exceed Pricing",
        "Single Point of Contact",
        "Real-Time Tracking",
        "Personal Moves",
        "Corporate Relocation",
        "Office Moves",
        "Local Moves",
        "Long Distance Moves",
        "Interstate Moves",
        "International Moves",
        "Auto Transport",
        "Move Status Tracking",
        "Affirm Financing",
        "Oklahoma City"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Ha Giang Loop With Odyssey",
      "description": "Ha Giang Loop With Odyssey is a travel and booking platform focused on guided loop adventures, hostel services, motorbike rentals, and transport coordination for travelers exploring northern Vietnam. I worked on presenting tour-based service discovery, route-focused itinerary storytelling, accommodation and rental offerings, and conversion-oriented booking flows designed to support adventure travel planning, trust-building, and memorable group or private tour experiences.",
      "tags": [
      ],
      "href": "https://www.odysseyhagiangloop.com/",
      "rating": 5,
      "badge": "Travel Platform",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/odysseyhagiangloop.png",
      "skillTags": [
        "Google Maps",
        "Ladipage"
      ],
      "detailTags": [
        "Travel Platform",
        "Tour Booking",
        "Adventure Travel",
        "Motorbike Tours",
        "Hostel Booking",
        "Transportation",
        "Vietnam Travel",
        "Outdoor Experience",
        "Tour Booking Platform",
        "Adventure Travel UX",
        "Itinerary-Driven Storytelling",
        "Hostel & Rental Services",
        "Conversion-Focused Booking Flow",
        "Travel Experience Website",
        "Ha Giang Vietnam",
        "Private Tours",
        "Group Tours",
        "Motorbike Rental",
        "Room Booking",
        "Bus Booking",
        "Jeep Tour",
        "Car Tour",
        "2D1N Tours",
        "3D2N Tours",
        "4D3N Tours",
        "Easy Rider Option",
        "Ma Pi Leng Pass",
        "Nho Que River",
        "Nguyen Trai Ward"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Sea Green Hotel",
      "description": "Sea Green Hotel is a hospitality and booking-focused web platform designed to showcase sea-view accommodation, heritage stay experiences, and event-friendly travel stays in the heart of Mumbai. I worked on presenting room categories, trust-focused hotel messaging, attraction-led travel content, and conversion-oriented booking flows designed to support both leisure and business travelers looking for a scenic stay on Marine Drive.",
      "tags": [
      ],
      "href": "https://www.seagreenhotel.com/",
      "rating": 5,
      "badge": "Hospitality",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/seagreenhotel.png",
      "skillTags": [
        "Laravel",
        "Google Maps"
      ],
      "detailTags": [
        "Hospitality",
        "Hotel Website",
        "Booking Platform",
        "Travel Accommodation",
        "Sea View Hotel",
        "Business Travel",
        "Leisure Travel",
        "Guest Services",
        "Hotel Booking Platform",
        "Hospitality Web Experience",
        "Room Discovery UX",
        "Attraction-Led Travel Content",
        "Service-Led Conversion Flow",
        "Trust-Focused Guest Journey",
        "Marine Drive Mumbai",
        "Sea View Rooms",
        "Private Balconies",
        "Online Booking",
        "Free WiFi",
        "Air Conditioning",
        "Family Rooms",
        "Free Parking",
        "24 Hour Reception",
        "Room Service Breakfast",
        "Queen's Necklace Views",
        "Things To Do Guide",
        "Event Information",
        "Deluxe Balcony Room",
        "Queen's Necklace Suite"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Twym",
      "description": "Twym is a networking and relationship-management platform focused on digital business cards, smart lead capture, AI-assisted follow-up, and calendar-connected networking workflows. I worked on presenting connection-driven product flows, profile-based sharing experiences, event-oriented lead capture, and trust-focused platform messaging designed to help professionals, teams, and event participants turn real interactions into stronger long-term relationships.",
      "tags": [
      ],
      "href": "https://www.twym.com/",
      "rating": 5,
      "badge": "AI Platform",
      "categories": [
        "AI/Data",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/twym.png",
      "skillTags": [
        "AI",
        "CRM"
      ],
      "detailTags": [
        "Networking Platform",
        "Digital Business Card",
        "Lead Capture",
        "AI Assistant",
        "Calendar Integration",
        "CRM Companion",
        "Event Networking",
        "Productivity Platform",
        "Relationship Management Platform",
        "Digital Identity UX",
        "Lead Capture Workflow",
        "Calendar-Connected Networking",
        "AI-Assisted Follow-Up",
        "Conversion-Focused SaaS Website",
        "Twym Connect",
        "Smart Digital Business Card",
        "Smart Landing Page",
        "Lead Capture Tool",
        "NFC Sharing",
        "QR Sharing",
        "Smart Profile",
        "Smart Calendar",
        "Google Integration",
        "Outlook Integration",
        "Apple Calendar Sync",
        "Calendly Sync",
        "Smart Lounge",
        "Twym List",
        "Twymi AI Assistant"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Coast",
      "description": "Coast is a fleet and expense management platform focused on fuel cards, field spending, corporate cards, and integrated back-office controls for businesses with vehicles and field teams. I worked on presenting card-based spend management, fraud-prevention workflows, integration-driven operations, and conversion-focused SaaS messaging designed to help companies control fuel, field, and office expenses in one unified system.",
      "tags": [
      ],
      "href": "https://coastpay.com/",
      "rating": 5,
      "badge": "FinTech",
      "categories": [
        "Web",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/coastpay.png",
      "skillTags": [
        "SaaS",
        "Next.js",
        "Tailwind CSS",
        "Python",
        "Fastapi",
        "Supabase",
        "HubSpot",
        "A/B Testing",
        "Vercel"
      ],
      "detailTags": [
        "FinTech",
        "Fleet Management",
        "Expense Management",
        "Corporate Cards",
        "Fuel Cards",
        "SaaS Platform",
        "Business Automation",
        "Operations Platform",
        "Expense Management Platform",
        "Fleet Spend Control UX",
        "Fraud Prevention Workflow",
        "Integration-Driven Operations",
        "Conversion-Focused SaaS Website",
        "Business Finance Platform",
        "Fleet and Fuel Cards",
        "Field Cards",
        "Corporate Cards",
        "Expense Management",
        "Coast Rewards",
        "Integrations",
        "Security Controls",
        "US-Based Customer Support",
        "Visa Acceptance",
        "Fuel Fraud Guarantee",
        "Telematics Integrations",
        "Accounting Integrations",
        "Real-Time Spend Visibility",
        "Online Application",
        "Pricing Page"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "ERA",
      "description": "ERA is a luxury residential real estate platform focused on premium apartment discovery, architecture-led project storytelling, and conversion-driven property presentation for a landmark development in Moscow. I worked on presenting Art Deco-inspired branding, interactive apartment selection flows, location-focused lifestyle messaging, and high-end real estate sales journeys designed to support buyer interest, project trust, and immersive digital exploration.",
      "tags": [
      ],
      "href": "https://era.estate/",
      "rating": 5,
      "badge": "Real Estate",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/eraestate.png",
      "skillTags": [
        "Three.js"
      ],
      "detailTags": [
        "Real Estate",
        "Residential Complex",
        "Luxury Property",
        "Property Showcase",
        "Architecture",
        "Real Estate Marketing",
        "Interactive Selection",
        "Art Deco",
        "Real Estate Showcase Platform",
        "Interactive Apartment Selection",
        "3D Property Presentation",
        "Architecture-Led Brand Experience",
        "Conversion-Focused Sales Website",
        "Luxury Development Marketing",
        "Danilovsky District Moscow",
        "Tekta Group",
        "Art Deco Design",
        "Apartment Selection",
        "Visual Selection",
        "Virtual Tour",
        "3D Map",
        "Location Page",
        "Architecture Section",
        "Amenities",
        "Panorama",
        "Gallery",
        "How to Buy",
        "Construction Progress",
        "Commercial Premises"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "FazWaz Philippines",
      "description": "FazWaz Philippines is a real estate marketplace platform focused on property discovery, project browsing, and streamlined buy-rent-sell journeys for users across the Philippines. I worked on presenting region-based property search, category-driven listing exploration, project-led real estate discovery, and conversion-focused marketplace flows designed to help buyers, renters, sellers, and investors navigate property opportunities more efficiently.",
      "tags": [
      ],
      "href": "https://www.fazwaz.ph/",
      "rating": 5,
      "badge": "Real Estate",
      "categories": [
        "Web",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/fazwazph.png",
      "skillTags": [
        "Vue.js",
        "Google Sign-in"
      ],
      "detailTags": [
        "Real Estate Marketplace",
        "Property Platform",
        "Buy & Rent Platform",
        "Property Listings",
        "Marketplace UX",
        "Lead Generation",
        "Search Platform",
        "Real Estate Discovery",
        "Real Estate Marketplace Platform",
        "Region-Based Property Search",
        "Category-Driven Listings UX",
        "Project Discovery Experience",
        "Conversion-Focused Property Browsing",
        "Marketplace Lead Flow",
        "Buy Property",
        "Rent Property",
        "Sell Property",
        "Project Directory",
        "Video Tours",
        "Dedicated Buying Agent",
        "Free Property Listing",
        "Premium Listing Upgrade",
        "Metro Manila",
        "Calabarzon",
        "Central Visayas",
        "Central Luzon",
        "Western Visayas",
        "Condos",
        "Houses"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Vita Architecture",
      "description": "Vita Architecture is an architecture and design-focused studio platform built to showcase crafted residential, hospitality, and healthcare projects through a visually driven portfolio experience. I worked on presenting project-led storytelling, studio credibility, editorial content, and conversion-oriented contact flows designed to support client trust, design discovery, and premium architectural lead generation.",
      "tags": [
      ],
      "href": "https://vitaarchitecture.com/",
      "rating": 5,
      "badge": "Architecture",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/vitaarchitecture.png",
      "skillTags": [
        "Vue.js",
        "Nuxt.js",
        "Three.js"
      ],
      "detailTags": [
        "Architecture Studio",
        "Residential Architecture",
        "Hospitality Design",
        "Healthcare Design",
        "Portfolio Website",
        "Design Studio",
        "Lead Generation",
        "Architectural Visualization",
        "Architecture Portfolio Platform",
        "Project-Led Showcase UX",
        "Studio Credibility Presentation",
        "Editorial Design Website",
        "Conversion-Focused Contact Flow",
        "Premium Visual Storytelling",
        "Residential Projects",
        "Healthcare Projects",
        "Hospitality Projects",
        "Project Gallery",
        "Studio About Page",
        "Journal",
        "Latest News",
        "Awards & Publications",
        "Contact Form",
        "London Office",
        "Betchworth Office",
        "Croydon Location",
        "214 Projects",
        "10 Countries Worked In",
        "Founded 2016"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "WatchWise",
      "description": "WatchWise is an entertainment discovery and watchlist platform focused on helping users search, organize, and explore movies and TV content through a clean, community-driven experience. I worked on presenting personalized discovery flows, filter-based media search, social feed interaction, and user-library journeys designed to support content tracking, watch planning, and lightweight community engagement.",
      "tags": [
      ],
      "href": "https://watch-wise-7t72.vercel.app/",
      "rating": 5,
      "badge": "Entertainment Platform",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/watchwise.png",
      "skillTags": [
        "Next.js",
        "Tailwind CSS"
      ],
      "detailTags": [
        "Entertainment Platform",
        "Media Discovery",
        "Watchlist App",
        "Community Feed",
        "Search Platform",
        "TV & Movie Platform",
        "User Library",
        "Web Application",
        "Media Discovery Platform",
        "Filter-Based Search UX",
        "Community-Driven Interface",
        "Personal Library Experience",
        "Authentication Flow",
        "Responsive Entertainment Web App",
        "Discover Page",
        "Movie Search",
        "TV Search",
        "Title & Keyword Search",
        "Genre Browsing",
        "Year Filter",
        "Minimum Rating Filter",
        "Sort by Popularity",
        "Sort by Rating",
        "Sort by Newest",
        "Community Feed",
        "Watchlist",
        "Completed Items",
        "Favorites",
        "Google Sign-In"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "REV Productions (San Diego, California)",
      "description": "REV Productions is a real estate media production platform built to help agents market listings through photography, videography, drone content, and branded property media. I worked on service-led booking flows, trust-focused visual storytelling, testimonial-driven credibility, and conversion-oriented marketing experiences designed to help realtors elevate listing presentation, increase exposure, and strengthen their personal brand.",
      "tags": [
      ],
      "href": "https://www.revvideoproductions.com/",
      "rating": 5,
      "badge": "Media Production",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/revproductions.png",
      "skillTags": [
        "React",
        "Next.js",
        "Three.js",
        "LiteSpeed"
      ],
      "detailTags": [
        "Real Estate Media",
        "Media Production",
        "Video Production",
        "Photography",
        "Drone Services",
        "Brand Marketing",
        "Lead Generation",
        "Visual Content",
        "Service Booking Platform",
        "Real Estate Media UX",
        "Visual Portfolio Presentation",
        "Testimonial-Driven Trust Design",
        "Conversion-Focused Service Website",
        "Brand-Led Marketing Experience",
        "Real Estate Photography",
        "Real Estate Videography",
        "Drone Footage",
        "Luxury Listing Media",
        "Book Your Package",
        "Meet The Team",
        "Testimonials",
        "Property Listing Pages",
        "3D Tour Support",
        "Video Tour Support",
        "Map Integration",
        "Brand Building",
        "Agent Marketing",
        "San Diego Realtors",
        "End-to-End Media Service"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Live Free Armory (Palm Bay, Florida)",
      "description": "Live Free Armory is a firearms manufacturing and e-commerce platform focused on branded pistols, rifles, components, and customer support resources through a direct-to-consumer and dealer-oriented web experience. I worked on presenting product-led catalog flows, trust-focused manufacturing messaging, dealer and customer support journeys, and conversion-oriented commerce interactions designed to support product discovery, brand credibility, and post-purchase service access.",
      "tags": [
      ],
      "href": "https://livefreearmory.com/",
      "rating": 5,
      "badge": "E-Commerce",
      "categories": [
        "Web",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/livefreearmory.png",
      "skillTags": [
        "Vue.js",
        "reCAPTCHA",
        "GA4",
        "Facebook Pixel",
        "Google Tag Manager",
        "HSTS"
      ],
      "detailTags": [
        "Firearms Brand",
        "E-Commerce",
        "Manufacturing Platform",
        "Retail Catalog",
        "Dealer Support",
        "Product Support",
        "Direct-to-Consumer",
        "Industrial Brand",
        "Product Catalog Platform",
        "Direct-to-Consumer Commerce",
        "Dealer-Focused Web Experience",
        "Support Resource Architecture",
        "Trust-Focused Brand Presentation",
        "Conversion-Oriented Product Discovery",
        "Pistols",
        "Rifles",
        "Accessories",
        "Dealer Support",
        "Find A Dealer",
        "Warranty",
        "Owners Manuals",
        "Refund & Return Policy",
        "FAQ",
        "Product Support",
        "Technical Questions",
        "Veteran Operated",
        "Palm Bay Florida",
        "Support Contact",
        "Wait List"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "IAMAI",
      "description": "IAMAI is an AI-powered education and tutoring platform focused on personalized study guides, practice tests, tutor workflows, and student progress management through a streamlined digital learning experience. I worked on presenting AI-assisted study support, tutor-facing management flows, structured learning interactions, and conversion-oriented education journeys designed to help students prepare more efficiently while giving tutors better tools for planning, tracking, and delivering support.",
      "tags": [
      ],
      "href": "https://iamai.co/",
      "rating": 5,
      "badge": "EdTech",
      "categories": [
        "AI/Data",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/iamai.png",
      "skillTags": [
        "React",
        "Emotion",
        "PWA",
        "Amazon Web Services",
        "Amazon S3"
      ],
      "detailTags": [
        "EdTech",
        "AI Platform",
        "Tutoring Platform",
        "Learning Platform",
        "Study Tools",
        "Education SaaS",
        "Student Management",
        "Practice Testing",
        "AI Learning Platform",
        "Tutor CRM",
        "Student Progress Tracking",
        "Practice Test Experience",
        "Tutor Workflow Management",
        "Personalized Study Support",
        "Personalized Study Guides",
        "Practice Tests",
        "Review Assessments",
        "Instant Feedback",
        "Tutor Partnerships",
        "AI Lesson Plans",
        "Practice Problem Generation",
        "Student Management",
        "Session Scheduling",
        "Progress Tracking",
        "Study Material Generation",
        "Tutor CRM",
        "Apply as Tutor",
        "Learning Support",
        "Schedule Organization"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "PactFlow",
      "description": "PactFlow is a freelancer operations platform focused on managing contracts, generating invoices, collecting online payments, and automating payment reminders through a streamlined business workflow. I worked on presenting service-led freelancer tooling, trust-focused financial workflow messaging, and conversion-oriented SaaS interactions designed to help independent professionals handle agreements, billing, and payments more efficiently.",
      "tags": [
      ],
      "href": "https://pactflow.it/",
      "rating": 5,
      "badge": "Freelancer SaaS",
      "categories": [
        "Web",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/pactflow.png",
      "skillTags": [
        "React",
        "Tailwind CSS"
      ],
      "detailTags": [
        "Freelancer SaaS",
        "Contract Management",
        "Invoicing Platform",
        "Online Payments",
        "Stripe Integration",
        "Billing Automation",
        "Productivity Platform",
        "Business Operations",
        "Freelancer Workflow Platform",
        "Contract & Invoice Management",
        "Stripe Payment Flow",
        "Billing Automation UX",
        "Trust-Focused SaaS Positioning",
        "Conversion-Focused Product Website",
        "Contract Creation",
        "PDF Invoice Generation",
        "Online Payments",
        "Stripe Payments",
        "Automatic Payment Reminders",
        "Freelancer Management",
        "Billing Workflow",
        "Client Payment Collection",
        "Agreement Handling",
        "Free to Start"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "The Scent Stories (Mumbai, India)",
      "description": "The Scent Stories is a luxury fragrance e-commerce platform focused on perfume discovery through miniatures, samples, pocket perfumes, testers, and full-size retail packs. I worked on presenting category-led product discovery, trust-focused fragrance storytelling, gift-oriented merchandising, and conversion-focused storefront flows designed to help customers explore designer and niche scents more confidently before committing to full-size purchases.",
      "tags": [
      ],
      "href": "https://thescentstories.com",
      "rating": 5,
      "badge": "E-Commerce",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/thescentstories.png",
      "skillTags": [
      ],
      "detailTags": [
        "E-Commerce",
        "Luxury Fragrances",
        "Perfume Store",
        "Beauty Retail",
        "Product Discovery",
        "Gift Store",
        "Online Store",
        "Retail Catalog",
        "E-Commerce Platform",
        "Category-Driven Storefront",
        "Fragrance Discovery UX",
        "Gift-Oriented Merchandising",
        "Beauty Retail Experience",
        "Conversion-Focused Shopping",
        "Vials & Samples",
        "Miniatures",
        "Pocket Perfumes",
        "Retail Packs",
        "Testers",
        "Gift Sets",
        "Discovery Set",
        "Skin Care",
        "Request A Fragrance",
        "For Women",
        "For Men",
        "Brand Browsing",
        "Signature Points",
        "Free Shipping",
        "Dispatch Within 48 Hours"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Sueno Tattoo (Silver Spring, Maryland, USA)",
      "description": "Sueno Tattoo is a custom tattoo studio platform focused on original tattoo design, cover-ups, and professional aftercare support in Silver Spring, Maryland. I worked on presenting a service-led studio experience, highlighting artist credibility, visual portfolio work, client reviews, consultation-based conversion flows, and specialty offerings that make it easier for customers to explore custom tattoo services with confidence.",
      "tags": [
      ],
      "href": "https://www.suenotattoo.com/",
      "rating": 5,
      "badge": "Tattoo Studio",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/sueno-tattoo.png",
      "skillTags": [
        "Next.js",
        "Tailwind CSS",        
        "Framer Motion"
      ],
      "detailTags": [
        "Tattoo Studio",
        "Custom Tattoos",
        "Cover-Ups",
        "Fine Line Tattoos",
        "Realism Tattoos",
        "Black & Grey",
        "Lead Generation",
        "Portfolio Showcase",
        "Service-Led Studio Website",
        "Artist Portfolio Presentation",
        "Consultation-Focused Booking Flow",
        "Trust-Focused Review Design",
        "Aftercare Support UX",
        "Conversion-Oriented Local Business Website",
        "Custom Tattoo Design",
        "Cover-Ups",
        "Fine Line",
        "Realism",
        "Black & Grey",
        "Traditional American",
        "Gallery",
        "Flash Tattoos",
        "Body Jewelry",
        "Free Consultation",
        "Online Booking",
        "Aftercare Guide",
        "Client Reviews",
        "Loyalty Program",
        "Dream Ink AI App",
        "Contact Page",
        "Silver Spring Studio"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Clive Westcott Photography (Blandford Forum, Dorset, England)",
      "description": "Clive Westcott Photography is a Dorset-based photography platform focused on weddings, portraits, family sessions, and specialist shoots across the South West. I worked on presenting a service-led personal brand experience, highlighting broad photography offerings, local trust, portfolio-driven storytelling, and direct inquiry flows that help individuals, couples, and families book sessions with confidence.",
      "tags": [
      ],
      "href": "https://www.clivewestcottphotography.co.uk/",
      "rating": 5,
      "badge": "Photography Services",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/clive-westcott-photography.png",
      "skillTags": [
        "Vue.js",
        "Nuxt.js",
        "BitPay",
        "reCAPTCHA",
        "CRM",
        "HighLevel"
      ],
      "detailTags": [
        "Photography",
        "Wedding Photography",
        "Portrait Photography",
        "Family Photography",
        "Headshots",
        "Boudoir Photography",
        "Pet Photography",
        "Lead Generation",
        "Service-Led Personal Brand Website",
        "Photography Portfolio Presentation",
        "Local Service Area UX",
        "Direct Inquiry Contact Flow",
        "Review-Driven Trust Design",
        "Multi-Service Booking Website",
        "Wedding Photography",
        "Engagement & Proposal",
        "Family & Group Shoots",
        "Birthday Shoots",
        "Mother & Baby",
        "Maternity",
        "Portrait & Header",
        "Model Portfolio & Coaching",
        "Urban/Street",
        "Fashion",
        "Boudoir",
        "Actor Headshots",
        "Pet Photography",
        "Client Photoshoots",
        "Reviews",
        "Vouchers",
        "Blog",
        "Phone Support",
        "Email Support",
        "Facebook",
        "Instagram",
        "Dorset Coverage"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "ORIGINALIS",
      "description": "ORIGINALIS is a contemporary art gallery platform focused on showcasing and selling original artwork from both emerging and established artists. I worked on presenting a clean gallery-led discovery experience, highlighting artist visibility, original-only positioning, and a curated browsing flow that helps collectors explore standout contemporary works with clarity and confidence.",
      "tags": [
      ],
      "href": "https://originalisart.com/",
      "rating": 5,
      "badge": "Contemporary Art Gallery",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/originalis.png",
      "skillTags": [
        "React",
        "Leaflet Maps"
      ],
      "detailTags": [
        "Art Gallery",
        "Contemporary Art",
        "Original Artwork",
        "Artist Showcase",
        "Online Gallery",
        "Curated Art Platform",
        "Art Discovery",
        "Art Sales",
        "Online Art Gallery",
        "Curated Artwork Discovery",
        "Artist Showcase Platform",
        "Original-Only Brand Positioning",
        "Gallery-Led Browsing UX",
        "Contemporary Art Presentation",
        "Contemporary Art Gallery",
        "Only Original Artwork",
        "Artist Discovery",
        "Artwork Browsing",
        "Emerging Artists",
        "Established Artists",
        "17 Artists",
        "294 Artworks",
        "Gallery Status Coming Soon",
        "Locations Page",
        "Contact Page",
        "info@originalisart.com"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Lulus (California, USA)",
      "description": "Lulus is a fashion e-commerce platform focused on women’s clothing, shoes, accessories, and occasion-driven shopping experiences. I worked on presenting a product-led retail experience, highlighting category-based browsing, event-specific collections, loyalty features, bridal support, and conversion-focused customer service flows that help shoppers find styles for everyday wear and milestone occasions with confidence.",
      "tags": [
      ],
      "href": "https://www.lulus.com/",
      "rating": 5,
      "badge": "Fashion E-Commerce",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/lulus.png",
      "skillTags": [
        "Vue.js",
        "Nuxt.js",
        "PerimeterX Security",
        "Paas",
        "Amazon Web Services",
        "A/B Testing",
        "Webpack",
        "PWA",
        "Amazon S3",
      ],
      "detailTags": [
        "E-Commerce",
        "Fashion Retail",
        "Women's Clothing",
        "Occasion Wear",
        "Dresses",
        "Shoes",
        "Accessories",
        "Direct-to-Consumer",
        "E-Commerce Storefront",
        "Occasion-Based Shopping UX",
        "Category-Driven Product Navigation",
        "Loyalty & Rewards Experience",
        "Bridal Support Flow",
        "Conversion-Focused Customer Service",
        "Women's Dresses",
        "Wedding Guest Dresses",
        "Prom Dresses",
        "Formal Dresses",
        "Bridesmaid Dresses",
        "Graduation Dresses",
        "Shoes",
        "Accessories",
        "Sale",
        "Free US Standard Shipping",
        "Love Rewards",
        "Bridal Concierge",
        "Gift Cards",
        "Returns & Exchanges",
        "Wholesale",
        "Investor Relations",
        "Live Chat",
        "Stylist Chat",
        "Phone Support",
        "Email Support"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Mango (Barcelona, Spain)",
      "description": "Mango is a Barcelona-founded fashion e-commerce platform focused on apparel, accessories, and home products across women, men, teen, kids, and home categories. I worked on presenting a product-led omnichannel retail experience, highlighting multi-category shopping, loyalty-driven engagement, store discovery, and conversion-focused support flows that help customers browse seasonal collections, manage purchases, and shop both online and in store with confidence.",
      "tags": [
      ],
      "href": "https://www.mango.com/",
      "rating": 5,
      "badge": "Fashion E-Commerce",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/mango.png",
      "skillTags": [
        "Next.js",
        "React",
        "Akamai CDN"
      ],
      "detailTags": [
        "E-Commerce",
        "Fashion Retail",
        "Women's Fashion",
        "Men's Fashion",
        "Teen Fashion",
        "Kids Fashion",
        "Home Products",
        "Loyalty Program",
        "Multi-Category Fashion Storefront",
        "Omnichannel Retail Experience",
        "Collection-Based Product Navigation",
        "Loyalty Program UX",
        "Store Locator Integration",
        "Promotion & Newsletter Flow",
        "Women",
        "Men",
        "Teen",
        "Kids",
        "Home",
        "Wishlist",
        "Shopping Bag",
        "Gift Card",
        "Returns",
        "Store Locator",
        "Mango likes you Club",
        "Mango Outlet",
        "My Purchases",
        "Chatbot Support",
        "Newsletter Signup",
        "Instagram",
        "Facebook",
        "YouTube",
        "TikTok",
        "Pinterest",
        "X",
        "LinkedIn"
      ],
      "developmentDate": "2025"
    },

    {
      "title": "Hattrick247",
      "description": "Hattrick247 is an online betting and casino platform focused on sportsbook access, in-play wagering, casino games, and provider-led gaming sections. I worked on presenting a utility-led betting experience, highlighting quick entry into sports, live betting, casino content, and game-provider sections through a streamlined action-oriented user journey.",
      "tags": [
      ],
      "href": "https://hattrick247.com/",
      "rating": 5,
      "badge": "Sportsbook & Casino",
      "categories": [
        "Web"
      ],
      "image": "/assets/projects/hattrick247.png",
      "skillTags": [
        "React",
        "Node.js",
        "Express",
        "Material UI",
        "Emotion",
        "Cloudflare",
        "PWA"
      ],
      "detailTags": [
        "Sports Betting",
        "Betting Exchange",
        "Online Casino",
        "In-Play Betting",
        "Casino Games",
        "Sportsbook",
        "Gaming Platform",
        "Web Platform",
        "Betting Platform",
        "Sportsbook UX",
        "In-Play Betting Navigation",
        "Casino Section Architecture",
        "Provider-Based Game Navigation",
        "Action-Oriented Product Design",
        "Sports",
        "In-Play",
        "Casino",
        "Betting Exchange",
        "Online Casino",
        "Evolution",
        "Spribe",
        "Casino Games",
        "18+ Disclaimer",
        "Responsible Gaming Messaging",
        "JavaScript Web App"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Go Ape (United Kingdom)",
      "description": "Go Ape is an outdoor adventure platform focused on high ropes, zip lines, forest activities, and group experiences across multiple UK locations. I worked on presenting an activity-led brand experience, highlighting adventure discovery, location-based booking, school and group offerings, and conversion-focused journey paths that help families, thrill seekers, and teams find and book outdoor experiences with confidence.",
      "tags": [
      ],
      "href": "https://goape.co.uk/",
      "rating": 5,
      "badge": "Outdoor Adventure",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/go-ape.png",
      "skillTags": [
        "Astro",
        "Live chat",
        "CRM",
        "Intercom",
        "Tailwind CSS",
        "Google Maps"
      ],
      "detailTags": [
        "Outdoor Adventure",
        "High Ropes",
        "Zip Lines",
        "Family Activities",
        "Group Bookings",
        "School Trips",
        "Activity Booking",
        "Multi-Location Brand",
        "Adventure Booking Platform",
        "Location-Based Experience Discovery",
        "Activity-Led Service Website",
        "Group & School Booking UX",
        "Multi-Location Brand Navigation",
        "Conversion-Focused Booking Flow",
        "Treetop Challenge",
        "Challenge Plus",
        "Treetop Adventure Plus",
        "Treetop Adventure",
        "Nets Adventure",
        "Zip Trekking Adventure",
        "The Plummet",
        "Forest Segway",
        "Forest Biking",
        "Mini Land Rovers",
        "Axe Throwing",
        "Archery Tag",
        "Escape Room",
        "Zip Line Experience",
        "Birthday Parties",
        "School & Education Trips",
        "Group Bookings",
        "Gift Vouchers",
        "Annual Pass",
        "Student Discount",
        "Employee-Owned Business",
        "50,000+ Five-Star Reviews"
      ],
      "developmentDate": "2025"
    },
  ],
  "skills": [
    {
      "name": "React",
      "icon": "/assets/skills/react.svg"
    },
    {
      "name": "Next.js",
      "icon": "/assets/skills/nextjs.webp"
    },
    {
      "name": "Vue",
      "icon": "/assets/skills/vue.webp"
    },
    {
      "name": "JavaScript",
      "icon": "/assets/skills/javascript.svg"
    },
    {
      "name": "TypeScript",
      "icon": "/assets/skills/typescript.svg"
    },
    {
      "name": "Python",
      "icon": "/assets/skills/python.webp"
    },
    {
      "name": "HTML",
      "icon": "/assets/skills/html.svg"
    },
    {
      "name": "CSS",
      "icon": "/assets/skills/css.svg"
    },
    {
      "name": "TailwindCSS",
      "icon": "/assets/skills/tailwindcss.jpg"
    },
    {
      "name": "SASS",
      "icon": "/assets/skills/sass.svg"
    },
    {
      "name": "Redux Toolkit",
      "icon": "/assets/skills/redux.svg"
    },
    {
      "name": "Node.js",
      "icon": "/assets/skills/nodejs.svg"
    },
    {
      "name": "Express.js",
      "icon": "/assets/skills/express.svg"
    },
    {
      "name": "Socket.io",
      "icon": "/assets/skills/socket-io.webp"
    },
    {
      "name": "Nest.js",
      "icon": "/assets/skills/nestjs.svg"
    },
    {
      "name": "Solana",
      "icon": "/assets/skills/solana.webp"
    },
    {
      "name": "GetX",
      "icon": "/assets/skills/getx.webp"
    },
    {
      "name": "MongoDB",
      "icon": "/assets/skills/mongodb.svg"
    },
    {
      "name": "PostgreSQL",
      "icon": "/assets/skills/postgresql.svg"
    },
    {
      "name": "MySQL",
      "icon": "/assets/skills/mysql.svg"
    },
    {
      "name": "Docker",
      "icon": "/assets/skills/docker.webp"
    },
    {
      "name": "AWS",
      "icon": "/assets/skills/aws.svg"
    },
    {
      "name": "Git",
      "icon": "/assets/skills/git.svg"
    },
    {
      "name": "GitHub",
      "icon": "/assets/skills/github.svg"
    },
    {
      "name": "Firebase",
      "icon": "/assets/skills/firebase.svg"
    },
    {
      "name": "Ubuntu",
      "icon": "/assets/skills/ubuntu.webp"
    },
    {
      "name": "Problem Solving",
      "icon": "/assets/skills/logical-thinking.webp"
    },
    {
      "name": "Collaboration",
      "icon": "/assets/skills/collaboration.webp"
    },
    {
      "name": "Analytical Skills",
      "icon": "/assets/skills/analytical-skills.webp"
    }
  ],
  "contact": {
    "email": "hello@yourdomain.com",
    "location": "Remote · Available worldwide",
    "calendarUrl": "#",
    "githubUrl": "#",
    "linkedinUrl": "#"
  },
  "profileImage": "/assets/profile/portrait.png"
} as const;
