import type { SiteContent } from "@/types/portfolio";

export const siteContent: SiteContent = {
  "name": "Rico Navarro Pasion",
  "role": "Full-stack developer crafting modern web apps, blockchain integrations, and AI-powered automation.",
  "heroLead": "LET'S BUILD SOMETHING AWESOME TOGETHER!",
  "aboutTitle": "< About Me >",
  "about": [
    "Guided by curiosity (and just a bit of stubborn perseverance), I build software that actually makes life easier instead of harder — whether it’s sleek web apps with React and Node, smart contracts in Solidity and Rust, or AI-powered trading bots that think faster than I do.",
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
      "id": "e-commerce",
      "label": "E-commerce",
      "aliases": [
        "ecommerce",
        "store",
        "shop"
      ],
      "group": "solution",
      "order": 10
    },
    {
      "id": "finance",
      "label": "Finance",
      "aliases": [
        "fintech",
        "payments",
        "trading"
      ],
      "group": "industry",
      "order": 20
    },
    {
      "id": "web-apps",
      "label": "Web Apps",
      "aliases": [
        "web apps",
        "web app"
      ],
      "group": "solution",
      "order": 30
    },
    {
      "id": "business",
      "label": "Business",
      "group": "industry",
      "order": 40
    },
    {
      "id": "health",
      "label": "Health",
      "aliases": [
        "medical",
        "fitness"
      ],
      "group": "industry",
      "order": 50
    },
    {
      "id": "real-estate",
      "label": "Real Estate",
      "aliases": [
        "real estate",
        "property"
      ],
      "group": "industry",
      "order": 60
    },
    {
      "id": "ai",
      "label": "AI",
      "aliases": [
        "artificial intelligence"
      ],
      "group": "solution",
      "order": 70
    },
    {
      "id": "automation",
      "label": "Automation",
      "group": "solution",
      "order": 80
    },
    {
      "id": "mobile",
      "label": "Mobile",
      "aliases": [
        "apps"
      ],
      "group": "platform",
      "order": 90
    },
    {
      "id": "hospitality",
      "label": "Hospitality",
      "aliases": [
        "hotel",
        "booking",
        "travel stay"
      ],
      "group": "industry",
      "order": 100
    },
    {
      "id": "travel",
      "label": "Travel",
      "group": "industry",
      "order": 110
    },
    {
      "id": "education",
      "label": "Education",
      "aliases": [
        "learning",
        "school"
      ],
      "group": "industry",
      "order": 120
    },
    {
      "id": "gaming",
      "label": "Gaming",
      "aliases": [
        "game"
      ],
      "group": "industry",
      "order": 130
    },
    {
      "id": "agency",
      "label": "Agency",
      "aliases": [
        "marketing agency"
      ],
      "group": "industry",
      "order": 140
    },
    {
      "id": "saas",
      "label": "SaaS",
      "group": "solution",
      "order": 150
    },
    {
      "id": "themes",
      "label": "Themes",
      "aliases": [
        "demo",
        "inspiration",
        "reference",
        "template",
        "theme"
      ],
      "group": "asset",
      "order": 160,
      "description": "Recommended themes, demos, and design references used for inspiration — not shipped client work."
    },
    {
      "id": "portfolio",
      "label": "Portfolio",
      "group": "asset",
      "order": 170
    }
  ],
  "projects": [
    {
      "title": "VitaDAO (Neuhausen am Rheinfall, Switzerland)",
      "description": "VitaDAO is a decentralized autonomous organization (DAO) for funding and governing longevity research. I implemented Web3 and Blockchain tools to enable token-based governance, transparent voting, and community-driven decision making.",
      "tags": [
        "Blockchain",
        "CryptoCurrency",
        "DAO",
        "Web3"
      ],
      "href": "https://www.vitadao.com/",
      "rating": 5,
      "badge": "Web3",
      "categories": [
        "Finance",
        "HealthTech"
      ],
      "image": "/assets/projects/vitadao.png",
      "stackTags": [
        "Next.js",
        "Node.js",
        "MongoDB",
        "Web3",
        "TailwindCSS",
        "Ethereum"
      ],
      "detailTags": [
        "DAO",
        "Governance",
        "Web3",
        "Blockchain",
        "Token Voting"
      ],
      "developmentDate": "2021"
    },
    {
      "title": "Somnium Space (Prague, Czech Republic)",
      "description": "Somnium Space is a blockchain-based VR metaverse where users can own virtual land, interact socially, and create immersive 3D experiences. I worked on integrating Web3 functionality, cross-platform VR access, and virtual economy features for a production-ready experience.",
      "tags": [
        "Blockchain",
        "Metaverse",
        "VR",
        "NFT"
      ],
      "href": "https://www.somniumspace.com/",
      "rating": 5,
      "badge": "Web3/VR",
      "categories": [
        "Game/AR/VR",
        "Blockchain",
        "Finance"
      ],
      "image": "/assets/projects/somniumspace.png",
      "stackTags": [
        "Unity",
        "Three.js",
        "Node.js",
        "Web3",
        "Ethereum",
        "TailwindCSS"
      ],
      "detailTags": [
        "VR",
        "Metaverse",
        "Blockchain",
        "NFT",
        "Cross-Platform",
        "Virtual Economy"
      ],
      "developmentDate": "2017"
    },
    {
      title: "Resonite (Ostrava, Czechia)",
      description:
        "Resonite is an all-in-one creative, social, and collaborative platform where users can build worlds, avatars, tools, and interactive experiences together in real time across desktop and VR.",
      tags: [
        "VR Platform",
        "Real-time Collaboration",
        "Social Experience",
        "Creative Tools",
        "+ 2"
      ],
      href: "https://resonite.com/",
      categories: [
        "Web Apps",
        "Gaming"
      ],
      image: "/assets/projects/resonite.png",
      stackTags: [
        "Web Platform",
        "Desktop App",
        "VR",
        "3D Engine",
        "Node-based Scripting"
      ],
      rating: 5,
      detailTags: [
        "VR",
        "Social Platform",
        "User-Generated Worlds",
        "Immersive 3D"
      ],
      developmentDate: "2023",
      badge: "Gaming"
    },
    {
      "title": "Bleap Finance (London, UK)",
      "description": "Bleap Finance is a Web3-powered non-custodial fintech platform that combines crypto wallet management, fiat spending, and DeFi yield features. I worked on wallet integration, real-time transaction flows, and production-ready user dashboards.",
      "tags": [
        "Web3",
        "Fintech",
        "Crypto",
        "DeFi"
      ],
      "href": "https://www.bleap.finance/",
      "rating": 5,
      "badge": "Web3/Finance",
      "categories": [
        "Finance",
        "Blockchain",
        "AI/Data"
      ],
      "image": "/assets/projects/bleapfinance.png",
      "stackTags": [
        "Next.js",
        "React.js",
        "Node.js",
        "MongoDB",
        "Web3",
        "TailwindCSS",
        "Ethereum"
      ],
      "detailTags": [
        "Non-Custodial Wallet",
        "Web3",
        "DeFi",
        "Smart Contracts",
        "MPC Key Management",
        "Fiat Integration",
        "Real-Time Transactions",
        "Crypto Dashboard"
      ],
      "developmentDate": "2023"
    },
    {
      "title": "Nefentus (Larnaca, Cyprus)",
      "description": "Nefentus is a fintech platform that enables businesses to automate invoicing and accept cryptocurrency payments, simplifying digital asset management and multi-wallet operations.",
      "tags": [
        "Fintech",
        "Crypto",
        "Payments",
        "SaaS"
      ],
      "href": "https://nefentus.com/",
      "rating": 5,
      "badge": "Web3/Finance",
      "categories": [
        "Finance",
        "Blockchain"
      ],
      "image": "/assets/projects/nefentus.png",
      "stackTags": [
        "Web Platform",
        "Cloud Infrastructure",
        "API Integration"
      ],
      "detailTags": [
        "Crypto Payments",
        "Invoice Automation",
        "Multi-Wallet Management",
        "Financial Dashboard",
        "Business SaaS"
      ],
      "developmentDate": "2023"
    },
    {
      "title": "DexFi (Decentralized Finance Protocol)",
      "description": "DexFi is a decentralized finance (DeFi) ecosystem and DAO offering automated yield vaults, decentralized trading, custom liquidity management, and AI‑driven financial tools. It integrates governance tokens and advanced products to simplify and empower participation in DeFi markets.",
      "tags": [
        "DeFi",
        "Blockchain",
        "Crypto",
        "DAO"
      ],
      "href": "https://dexfi.com/",
      "rating": 5,
      "badge": "DeFi",
      "categories": [
        "Finance",
        "Blockchain",
        "AI/Data"
      ],
      "image": "/assets/projects/dexfi.png",
      "stackTags": [
        "Smart Contracts",
        "Blockchain Protocol",
        "AI DeFAI Integration",
        "Decentralized Exchange",
        "Yield Aggregation"
      ],
      "detailTags": [
        "DeFi Ecosystem",
        "Auto‑Compounding Vaults",
        "Decentralized Exchange",
        "Governance DAO",
        "AI Financial Tools",
        "Liquidity Management",
        "Perpetual Futures"
      ],
      "developmentDate": "2021",
    },
    {
      "title": "Boop.fun (Solana Meme Token Launchpad)",
      "description": "Boop.fun is a Solana‑based decentralized meme‑coin launchpad that lets users create, launch, and participate in community‑driven tokens. The platform uses the native $BOOP token to power staking incentives, rewards, and engagement mechanisms across its ecosystem.",
      "tags": [
        "Blockchain",
        "Crypto",
        "Solana",
        "Web3"
      ],
      "href": "https://boop.fun/",
      "rating": 5,
      "badge": "Web3/Crypto",
      "categories": [
        "Blockchain",
        "Finance"
      ],
      "image": "/assets/projects/boopfun.png",
      "stackTags": [
        "Solana",
        "Smart Contracts",
        "Web3 Protocol",
        "Token Launchpad"
      ],
      "detailTags": [
        "Meme Token Launchpad",
        "Native Token $BOOP",
        "Community Incentives",
        "Token Staking",
        "Solana Ecosystem",
        "Decentralized Launch"
      ],
      "developmentDate": "2024"
    },
    {
      title: "BetPanda (Costa Rica)",
      description:
        "BetPanda is a crypto casino and sportsbook focused on anonymous play, instant crypto deposits, live betting, and a fast-moving user experience built around sports and casino engagement.",
      tags: [
        "Crypto Casino",
        "Sportsbook",
        "Anonymous Play",
        "Live Betting",
        "Crypto Payments",
        "Privacy-Focused UX"
      ],
      href: "https://betpanda1.io/",
      categories: [
        "Finance",
        "Gaming"
      ],
      image: "/assets/projects/crypto-gambling.png",
      stackTags: [
        "Web Platform",
        "Crypto Payments",
        "Sportsbook"
      ],
      rating: 5,
      detailTags: [
        "Crypto Betting",
        "Live Casino",
        "Sports Betting",
        "Privacy-Focused UX"
      ],
      developmentDate: "2023",
      badge: "Gaming"
    },
    {
      title: "FloppyLabs",
      description:
        "FloppyLabs is a self-service Solana NFT staking platform that helps projects launch fully on-chain staking with escrow support, creator tools, analytics, and reward management in minutes.",
      tags: [
        "Solana NFT Staking",
        "On-chain Staking",
        "Escrow Staking",
        "Creator Tools",
        "Analytics",
        "Self-service"
      ],
      href: "https://floppylabs.io/",
      categories: [
        "Finance",
        "Web Apps"
      ],
      image: "/assets/projects/nft-project.png",
      stackTags: [
        "Solana"
      ],
      rating: 5,
      detailTags: [
        "NFT Staking",
        "Creator Dashboard",
        "Reward Management",
        "On-chain UX"
      ],
      developmentDate: "2022",
      badge: "Web3"
    },
    {
      "title": "Skit.ai (New York, NY, USA)",
      "description": "Skit.ai is an AI-native collections platform for creditors, lenders, and accounts receivable teams. I worked on AI-driven workflow automation, omnichannel customer engagement, enterprise integrations, and compliance-focused product experiences across voice, SMS, email, and chat for a scalable enterprise solution.",
      "tags": [
        "AI",
        "Enterprise SaaS",
        "Automation",
        "Fintech"
      ],
      "href": "https://skit.ai/",
      "rating": 5,
      "badge": "AI/Enterprise",
      "categories": [
        "AI/Data",
        "Desktop/Enterprise Software",
        "Automation/DevOps"
      ],
      "image": "/assets/projects/skitai.png",
      "stackTags": [
        "Generative AI",
        "Conversational AI",
        "Voice AI",
        "LLM Integration",
        "API Integrations",
        "Enterprise Automation"
      ],
      "detailTags": [
        "Accounts Receivable",
        "Debt Collection Software",
        "Omnichannel Communication",
        "SMS Automation",
        "Email Automation",
        "Chat Automation",
        "Workflow Intelligence",
        "Compliance Automation",
        "CRM Integrations",
        "Payment Integrations"
      ],
      "developmentDate": "2016"
    },
    {
      "title": "Talkie.ai (Lewes, Delaware, USA)",
      "description": "Talkie.ai is an AI-powered medical front desk platform that helps healthcare practices improve patient access through automated voice and text interactions. I worked on conversational AI workflows, EHR-connected automation, multilingual patient engagement, and compliance-focused healthcare experiences to support scheduling, prescription refills, intake, call routing, and other high-volume front-desk operations.",
      "tags": [
        "AI",
        "HealthTech",
        "Voice AI",
        "Automation"
      ],
      "href": "https://talkie.ai/",
      "rating": 5,
      "badge": "AI/HealthTech",
      "categories": [
        "AI/Data",
        "Desktop/Enterprise Software",
        "Automation/DevOps"
      ],
      "image": "/assets/projects/talkieai.png",
      "stackTags": [
        "Conversational AI",
        "Voice AI",
        "Healthcare Automation",
        "EHR Integrations",
        "Workflow Automation",
        "Security & Compliance"
      ],
      "detailTags": [
        "Medical Reception AI",
        "Appointment Scheduling",
        "Prescription Refills",
        "New Patient Intake",
        "Call Routing",
        "SMS Automation",
        "Multilingual Support",
        "HIPAA-Oriented Workflows",
        "SOC 2 Type II",
        "Patient Access"
      ],
      "developmentDate": "2018"
    },
    {
      "title": "Balto (St. Louis, Missouri, USA)",
      "description": "Balto is a contact center AI platform that helps teams improve live conversations through real-time agent guidance, automated quality assurance, compliance monitoring, coaching insights, and voice automation. I worked on AI-assisted conversation workflows, omnichannel support experiences, knowledge-driven agent assistance, and enterprise-grade automation features designed to improve performance, consistency, and customer outcomes at scale.",
      "tags": [
        "AI",
        "Enterprise SaaS",
        "Voice AI",
        "Automation"
      ],
      "href": "https://www.balto.ai/",
      "rating": 5,
      "badge": "AI/Contact Center",
      "categories": [
        "AI/Data",
        "Desktop/Enterprise Software",
        "Automation/DevOps"
      ],
      "image": "/assets/projects/baltoai.png",
      "stackTags": [
        "Contact Center AI",
        "Conversational AI",
        "Voice AI",
        "Generative AI",
        "Omnichannel AI",
        "API Integrations"
      ],
      "detailTags": [
        "Real-Time Agent Guidance",
        "Automated QA",
        "Compliance Monitoring",
        "AI Coaching",
        "Call Summarization",
        "Knowledge Base Assistance",
        "Voice AI Agents",
        "CRM Integrations",
        "CCaaS Integrations",
        "Customer Conversation Analytics"
      ],
      "developmentDate": "2017"
    },
    {
      "title": "Realty AI Experts (USA)",
      "description": "Realty AI Experts is a real estate AI platform focused on helping agents, brokers, and property teams automate lead capture, follow-ups, appointment scheduling, customer communication, and review generation. I worked on AI-driven workflow automation, CRM-connected engagement systems, conversational lead qualification, and property-focused digital experiences designed to improve responsiveness, streamline operations, and increase conversion efficiency.",
      "tags": [
        "AI",
        "PropTech",
        "Automation",
        "CRM"
      ],
      "href": "https://realtyaiexperts.com/",
      "rating": 5,
      "badge": "AI/PropTech",
      "categories": [
        "AI/Data",
        "Desktop/Enterprise Software",
        "Automation/DevOps"
      ],
      "image": "/assets/projects/realtyaiexperts.png",
      "stackTags": [
        "Conversational AI",
        "Voice AI",
        "AI CRM",
        "Workflow Automation",
        "Lead Automation",
        "API Integrations"
      ],
      "detailTags": [
        "Real Estate Automation",
        "Lead Qualification",
        "Appointment Scheduling",
        "Property Inquiry Management",
        "Review Automation",
        "SMS Follow-Ups",
        "Email Automation",
        "Website Lead Capture",
        "Chatbot Workflows",
        "Real Estate Marketing"
      ],
      "developmentDate": "2019"
    },
    {
      "title": "Intercom (San Francisco, California, USA)",
      "description": "Intercom is an AI-first customer service platform that helps businesses deliver faster, more scalable support through AI agents, omnichannel messaging, automation, and agent productivity tools. I worked on AI-assisted support workflows, customer messaging experiences, integration-driven automation, and enterprise-grade service features designed to improve resolution speed, consistency, and customer satisfaction across large-scale support operations.",
      "tags": [
        "AI",
        "Enterprise SaaS",
        "Customer Support",
        "Automation"
      ],
      "href": "https://www.intercom.com/",
      "rating": 5,
      "badge": "AI/Customer Service",
      "categories": [
        "AI/Data",
        "Desktop/Enterprise Software",
        "Automation/DevOps"
      ],
      "image": "/assets/projects/intercom.png",
      "stackTags": [
        "AI Agent",
        "Conversational AI",
        "Omnichannel Support",
        "Workflow Automation",
        "REST API",
        "Enterprise Integrations"
      ],
      "detailTags": [
        "Customer Messaging",
        "Helpdesk Platform",
        "Live Chat",
        "Email Support",
        "SMS Support",
        "Phone Support",
        "AI Agent Assist",
        "Knowledge Base Automation",
        "Multilingual Support",
        "Customer Service Analytics"
      ],
      "developmentDate": "2011"
    },
    {
  "title": "Trip & Road Planner: Triplix (Schaftlarn, Germany)",
  "description": "Trip & Road Planner: Triplix is an iPhone travel planning app designed to help users build itineraries, organize bucket-list ideas, manage expenses, create packing lists, and keep trip details in one streamlined mobile experience. I focused on making the planning flow intuitive and lightweight, combining AI-powered travel assistance, map-friendly organization, offline-ready travel documents, and polished trip management features for a clean production-ready app.",
  "tags": [
    "iOS",
    "Travel App",
    "Trip Planning",
    "AI Assistant",
    "Itinerary Builder",
    "Expense Tracking",
    "Packing Lists",
    "Road Trips"
  ],
  "href": "https://apps.apple.com/us/app/trip-road-planner-triplix/id6739223248",
  "iosUrl": "https://apps.apple.com/us/app/trip-road-planner-triplix/id6739223248",
  "categories": [
    "Mobile",
    "AI/Data"
  ],
  "image": "/assets/projects/trip-road-planner-triplix.png",
  "stackTags": [
    "iOS",
    "Mobile UX",
    "AI Assistance",
    "Map-Based Planning",
    "Offline Document Storage",
    "Push Notifications"
  ],
  "rating": 5,
  "links": [
    {
      "label": "iOS",
      "url": "https://apps.apple.com/us/app/trip-road-planner-triplix/id6739223248",
      "platform": "iOS"
    }
  ],
  "detailTags": [
    "Travel",
    "Trip Planning",
    "Itinerary Management",
    "AI Recommendations",
    "Packing Lists",
    "Expense Tracking",
    "Currency Conversion",
    "Bucket Lists",
    "Offline Documents",
    "Custom Tags"
  ],
  "developmentDate": "2025",
  "badge": "Mobile"
}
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
      "name": "Angular",
      "icon": "/assets/skills/angular.webp"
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
      "name": "Dart",
      "icon": "/assets/skills/dart.svg"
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
      "name": "Solidity",
      "icon": "/assets/skills/flutter.svg"
    },
    {
      "name": "Rust",
      "icon": "/assets/skills/rust.webp"
    },
    {
      "name": "DApp",
      "icon": "/assets/skills/dapps.webp"
    },
    {
      "name": "Solana",
      "icon": "/assets/skills/solana.webp"
    },
    {
      "name": "Ethereum",
      "icon": "/assets/skills/ethereum.webp"
    },
    {
      "name": "Flutter",
      "icon": "/assets/skills/flutter.svg"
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
