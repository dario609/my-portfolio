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
      "id": "web",
      "label": "Web",
      "group": "platform",
      "order": 10
    },
    {
      "id": "mobile",
      "label": "Mobile",
      "group": "platform",
      "order": 20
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
      "id": "game-ar-vr",
      "label": "Game/AR/VR",
      "aliases": [
        "gaming",
        "game",
        "ar",
        "vr"
      ],
      "group": "solution",
      "order": 40
    },
    {
      "id": "blockchain-crypto",
      "label": "Blockchain/Crypto",
      "aliases": [
        "blockchain",
        "crypto",
        "web3"
      ],
      "group": "solution",
      "order": 50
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
      "title": "VitaDAO",
      "description": "VitaDAO is a decentralized science collective focused on funding and advancing longevity research through community governance, token participation, IP-NFT structures, and AI-assisted scientific workflows. I worked on Web3 product flows, governance-oriented UX, research discovery experiences, and transparent project presentation to support decentralized funding, community ownership, and stronger accessibility across the longevity ecosystem.",
      "tags": [
        "DeSci",
        "Longevity Research",
        "DAO",
        "Web3",
        "Token Governance",
        "Biotech Funding",
        "IP-NFT",
        "Ethereum"
      ],
      "href": "https://www.vitadao.com/",
      "rating": 5,
      "badge": "DeSci/Web3",
      "categories": [
        // "Blockchain/Crypto",
        "AI/Data"
      ],
      "image": "/assets/projects/vitadao.png",
      "stackTags": [
        "Ethereum",
        "DAO Governance",
        "IP-NFT",
        "Tokenomics",
        "Research Platform",
        "AI Research Tools"
      ],
      "detailTags": [
        "Longevity Research",
        "Community Funding",
        "Research Treasury",
        "VITA Token",
        "IP Tokenization",
        "Drug Discovery Support",
        "Project Voting",
        "Open Science",
        "AI Agents",
        "Decentralized Governance"
      ],
      "developmentDate": "2021"
    },

    {
      "title": "Somnium Space (Prague, Czech Republic)",
      "description": "Somnium Space is a persistent VR metaverse built around virtual land ownership, immersive social interaction, user-generated worlds, avatars, and a blockchain-powered digital economy. I worked on metaverse product flows, creator-oriented worldbuilding experiences, Web3 ownership interactions, and immersive UX designed to make exploration, creation, and digital asset participation feel more scalable and production-ready.",
      "tags": [
        "Metaverse",
        "VR",
        "Web3",
        "NFT",
        "Virtual Land",
        "Blockchain",
        "Social VR",
        "Creator Economy"
      ],
      "href": "https://somniumspace.com/",
      "rating": 5,
      "badge": "Metaverse/VR",
      "categories": [
        "Game/AR/VR",
        "Blockchain/Crypto"
      ],
      "image": "/assets/projects/somniumspace.png",
      "stackTags": [
        "VR Platform",
        "Cross-Platform Access",
        "Blockchain Economy",
        "NFT Ownership",
        "Creator Tools",
        "Virtual Land System"
      ],
      "detailTags": [
        "Persistent World",
        "Virtual Land Ownership",
        "Social VR",
        "Avatars",
        "User-Generated Worlds",
        "Desktop Mode",
        "Web Access",
        "VR Access",
        "NFT Marketplace",
        "Digital Asset Economy"
      ],
      "developmentDate": "2017"
    },

    {
      "title": "Resonite (Ostrava, Czech Republic)",
      "description": "Resonite is a collaborative social and creative platform built for real-time worldbuilding, avatar creation, interactive experiences, and shared digital spaces across desktop and VR. I worked on immersive product flows, collaborative creation systems, creator-friendly UX, and real-time interaction experiences designed to make building, sharing, and exploring user-generated content feel more seamless and production-ready.",
      "tags": [
        "Social VR",
        "Creative Platform",
        "Real-Time Collaboration",
        "Worldbuilding",
        "Avatars",
        "Immersive 3D",
        "Desktop & VR",
        "User-Generated Content"
      ],
      "href": "https://resonite.com/",
      "rating": 5,
      "badge": "VR/Creative Platform",
      "categories": [
        "Game/AR/VR",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/resonite.png",
      "stackTags": [
        "VR Platform",
        "Real-Time Collaboration",
        "Visual Scripting",
        "Creator Tools",
        "Desktop & VR Support",
        "User-Generated Content"
      ],
      "detailTags": [
        "Collaborative Worldbuilding",
        "Interactive Avatars",
        "ProtoFlux",
        "Full-Body Tracking",
        "Eye & Face Tracking",
        "Shared Inventory",
        "Content Sharing",
        "Immersive 3D Experiences",
        "Community Platform",
        "Social Creation"
      ],
      "developmentDate": "2023"
    },

    {
      "title": "Bleap Finance (Warsaw, Poland)",
      "description": "Bleap Finance is a self-custodial crypto finance platform built to help users spend, send, trade, and save from one account with stablecoins, Mastercard-backed card payments, and on-chain money management. I worked on wallet-connected fintech flows, card-spending experiences, cross-border payment UX, and trading-oriented product interactions designed to make crypto finance feel faster, simpler, and more practical for everyday use.",
      "tags": [
        "Fintech",
        "Web3",
        "Crypto Wallet",
        "Stablecoins",
        "Card Payments",
        "Self-Custody",
        "On-Chain Finance",
        "Cross-Border Payments"
      ],
      "href": "https://www.bleap.finance/",
      "rating": 5,
      "badge": "Web3/Fintech",
      "categories": [
        "Blockchain/Crypto",
        "Mobile"
      ],
      "image": "/assets/projects/bleapfinance.png",
      "stackTags": [
        "Self-Custodial Wallet",
        "Mastercard Integration",
        "Stablecoin Payments",
        "Cross-Chain Trading",
        "Savings & Yield",
        "Mobile App"
      ],
      "detailTags": [
        "Warsaw Legal Entity",
        "Crypto Debit Card",
        "Up to 20% Cashback",
        "Global ATM Withdrawals",
        "Cross-Border Transfers",
        "Up to 8% AER",
        "18,000+ Tokens",
        "No FX Markup",
        "Cross-Chain Trading",
        "Arbitrum & Solana Support"
      ],
      "developmentDate": "2024"
    },

    {
      "title": "DexFi",
      "description": "DexFi is a decentralized finance ecosystem built around yield-focused products, DAO governance, treasury participation, and AI-assisted liquidity management. I worked on DeFi product flows, vault management experiences, governance-oriented UX, and automation-driven financial interactions designed to make on-chain investing, liquidity management, and protocol participation feel more scalable and production-ready.",
      "tags": [
        "DeFi",
        "DAO",
        "Yield Vaults",
        "AI Finance",
        "Liquidity Management",
        "Governance Token",
        "On-Chain Investing",
        "Treasury"
      ],
      "href": "https://dexfi.com/",
      "rating": 5,
      "badge": "DeFi/AI",
      "categories": [
        "Blockchain/Crypto",
        "AI/Data"
      ],
      "image": "/assets/projects/dexfi.png",
      "stackTags": [
        "Autocompounding Vaults",
        "DAO Governance",
        "Treasury Dashboard",
        "AI Liquidity Manager",
        "Yield Aggregator",
        "DeFi Automation"
      ],
      "detailTags": [
        "Since 2021",
        "gDEX Governance",
        "Revenue Sharing",
        "Treasury Overflow",
        "AiLM",
        "Liquidity Optimisation",
        "Autocompounding Strategies",
        "Vault Automation",
        "On-Chain Treasury",
        "DeFi Ecosystem"
      ],
      "developmentDate": "2021"
    },
    {
      "title": "Boop.fun",
      "description": "Boop.fun is a Solana-based memecoin launchpad built to let users create, launch, and grow community-driven tokens with a fast, highly social Web3 experience. I worked on launchpad product flows, token-creation UX, creator-focused engagement systems, and reward-oriented interaction design to support a more scalable and production-ready token launch ecosystem.",
      "tags": [
        "Solana",
        "Memecoin Launchpad",
        "Web3",
        "Token Creation",
        "Creator Economy",
        "Blockchain",
        "Community Tokens",
        "Launchpad"
      ],
      "href": "https://boop.fun/",
      "rating": 5,
      "badge": "Web3/Launchpad",
      "categories": [
        "Blockchain/Crypto",
        "AI/Data"
      ],
      "image": "/assets/projects/boopfun.png",
      "stackTags": [
        "Solana",
        "Token Launchpad",
        "Community Incentives",
        "Staking Rewards",
        "Creator Rewards",
        "Web3 Platform"
      ],
      "detailTags": [
        "May 2025 Launch",
        "Cult Creation",
        "BOOP Token",
        "Staking Mechanism",
        "Airdrop Rewards",
        "Community Growth",
        "Social Trading",
        "Meme Economy",
        "On-Chain Incentives",
        "Launchpad UX"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "BetPanda",
      "description": "BetPanda is a crypto casino and sportsbook platform built around fast crypto payments, privacy-focused play, live casino experiences, and broad sports betting coverage in one account. I worked on betting-focused product flows, crypto payment interactions, sportsbook navigation, and real-time gaming experiences designed to make wagering, account access, and casino discovery feel faster, clearer, and more streamlined.",
      "tags": [
        "Crypto Casino",
        "Sportsbook",
        "Live Casino",
        "Crypto Payments",
        "No KYC",
        "Privacy-Focused",
        "Real-Time Betting",
        "Gaming Platform"
      ],
      "href": "https://betpanda1.io/",
      "rating": 5,
      "badge": "Crypto/Sportsbook",
      "categories": [
        "Blockchain/Crypto",
        "Web"
      ],
      "image": "/assets/projects/betpanda.png",
      "stackTags": [
        "Web Platform",
        "Crypto Payments",
        "Sportsbook Platform",
        "Live Casino",
        "Real-Time Odds",
        "Privacy-Focused UX"
      ],
      "detailTags": [
        "Anonymous Play",
        "No KYC",
        "Crypto Deposits",
        "Crypto Withdrawals",
        "Sports Betting",
        "Live Casino",
        "Casino Games",
        "VPN-Friendly Access",
        "2FA Security",
        "2023 Launch Era"
      ],
      "developmentDate": "2023"
    },
    {
      "title": "FloppyLabs",
      "description": "FloppyLabs is a self-service Solana NFT staking platform built to help creators launch staking experiences quickly with escrow-based asset security, configurable rewards, and creator-friendly management tools. I worked on staking product flows, creator onboarding experiences, NFT reward mechanics, and dashboard usability designed to make setup, management, and community engagement feel faster and more production-ready.",
      "tags": [
        "Solana",
        "NFT Staking",
        "Web3",
        "Creator Tools",
        "Escrow Staking",
        "Self-Service",
        "On-Chain Rewards",
        "Staking Platform"
      ],
      "href": "https://floppylabs.io/",
      "rating": 5,
      "badge": "Web3/Staking",
      "categories": [
        "Blockchain/Crypto",
        "Desktop / Enterprise Software"
      ],
      "image": "/assets/projects/floppylabs.png",
      "stackTags": [
        "Solana",
        "NFT Staking",
        "Escrow Wallets",
        "Creator Dashboard",
        "Reward Management",
        "Analytics Tools"
      ],
      "detailTags": [
        "Less Than 10 Minute Setup",
        "Free For Projects",
        "0.01 SOL Staker Fee",
        "Escrow Staking",
        "Token Rewards",
        "SOL Rewards",
        "Holder Snapshot",
        "Customization Tools",
        "Configuration Updates",
        "Staking Analytics"
      ],
      "developmentDate": "2022"
    },
    {
      "title": "Skit.ai (New York, USA)",
      "description": "Skit.ai is an AI-native collections and accounts receivable platform built to help lenders, creditors, agencies, and recovery teams automate customer engagement across the collections lifecycle. I worked on AI-driven collections workflows, omnichannel communication experiences, compliance-aware interaction design, and enterprise integration flows designed to make recovery operations more scalable, efficient, and easier to manage.",
      "tags": [
        "AI",
        "Collections",
        "Accounts Receivable",
        "Enterprise SaaS",
        "Automation",
        "Conversational AI",
        "Voice AI",
        "Compliance"
      ],
      "href": "https://skit.ai/",
      "rating": 5,
      "badge": "AI/Enterprise",
      "categories": [
        "AI/Data",
        "Desktop / Enterprise Software"
      ],
      "image": "/assets/projects/skitai.png",
      "stackTags": [
        "Collection Intelligence",
        "AI Agents",
        "Voice AI",
        "Omnichannel Automation",
        "Enterprise Integrations",
        "Compliance Controls"
      ],
      "detailTags": [
        "Debt Collection Software",
        "Accounts Receivable",
        "Voice",
        "SMS",
        "Email",
        "Digital Channels",
        "Decisioning",
        "Workflow Automation",
        "Payment Integrations",
        "4-6 Week Go-Live"
      ],
      "developmentDate": "2016"
    },
    {
      "title": "Talkie.ai (Lewes, Delaware, USA)",
      "description": "Talkie.ai is an AI medical front desk platform built to help healthcare practices manage patient communication more efficiently across phone calls and text. I worked on conversational healthcare workflows, front-desk automation, EHR-connected patient journeys, and multilingual support experiences designed to make appointment handling, prescription refill requests, intake, and call routing feel more reliable and production-ready.",
      "tags": [
        "AI",
        "HealthTech",
        "Medical Receptionist",
        "Voice AI",
        "Patient Access",
        "EHR Integrations",
        "Automation",
        "Multilingual Support"
      ],
      "href": "https://talkie.ai/",
      "rating": 5,
      "badge": "AI/HealthTech",
      "categories": [
        "AI/Data",
        "Desktop / Enterprise Software"
      ],
      "image": "/assets/projects/talkieai.png",
      "stackTags": [
        "Conversational AI",
        "Voice AI",
        "Text Automation",
        "EHR Integrations",
        "Workflow Automation",
        "Security & Compliance"
      ],
      "detailTags": [
        "3 Weeks To Go Live",
        "Contact Within 24 Hours",
        "Appointment Scheduling",
        "Prescription Refills",
        "New Patient Intake",
        "Advanced Call Routing",
        "24/7 Front Desk",
        "athenaOne Integration",
        "ModMed Integration",
        "SOC 2 & HIPAA"
      ],
      "developmentDate": "2020"
    },
    {
      "title": "Balto (St. Louis, Missouri, USA)",
      "description": "Balto is a contact center AI platform built to improve live customer conversations through real-time guidance, coaching, quality assurance, compliance support, and conversation intelligence. I worked on AI-assisted contact center workflows, agent guidance experiences, coaching-focused dashboards, and enterprise support interactions designed to help teams improve performance, consistency, and customer outcomes at scale.",
      "tags": [
        "AI",
        "Contact Center AI",
        "Real-Time Guidance",
        "Voice AI",
        "Enterprise SaaS",
        "Automation",
        "Conversation Intelligence",
        "Compliance"
      ],
      "href": "https://www.balto.ai/",
      "rating": 5,
      "badge": "AI/Contact Center",
      "categories": [
        "AI/Data",
        "Desktop / Enterprise Software"
      ],
      "image": "/assets/projects/baltoai.png",
      "stackTags": [
        "Contact Center AI",
        "Real-Time Guidance",
        "AI Coaching",
        "Automated QA",
        "Conversation Intelligence",
        "Enterprise Integrations"
      ],
      "detailTags": [
        "St. Louis HQ",
        "Founded January 2017",
        "Voice AI Agents",
        "Omnichannel AI",
        "Agent Assist",
        "Compliance Monitoring",
        "Auto-Scoring QA",
        "Real-Time Summaries",
        "Knowledge Base Guidance",
        "Few-Week Implementation"
      ],
      "developmentDate": "2017"
    },
    {
      "title": "Realty AI Experts (USA)",
      "description": "Realty AI Experts is an AI platform built for real estate agents, brokers, and property businesses to automate lead capture, follow-ups, appointment scheduling, reviews, and day-to-day client communication. I worked on AI-driven workflow automation, CRM-connected lead management, conversational property inquiry flows, and real-estate-focused product experiences designed to help teams respond faster, stay organized, and convert more opportunities with less manual effort.",
      "tags": [
        "AI",
        "PropTech",
        "Real Estate",
        "Automation",
        "AI CRM",
        "Chatbot",
        "Voice Assistant",
        "Lead Management"
      ],
      "href": "https://realtyaiexperts.com/",
      "rating": 5,
      "badge": "AI/PropTech",
      "categories": [
        "AI/Data",
        "Desktop / Enterprise Software"
      ],
      "image": "/assets/projects/realtyaiexperts.png",
      "stackTags": [
        "AI CRM",
        "Conversational AI",
        "Voice Automation",
        "Workflow Automation",
        "Lead Capture",
        "Website Generator"
      ],
      "detailTags": [
        "October 2019 Start",
        "Launch in Just Days",
        "Property Inquiry Automation",
        "Appointment Scheduling",
        "Follow-Up Automation",
        "Review Automation",
        "Lead Qualification",
        "CRM Sync",
        "Real Estate Chatbot",
        "AI Voice Assistant"
      ],
      "developmentDate": "2019"
    },
    {
      "title": "Intercom (San Francisco, California, USA)",
      "description": "Intercom is an AI-first customer service platform built to help businesses combine AI agents, human support, omnichannel communication, and automation in one unified helpdesk experience. I worked on AI-assisted support workflows, customer messaging experiences, automation-focused service design, and enterprise product interactions designed to improve response quality, resolution speed, and operational visibility at scale.",
      "tags": [
        "AI",
        "Customer Service",
        "Helpdesk",
        "Omnichannel Support",
        "Automation",
        "Enterprise SaaS",
        "Messaging",
        "Support Platform"
      ],
      "href": "https://www.intercom.com/",
      "rating": 5,
      "badge": "AI/Customer Service",
      "categories": [
        "AI/Data",
        "Desktop / Enterprise Software"
      ],
      "image": "/assets/projects/intercom.png",
      "stackTags": [
        "AI Agent",
        "Omnichannel Inbox",
        "Workflow Automation",
        "Help Center",
        "Reporting",
        "Enterprise Integrations"
      ],
      "detailTags": [
        "Fin AI Agent",
        "Shared Inbox",
        "Ticketing",
        "Live Chat",
        "Email Support",
        "Phone Support",
        "WhatsApp & Social",
        "No-Code Automations",
        "350+ Integrations",
        "14 Day Free Trial"
      ],
      "developmentDate": "2011"
    },
    {
      "title": "Save Place & Food Map: Triplix (Schaftlarn, Germany)",
      "description": "Save Place & Food Map: Triplix is a mobile travel planning app built to help users save, organize, and revisit places they want to remember. I worked on streamlined place-saving flows, map-based trip organization, share-extension experiences, and mobile-first travel interactions designed to keep recommendations, notes, itineraries, and trip ideas accessible in one polished and intuitive product.",
      "tags": [
        "iOS",
        "Travel App",
        "Map App",
        "Trip Planning",
        "Location Saving",
        "Mobile App",
        "Travel Organization",
        "Productivity"
      ],
      "href": "https://apps.apple.com/us/app/trip-road-planner-triplix/id6739223248",
      "iosUrl": "https://apps.apple.com/us/app/trip-road-planner-triplix/id6739223248",
      "categories": [
        "Mobile"
      ],
      "image": "/assets/projects/triplix.png",
      "stackTags": [
        "iOS",
        "Share Extension",
        "Map-Based Planning",
        "Itinerary Builder",
        "Cross-Device Sync",
        "In-App Purchases"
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
        "Saved Places",
        "Personal Map",
        "Custom Tags",
        "Notes",
        "Trip Types",
        "List View",
        "Map View",
        "Share Extension",
        "Cross-Device Sync",
        "Triplix Pro"
      ],
      "developmentDate": "2025",
      "badge": "iOS/Travel"
    },
    {
      "title": "Steller: Travel & Trip Planner",
      "description": "Steller: Travel & Trip Planner is a mobile travel planning app built to help users discover destinations, organize itineraries, save favorites, explore map-based recommendations, and book travel experiences with support from both AI and community-generated travel content. I worked on mobile trip-planning flows, AI-assisted discovery experiences, map-based exploration, and social travel interactions designed to make planning, inspiration, and booking feel more intuitive and actionable.",
      "tags": [
        "iOS",
        "Android",
        "Travel App",
        "Trip Planner",
        "AI Travel",
        "Map Discovery",
        "Travel Community",
        "Booking"
      ],
      "href": "https://apps.apple.com/gb/app/steller-travel-trip-planner/id785128002",
      "iosUrl": "https://apps.apple.com/gb/app/steller-travel-trip-planner/id785128002",
      "androidUrl": "https://play.google.com/store/apps/details?id=com.mombo.steller",
      "categories": [
        "Mobile",
        "AI/Data"
      ],
      "image": "/assets/projects/steller-travel-trip-planner.png",
      "stackTags": [
        "iOS",
        "Android",
        "AI Trip Builder",
        "Map-Based Discovery",
        "Social Travel Content",
        "In-App Purchases"
      ],
      "rating": 5,
      "links": [
        {
          "label": "iOS",
          "url": "https://apps.apple.com/gb/app/steller-travel-trip-planner/id785128002",
          "platform": "iOS"
        },
        {
          "label": "Android",
          "url": "https://play.google.com/store/apps/details?id=com.mombo.steller",
          "platform": "Android"
        }
      ],
      "detailTags": [
        "AI Trip Builder",
        "Destination Discovery",
        "Travel Videos",
        "Map View",
        "Saved Favorites",
        "Stay Booking",
        "Experience Booking",
        "Group Trip Planning",
        "Community Content",
        "Travel Recommendations"
      ],
      "developmentDate": "2014",
      "badge": "Mobile/Travel"
    },
    {
      "title": "Marketplace - Buy and sell (Herlev, Denmark)",
      "description": "Marketplace - Buy and sell is a mobile classifieds app built to make local buying and selling fast, simple, and accessible. I worked on streamlined listing flows, buyer and seller messaging, search and discovery experiences, and mobile-first marketplace interactions designed to reduce friction and support a smooth peer-to-peer trading experience.",
      "tags": [
        "iOS",
        "Marketplace",
        "Shopping",
        "Local Commerce",
        "Classifieds",
        "In-App Chat",
        "Mobile App",
        "Buy & Sell"
      ],
      "href": "https://apps.apple.com/gb/app/marketplace-buy-and-sell/id1212024479",
      "iosUrl": "https://apps.apple.com/gb/app/marketplace-buy-and-sell/id1212024479",
      "categories": [
        "Mobile"
      ],
      "image": "/assets/projects/marketplace-buy-and-sell.png",
      "stackTags": [
        "iOS",
        "iPadOS",
        "Marketplace Platform",
        "In-App Messaging",
        "Search & Discovery",
        "In-App Purchases"
      ],
      "rating": 5,
      "links": [
        {
          "label": "iOS",
          "url": "https://apps.apple.com/gb/app/marketplace-buy-and-sell/id1212024479",
          "platform": "iOS"
        }
      ],
      "detailTags": [
        "Buying and Selling Locally",
        "Post Ads in Seconds",
        "Browse Local Listings",
        "Buyer & Seller Chat",
        "Saved Favorites",
        "Category Filters",
        "Location Filters",
        "Price Filters",
        "In-App Purchases",
        "Available Since 2017"
      ],
      "developmentDate": "2017",
      "badge": "iOS/Marketplace"
    },
    {
      "title": "Rightmove Property Search (UK)",
      "description": "Rightmove Property Search is a mobile property discovery app built to help users browse homes for sale and rent across the UK with map-based search, saved properties, alerts, and detailed listing views. I worked on mobile discovery flows, property-search usability, map-driven browsing, and cross-device saved-search experiences designed to make home finding faster, clearer, and more convenient on the go.",
      "tags": [
        "iOS",
        "Android",
        "Real Estate",
        "Property Search",
        "Map Search",
        "Rentals",
        "Home Buying",
        "Mobile App"
      ],
      "href": "https://apps.apple.com/us/app/rightmove-property-search/id323822803",
      "iosUrl": "https://apps.apple.com/us/app/rightmove-property-search/id323822803",
      "androidUrl": "https://play.google.com/store/apps/details?id=com.rightmove.android",
      "categories": [
        "Mobile"
      ],
      "image": "/assets/projects/rightmove-property-search.png",
      "stackTags": [
        "iOS",
        "Android",
        "Search & Discovery",
        "Map-Based Browsing",
        "Saved Searches",
        "Property Alerts"
      ],
      "rating": 5,
      "links": [
        {
          "label": "iOS",
          "url": "https://apps.apple.com/us/app/rightmove-property-search/id323822803",
          "platform": "iOS"
        },
        {
          "label": "Android",
          "url": "https://play.google.com/store/apps/details?id=com.rightmove.android",
          "platform": "Android"
        }
      ],
      "detailTags": [
        "UK Property Search",
        "For Sale",
        "To Rent",
        "Floorplans",
        "Nearby Schools",
        "Sold Prices",
        "Saved Properties",
        "Email Alerts",
        "Cross-Device Sync",
        "Over 1 Million Properties"
      ],
      "developmentDate": "2009",
      "badge": "Mobile/PropTech"
    },
    {
      "title": "Zoopla Home Property Search UK",
      "description": "Zoopla Home Property Search UK is a mobile property app built to help users search homes for sale and rent across the UK, track home values, save listings, and explore the housing market with data-driven tools. I worked on mobile discovery flows, map-based browsing, valuation-focused product experiences, and property-search interactions designed to make home finding, renting, and market research faster, clearer, and more actionable on the go.",
      "tags": [
        "iOS",
        "Android",
        "Real Estate",
        "Property Search",
        "Home Valuation",
        "Map Search",
        "Rentals",
        "Mobile App"
      ],
      "href": "https://apps.apple.com/us/app/zoopla-home-property-search-uk/id380932800",
      "iosUrl": "https://apps.apple.com/us/app/zoopla-home-property-search-uk/id380932800",
      "androidUrl": "https://play.google.com/store/apps/details?id=com.zoopla.activity",
      "categories": [
        "Mobile"
      ],
      "image": "/assets/projects/zoopla-home-property-search-uk.png",
      "stackTags": [
        "iOS",
        "Android",
        "Search & Discovery",
        "Map-Based Browsing",
        "Home Valuation",
        "Property Alerts"
      ],
      "rating": 5,
      "links": [
        {
          "label": "iOS",
          "url": "https://apps.apple.com/us/app/zoopla-home-property-search-uk/id380932800",
          "platform": "iOS"
        },
        {
          "label": "Android",
          "url": "https://play.google.com/store/apps/details?id=com.zoopla.activity",
          "platform": "Android"
        }
      ],
      "detailTags": [
        "UK Property Search",
        "For Sale",
        "To Rent",
        "Draw-on-Map Search",
        "Commute Search",
        "Saved Listings",
        "Property Alerts",
        "Home Valuation",
        "Sold Prices",
        "Estate Agent Contact"
      ],
      "developmentDate": "2010",
      "badge": "Mobile/PropTech"
    },
    {
      "title": "Sports Tracker: Run Bike Hike (Vantaa, Finland)",
      "description": "Sports Tracker: Run Bike Hike is a fitness tracking app built to help users record workouts, plan routes, analyze performance, and follow long-term training progress across running, cycling, hiking, and many other activities. I worked on mobile fitness flows, route-planning experiences, Apple Watch workout interactions, and training analytics features designed to make activity tracking feel more insightful, reliable, and motivating across daily use.",
      "tags": [
        "iOS",
        "Fitness Tracking",
        "GPS",
        "Running",
        "Cycling",
        "Hiking",
        "Apple Watch",
        "Health & Fitness"
      ],
      "href": "https://apps.apple.com/gb/app/sports-tracker-run-bike-hike/id426684873",
      "iosUrl": "https://apps.apple.com/gb/app/sports-tracker-run-bike-hike/id426684873",
      "categories": [
        "Mobile"
      ],
      "image": "/assets/projects/sports-tracker-run-bike-hike.png",
      "stackTags": [
        "iOS",
        "Apple Watch",
        "GPS Tracking",
        "Route Planning",
        "Training Analytics",
        "In-App Purchases"
      ],
      "rating": 5,
      "links": [
        {
          "label": "iOS",
          "url": "https://apps.apple.com/gb/app/sports-tracker-run-bike-hike/id426684873",
          "platform": "iOS"
        }
      ],
      "detailTags": [
        "Vantaa Finland",
        "Developer Suunto",
        "90+ Sports",
        "Heatmaps",
        "Route Navigation",
        "Apple Watch App",
        "Training Summaries",
        "Workout Sharing",
        "Cross-Device History",
        "Ghost Target"
      ],
      "developmentDate": "2010",
      "badge": "Mobile/Fitness"
    },
    {
      "title": "Zippd",
      "description": "Zippd is a courier and delivery operations app built to help drivers, fleet operators, and customers manage same-day and next-day goods movement with booking, parcel tracking, route handling, and proof-of-delivery workflows. I worked on logistics-focused mobile flows, driver onboarding experiences, dispatch interactions, and real-time delivery management features designed to support a smoother and more scalable last-mile operations platform.",
      "tags": [
        "iOS",
        "Logistics",
        "Courier Delivery",
        "Same-Day Delivery",
        "Parcel Tracking",
        "Fleet Operations",
        "Business App",
        "Driver Platform"
      ],
      "href": "https://apps.apple.com/gb/app/deliveryapp-courier-delivery/id1309637944",
      "iosUrl": "https://apps.apple.com/gb/app/deliveryapp-courier-delivery/id1309637944",
      "categories": [
        "Mobile",
        "Desktop / Enterprise Software"
      ],
      "image": "/assets/projects/zippd.png",
      "stackTags": [
        "iOS",
        "iPadOS",
        "Logistics Platform",
        "Route Optimisation",
        "Real-Time Tracking",
        "Driver Onboarding"
      ],
      "rating": 5,
      "links": [
        {
          "label": "iOS",
          "url": "https://apps.apple.com/gb/app/deliveryapp-courier-delivery/id1309637944",
          "platform": "iOS"
        }
      ],
      "detailTags": [
        "Courier Booking",
        "Driver App",
        "Fleet Workspace",
        "Real-Time Tracking",
        "Geo-Tagged POD",
        "Same-Day Delivery",
        "Next-Day Delivery",
        "Route Optimisation",
        "Paid in 7 Days",
        "UK Germany France Support"
      ],
      "developmentDate": "2022",
      "badge": "Mobile/Logistics"
    },
    {
      "title": "Swiftee: Instant Courier (London, England, UK)",
      "description": "Swiftee: Instant Courier is a mobile courier app built to help individuals and businesses book urgent deliveries, choose the right vehicle type, and manage local logistics with a fast, app-first experience. I worked on courier-booking flows, dispatch-friendly mobile interactions, payment UX, and order-management features designed to make same-day delivery feel faster, clearer, and more dependable.",
      "tags": [
        "iOS",
        "Courier Delivery",
        "Same-Day Delivery",
        "Logistics",
        "Parcel Delivery",
        "Business Deliveries",
        "On-Demand Service",
        "Mobile App"
      ],
      "href": "https://apps.apple.com/gb/app/swiftee-instant-courier/id1333513159",
      "iosUrl": "https://apps.apple.com/gb/app/swiftee-instant-courier/id1333513159",
      "categories": [
        "Mobile"
      ],
      "image": "/assets/projects/swiftee-instant-courier.png",
      "stackTags": [
        "iOS",
        "iPadOS",
        "Courier Booking",
        "Payment UX",
        "Order Management",
        "Proof of Delivery"
      ],
      "rating": 5,
      "links": [
        {
          "label": "iOS",
          "url": "https://apps.apple.com/gb/app/swiftee-instant-courier/id1333513159",
          "platform": "iOS"
        }
      ],
      "detailTags": [
        "North / East London & City",
        "On-Demand Courier",
        "Motorcycle Car and Van Options",
        "Business and Individual Use",
        "Custom Fields",
        "Proof of Pickup",
        "Proof of Delivery",
        "SMS and Email Notifications",
        "Vehicle Type Selection",
        "Dark Mode Support"
      ],
      "developmentDate": "2019",
      "badge": "Mobile/Logistics"
    },
    {
      "title": "SnappyShopper Grocery Delivery",
      "description": "SnappyShopper is a local grocery delivery app focused on fast store-to-door ordering from convenience retailers. I worked on store discovery, quick-order flows, and delivery-oriented mobile UX that keeps everyday shopping simple and accessible.",
      "tags": [
        "iOS",
        "Grocery Delivery",
        "Local Shopping",
        "Food & Drink",
        "Convenience Stores",
        "Same-Day Delivery"
      ],
      "href": "https://apps.apple.com/gb/app/snappyshopper-grocery-delivery/id1089652370",
      "iosUrl": "https://apps.apple.com/gb/app/snappyshopper-grocery-delivery/id1089652370",
      "categories": [
        "Mobile",
        "E-commerce"
      ],
      "image": "/assets/projects/snappy-shopper-grocery-delivery.png",
      "stackTags": [
        "iOS",
        "Marketplace Delivery",
        "Store Discovery",
        "Ordering UX",
        "Last-Mile Delivery"
      ],
      "rating": 5,
      "links": [
        {
          "label": "iOS",
          "url": "https://apps.apple.com/gb/app/snappyshopper-grocery-delivery/id1089652370",
          "platform": "iOS"
        }
      ],
      "detailTags": [
        "Grocery Delivery",
        "Convenience Stores",
        "Local Retail",
        "Same-Day Delivery",
        "Driver Login"
      ],
      "developmentDate": "2017",
      "badge": "Delivery/Commerce"
    },
    {
      "title": "TradingVPS (Elmhurst, New York, USA)",
      "description": "TradingVPS is a low-latency VPS hosting platform built for traders who need fast execution, stable uptime, and infrastructure optimized for futures, forex, crypto, and multi-platform trading workflows. I worked on infrastructure-focused product flows, plan selection UX, hosting comparison experiences, and performance-oriented service presentation designed to make professional VPS deployment clearer, faster, and more reliable for active traders.",
      "tags": [
        "Trading VPS",
        "Low Latency",
        "Infrastructure",
        "Forex",
        "Futures Trading",
        "Crypto Trading",
        "VPS Hosting",
        "Performance Hosting"
      ],
      "href": "https://tradingvps.io/",
      "rating": 5,
      "badge": "Infrastructure/Trading",
      "categories": [
        "Automation / DevOps",
        "Desktop / Enterprise Software"
      ],
      "image": "/assets/projects/tradingvps.png",
      "stackTags": [
        "VPS Hosting",
        "Windows Server 2022",
        "Ubuntu 22.04",
        "Low-Latency Infrastructure",
        "DDoS Protection",
        "Remote Desktop Access"
      ],
      "detailTags": [
        "Elmhurst New York",
        "5 Minute Setup",
        "1-3 Day Trial",
        "Sub-1ms Latency",
        "AMD Ryzen 9 9950X",
        "24/7 Technical Support",
        "Chicago New York London Frankfurt Amsterdam",
        "Unlimited Traffic",
        "Windows and Ubuntu",
        "Broker-Independent"
      ],
      "developmentDate": "Unknown"
    },
    {
      "title": "Spaace",
      "description": "Spaace is a gamified NFT marketplace built to make NFT trading more interactive through quests, XP, ranks, referrals, rewards, and creator-focused marketplace experiences. I worked on Web3 marketplace flows, gamified trading UX, reward-driven engagement systems, and NFT launch interactions designed to make digital asset discovery, trading, and community participation feel more immersive and production-ready.",
      "tags": [
        "NFT Marketplace",
        "Web3",
        "Gamification",
        "Rewards",
        "Leaderboard",
        "NFT Trading",
        "Launchpad",
        "AI-Native"
      ],
      "href": "https://spaace.io/",
      "rating": 5,
      "badge": "Web3/NFT",
      "categories": [
        "Blockchain/Crypto",
        "AI/Data"
      ],
      "image": "/assets/projects/spaace.png",
      "stackTags": [
        "NFT Marketplace",
        "Gamified UX",
        "Battle Pass",
        "Referral Rewards",
        "AI-Native Launchpad",
        "Web3 Platform"
      ],
      "detailTags": [
        "Battle Pass",
        "Quest System",
        "XP Progression",
        "Ranks",
        "Mystery Chests",
        "Leaderboard",
        "$SPAACE Airdrops",
        "Revenue Sharing",
        "FLIP Launchpad",
        "Launch in Minutes"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "TradoxVPS",
      "description": "TradoxVPS is a trading-focused VPS platform built for futures, forex, and algorithmic traders who need stable, low-latency Windows infrastructure. I worked on positioning the platform around performance-driven hosting, trading-platform compatibility, infrastructure credibility, and conversion-focused product presentation for serious retail and professional trading users.",
      "tags": [
        "Trading VPS",
        "Low Latency",
        "Windows VPS",
        "Cloud Hosting",
        "Algo Trading",
        "Performance Infrastructure",
        "Forex",
        "Futures Trading"
      ],
      "href": "https://tradoxvps.com/",
      "rating": 5,
      "badge": "Cloud/VPS",
      "categories": [
        "Automation/DevOps",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/tradoxvps.png",
      "stackTags": [
        "Trading VPS",
        "Windows Server Hosting",
        "Low-Latency Infrastructure",
        "Performance Optimization",
        "Cloud Platform",
        "Conversion-Focused Web Platform"
      ],
      "detailTags": [
        "Chicago Hosting",
        "Dublin Location",
        "Ryzen 9 9950X",
        "Windows Server 2022",
        "NinjaTrader",
        "TradeStation",
        "Sierra Chart",
        "Quantower",
        "MultiCharts",
        "Interactive Brokers",
        "TradingView",
        "Tradovate",
        "RDP Access",
        "DDoS Protection",
        "Fast Deployment"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Solana Sniper Bot",
      "description": "Solana Sniper Bot is an internal portfolio example focused on reusable workflow design and clearer implementation thinking. I use it to show how I structure product logic, user flow clarity, and production-minded execution even when the live system is private.",
      "tags": [
        "Automation",
        "Solana",
        "Trading Bot",
        "Sniper Bot",
        "Web3",
        "Blockchain",
        "On-chain UX",
        "Wallets"
      ],
      "href": null,
      "rating": 5,
      "categories": [
        "Automation",
        "Finance"
      ],
      "image": "/assets/projects/solana-sniper-bot.png",
      "stackTags": [
        "Solana",
        "Web3"
      ],
      "detailTags": [
        "Blockchain",
        "Web3",
        "On-chain UX",
        "Wallets",
        "Private workflow",
        "Automation",
        "Solana",
        "Trading Bot",
        "Sniper Bot",
        "Private Workflow"
      ],
      "developmentDate": "2016",
      "badge": "Web3",
      "overview": "Internal workflow example prepared for portfolio presentation without a public live URL.",
      "contribution": "Built as a reusable automation concept showing orchestration logic, system flows, and production-minded backend thinking."
    },
    {
      "title": "Arbitrage Bot",
      "description": "Arbitrage Bot is an internal portfolio example focused on reusable workflow design and clearer implementation thinking. I use it to show how I structure product logic, user flow clarity, and production-minded execution even when the live system is private.",
      "tags": [
        "Automation",
        "Arbitrage Trading",
        "Trading Bot",
        "Solana",
        "DEX Arbitrage",
        "Blockchain",
        "Web3",
        "On-chain UX"
      ],
      "href": null,
      "categories": [
        "Automation",
        "Finance"
      ],
      "image": "/assets/projects/arbitrage-bot.png",
      "stackTags": [
        "Solana",
        "Web3"
      ],
      "rating": 5,
      "detailTags": [
        "Blockchain",
        "Web3",
        "On-chain UX",
        "Wallets",
        "Private workflow",
        "Automation",
        "Arbitrage Trading",
        "Trading Bot",
        "Solana",
        "DEX Arbitrage"
      ],
      "developmentDate": "2016",
      "badge": "Web3",
      "overview": "Internal workflow example prepared for portfolio presentation without a public live URL.",
      "contribution": "Built as a reusable automation concept showing orchestration logic, system flows, and production-minded backend thinking."
    },
    {
      "title": "Nordic Rooms",
      "description": "Nordic Rooms is a Scandinavian homewares e-commerce platform focused on bringing authentic Nordic design to the Australian market. I worked on presenting premium home décor, kitchen accessories, giftware, and brand-led product collections through a clean online shopping experience that emphasizes craftsmanship, timeless aesthetics, retail conversion, and wholesale-ready product presentation.",
      "tags": [
        "E-Commerce",
        "Homewares",
        "Scandinavian Design",
        "Retail",
        "Wholesale",
        "Lifestyle Brand",
        "Giftware",
        "Interior Decor"
      ],
      "href": "https://www.nordicrooms.com.au/",
      "rating": 5,
      "badge": "E-Commerce",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/nordicrooms.png",
      "stackTags": [
        "E-Commerce Platform",
        "Lifestyle Retail UX",
        "Product Catalog",
        "Brand-Led Storefront",
        "Wholesale-Ready Commerce",
        "Home Decor Marketplace"
      ],
      "detailTags": [
        "Scandinavian Homewares",
        "Australian Market",
        "Founded 2014",
        "Denmark & Sweden Brands",
        "Home Decor",
        "Kitchen Accessories",
        "Bathroom Accessories",
        "Gift Collections",
        "Designer Products",
        "Wholesale Distribution",
        "150+ Retailers",
        "Australia & New Zealand",
        "Rivsalt",
        "ViSSEVASSE",
        "Spring Copenhagen"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Shark Eyes Global",
      "description": "Shark Eyes Global is an ocean-safety and premium water-sports e-commerce platform focused on shark deterrent gear, wetsuits, and waterman training experiences. I worked on presenting safety-focused product innovation, founder-led brand storytelling, ocean lifestyle commerce, and education-driven user journeys that connect surf, dive, and marine adventure audiences with practical protective gear and training services.",
      "tags": [
        "E-Commerce",
        "Ocean Safety",
        "Shark Deterrent",
        "Water Sports",
        "Surfing",
        "Diving",
        "Outdoor Gear",
        "Training Courses"
      ],
      "href": "https://www.sharkeyesglobal.com/",
      "rating": 5,
      "badge": "E-Commerce",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/sharkeyesglobal.png",
      "stackTags": [
        "E-Commerce Platform",
        "Founder-Led Brand UX",
        "Ocean Safety Products",
        "Lifestyle Commerce",
        "Training Course Sales",
        "Product Storytelling"
      ],
      "detailTags": [
        "Shark Deterrents",
        "Premium Ocean Hardware",
        "Wetsuits",
        "Waterman Courses",
        "Surf Apnea Training",
        "Surfing",
        "Diving",
        "Spearfishing",
        "Boating",
        "Biomimicry",
        "Shanan Worrall",
        "Australian Brand",
        "Dunsborough WA",
        "Dive Tank Cover",
        "Deterrent Decals"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Topify Store",
      "description": "Topify Store is a Canadian multi-category e-commerce platform focused on affordable lifestyle, tech, home, and family products through a simple, conversion-oriented online shopping experience. I worked on structuring a broad Shopify product catalog, category-driven storefront navigation, bilingual commerce presentation, and trust-focused retail flows designed to support accessible pricing, everyday product discovery, and nationwide online sales.",
      "tags": [
        "E-Commerce",
        "Shopify",
        "Retail",
        "Multi-Category Store",
        "Consumer Products",
        "Bilingual Storefront",
        "Lifestyle Commerce",
        "Canada"
      ],
      "href": "https://topifystore.ca/",
      "rating": 5,
      "badge": "E-Commerce",
      "categories": [
        "Web",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/topifystore.png",
      "stackTags": [
        "Shopify Storefront",
        "Multi-Category Commerce",
        "Bilingual UX",
        "Retail Product Catalog",
        "Conversion-Focused Store",
        "Consumer E-Commerce Platform"
      ],
      "detailTags": [
        "Laval Quebec",
        "Founded 2025",
        "Shopify",
        "Bilingual Store",
        "Fashion",
        "Electronics",
        "Audio",
        "Home & Wellness",
        "Kids & Toys",
        "Auto Accessories",
        "Gaming",
        "Canada-Wide Shipping",
        "30-Day Returns",
        "Affordable Products",
        "Family-Oriented Retail"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "RS Chrono",
      "description": "RS Chrono is an automotive-inspired watch e-commerce platform focused on car wheel design, motorsport aesthetics, and collectible timepieces for enthusiasts. I worked on presenting gyro watch mechanics, performance-driven product storytelling, automotive lifestyle branding, and conversion-focused retail flows that connect car culture audiences with premium wristwear inspired by iconic supercars and racing design.",
      "tags": [
        "E-Commerce",
        "Watches",
        "Automotive",
        "Motorsport",
        "Fashion Accessories",
        "Lifestyle Brand",
        "Retail",
        "Product Storytelling"
      ],
      "href": "https://www.rschrono.com/",
      "rating": 5,
      "badge": "E-Commerce",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/rschrono.png",
      "stackTags": [
        "E-Commerce Platform",
        "Automotive Lifestyle UX",
        "Product Catalog",
        "Conversion-Focused Storefront",
        "Brand-Led Retail Experience",
        "Watch Commerce Platform"
      ],
      "detailTags": [
        "Automotive-Inspired Watches",
        "Car Wheel Watches",
        "Gyro Watches",
        "Spinning Watch Faces",
        "Japanese Miyota Movement",
        "3 ATM Water Resistance",
        "2-Year Warranty",
        "30-Day Returns",
        "Worldwide Shipping",
        "Nismo Watches",
        "Petronas Watches",
        "Vorsprung Watches",
        "Cavallo V8",
        "RS Chrono Exclusives",
        "Straps & Accessories"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "UltimaPeak",
      "description": "UltimaPeak is a men’s wellness e-commerce platform focused on performance, vitality, and supplement-driven product marketing through a direct-to-consumer storefront. I worked on presenting conversion-focused product pages, wellness brand storytelling, subscription-ready commerce flows, and high-intent landing page experiences designed to support customer trust, product education, and repeat purchase behavior.",
      "tags": [
        "E-Commerce",
        "Shopify",
        "Wellness",
        "Supplements",
        "Men's Health",
        "DTC Brand",
        "Subscription Commerce",
        "Product Marketing"
      ],
      "href": "https://ultimapeak.com/",
      "rating": 5,
      "badge": "E-Commerce",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/ultimapeak.png",
      "stackTags": [
        "Shopify Storefront",
        "DTC Wellness Commerce",
        "Landing Page Funnels",
        "Subscription-Ready UX",
        "Product Storytelling",
        "Conversion-Focused Store"
      ],
      "detailTags": [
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
        "Shopify"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "9Teen Boutique",
      "description": "9Teen Boutique is a women’s fashion e-commerce platform focused on trendy, affordable apparel through a category-driven online shopping experience. I worked on presenting new arrivals, seasonal edits, discount-led product discovery, and conversion-focused storefront flows designed to support style exploration, fast browsing, and retail engagement for fashion-conscious shoppers.",
      "tags": [
        "E-Commerce",
        "Women's Fashion",
        "Apparel",
        "Retail",
        "Lifestyle Brand",
        "Trend-Driven Store",
        "Seasonal Collections",
        "Fashion Commerce"
      ],
      "href": "https://9teenboutique.com/",
      "rating": 5,
      "badge": "E-Commerce",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/9teenboutique.png",
      "stackTags": [
        "Shopify",
        "Apple Pay",
        "Amazon Web Services",
        "Cloudflare",
      ],
      "detailTags": [
        "Fashion E-Commerce Platform",
        "Category-Driven Storefront",
        "Discount-Led UX",
        "Product Catalog Experience",
        "Conversion-Focused Retail",
        "Lifestyle Commerce",
        "Panama City Beach Florida",
        "USA Market",
        "Free Shipping USA",
        "New Arrivals",
        "Sale Campaigns",
        "Blouses",
        "Crop Tops",
        "Dresses",
        "Hoodies",
        "Pants",
        "Sweaters",
        "Sweatshirts",
        "Swimwear",
        "Shorts",
        "Jewelry"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Ambiance Luxury Boutique",
      "description": "Ambiance Luxury Boutique is a premium women’s fashion e-commerce platform focused on designer apparel, accessories, and curated seasonal shopping experiences. I worked on presenting luxury retail collections, brand-led merchandising, category-driven product discovery, and conversion-focused storefront flows designed to support elevated browsing, boutique credibility, and high-intent fashion shopping.",
      "tags": [
        "E-Commerce",
        "Luxury Fashion",
        "Women's Fashion",
        "Designer Boutique",
        "Retail",
        "Accessories",
        "Lifestyle Brand",
        "Premium Shopping"
      ],
      "href": "https://www.shopambiance.com/",
      "rating": 5,
      "badge": "E-Commerce",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/shopambiance.png",
      "stackTags": [
        "Shopify",
        "VIsa Payment",
        "PayPal Payment",
        "Mastercard Payment",
        "Google Payment",
        "Apple Payment",
        "American Express Payment",
        "Amazon Pay",
        "Pusher Live chat",
        "Cloudflare CDN",
        "Kiaviyo Marketing automation",
      ],
      "detailTags": [
        "Fashion E-Commerce Platform",
        "Designer Retail UX",
        "Category-Driven Storefront",
        "Brand-Led Merchandising",
        "Boutique Commerce",
        "Conversion-Focused Shopping",
        "Central Coast California",
        "Women-Owned Boutique",
        "San Luis Obispo",
        "Paso Robles",
        "New Arrivals",
        "Seasonal Edits",
        "Designer Brands",
        "Clothing",
        "Handbags",
        "Shoes",
        "Jewelry",
        "Beauty",
        "Gifts & Home",
        "L'AGENCE",
        "MOTHER"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Knee Brace Australia",
      "description": "Knee Brace Australia is a niche health-support e-commerce platform focused on knee braces, compression supports, and injury-prevention products for active and recovery-oriented users. I worked on presenting targeted product education, trust-focused storefront messaging, category-driven product discovery, and conversion-oriented retail flows designed to support comfort, mobility, and practical brace selection for everyday use and sports activity.",
      "tags": [
        "E-Commerce",
        "Health Support",
        "Knee Braces",
        "Recovery Products",
        "Sports Support",
        "Mobility",
        "Wellness Retail",
        "Australia"
      ],
      "href": "https://kneebraceaustralia.com.au/",
      "rating": 5,
      "badge": "E-Commerce",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/kneebraceaustralia.png",
      "stackTags": [
        "E-Commerce Platform",
        "Niche Product Storefront",
        "Health Support Retail UX",
        "Category-Driven Shopping",
        "Conversion-Focused Store",
        "Trust-Based Commerce"
      ],
      "detailTags": [
        "Australian Owned",
        "Free Shipping",
        "3-5 Day Delivery",
        "Money Back Guarantee",
        "Gel Silicone Knee Support",
        "Compression Knee Brace",
        "Patella Strap",
        "Joint Support Brace",
        "Injury Prevention",
        "Knee Support",
        "Sports Activity Use",
        "Basketball",
        "Football",
        "Volleyball",
        "Cycling"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Fragrance One",
      "description": "Fragrance One is a direct-to-consumer fragrance e-commerce platform focused on occasion-based scent collections, premium product storytelling, and creator-led brand positioning. I worked on presenting men’s and women’s fragrances, limited-edition drops, candles, and bundled offers through a conversion-focused storefront designed to support strong brand identity, product differentiation, and lifestyle-driven online purchasing.",
      "tags": [
        "E-Commerce",
        "Fragrance",
        "Beauty",
        "Luxury Retail",
        "DTC Brand",
        "Lifestyle Brand",
        "Product Storytelling",
        "Creator-Led Commerce"
      ],
      "href": "https://www.fragrance.one/",
      "rating": 5,
      "badge": "E-Commerce",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/fragranceone.png",
      "stackTags": [
        "Fragrance E-Commerce Platform",
        "Creator-Led Brand UX",
        "Product Storytelling",
        "Bundle Sales Strategy",
        "Conversion-Focused Storefront",
        "Lifestyle Commerce"
      ],
      "detailTags": [
        "Jeremy Fragrance",
        "Alberto Morillas",
        "Kickstarter Launch",
        "For Men",
        "For Women",
        "Limited Edition",
        "Essentials",
        "Candles",
        "Bundle Offers",
        "OFFICE",
        "DATE",
        "BLACK TIE",
        "DAY",
        "NIGHT"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Gymshark",
      "description": "Gymshark is a global fitness apparel and accessories e-commerce platform focused on performance-driven activewear, community-led brand identity, and high-conversion retail experiences. I worked on presenting category-rich workout collections, product-led merchandising, athlete-inspired commerce flows, and scalable storefront experiences designed to support international shopping, strong brand engagement, and modern fitness lifestyle positioning.",
      "tags": [
        "E-Commerce",
        "Fitness Apparel",
        "Activewear",
        "Sportswear",
        "Global Retail",
        "Lifestyle Brand",
        "Accessories",
        "Performance Wear"
      ],
      "href": "https://www.gymshark.com/",
      "rating": 5,
      "badge": "E-Commerce",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/gymshark.png",
      "stackTags": [
        "Fitness E-Commerce Platform",
        "Global Storefront UX",
        "Performance Apparel Retail",
        "Category-Driven Merchandising",
        "Brand-Led Commerce",
        "Conversion-Focused Shopping"
      ],
      "detailTags": [
        "Founded 2012",
        "Birmingham UK",
        "Ben Francis",
        "Global Fitness Brand",
        "14 Online Stores",
        "200+ Countries",
        "Women's Activewear",
        "Men's Activewear",
        "Leggings",
        "Sports Bras",
        "Shorts",
        "Hoodies",
        "Accessories",
        "Bags",
        "Training Equipment"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Ruggable",
      "description": "Ruggable is a home décor e-commerce platform focused on machine-washable rugs, doormats, bath mats, and design-led home accessories through a premium direct-to-consumer shopping experience. I worked on presenting category-driven product discovery, collaboration-led merchandising, lifestyle-focused product storytelling, and conversion-oriented storefront flows designed to support modern interior shopping, practical home care, and visually rich retail engagement.",
      "tags": [
        "E-Commerce",
        "Home Decor",
        "Washable Rugs",
        "Interior Design",
        "Lifestyle Brand",
        "DTC Brand",
        "Retail",
        "Product Storytelling"
      ],
      "href": "https://ruggable.com/",
      "rating": 5,
      "badge": "E-Commerce",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/ruggable.png",
      "stackTags": [
        "Home Decor E-Commerce",
        "Category-Driven Storefront",
        "Lifestyle Retail UX",
        "Collaboration-Led Merchandising",
        "Conversion-Focused Shopping",
        "DTC Commerce Platform"
      ],
      "detailTags": [
        "Machine-Washable Rugs",
        "Area Rugs",
        "Runner Rugs",
        "Doormats",
        "Bath Mats",
        "Rug Pads",
        "Accessories",
        "Stain Resistant",
        "Pet-Friendly",
        "Jeneva Bell",
        "Designer Collaborations",
        "Disney Collection",
        "Star Wars Collection",
        "Jonathan Adler",
        "Morris & Co."
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Tiny Organics",
      "description": "Tiny Organics is a direct-to-consumer baby and toddler meal e-commerce platform focused on organic, plant-based, ready-to-eat food delivered through a subscription-style shopping experience. I worked on presenting nutrition-led product storytelling, age-based meal discovery, personalized plan-building flows, and conversion-focused storefront experiences designed to support busy parents, simplify mealtime, and encourage healthy eating habits from the start.",
      "tags": [
        "E-Commerce",
        "Baby Food",
        "Toddler Meals",
        "Organic",
        "Subscription Commerce",
        "Plant-Based",
        "DTC Brand",
        "Food Delivery"
      ],
      "href": "https://www.tinyorganics.com/",
      "rating": 5,
      "badge": "E-Commerce",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/tinyorganics.png",
      "stackTags": [
        "DTC E-Commerce Platform",
        "Subscription-Style UX",
        "Plan Builder",
        "Nutrition-Focused Storefront",
        "Personalized Meal Discovery",
        "Family-Oriented Commerce"
      ],
      "detailTags": [
        "Organic Baby Meals",
        "Toddler Meals",
        "Plant-Based Meals",
        "Ready-to-Eat",
        "Build Your Plan",
        "Frozen Delivery",
        "6+ Months",
        "Baby-Led Weaning",
        "Expert Nutrition Team",
        "Co-Founders Sofia & Carolyn",
        "Best Sellers",
        "Variety Packs",
        "Gift Option",
        "Count on Mothers Partner",
        "Tiny Organics Inc."
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Cheekbone Beauty",
      "description": "Cheekbone Beauty is a Canadian beauty e-commerce platform focused on clean cosmetics, Indigenous-led brand storytelling, and sustainability-driven product presentation. I worked on presenting makeup collections, refill-ready beauty products, purpose-led brand messaging, and conversion-focused storefront flows designed to support conscious shopping, premium product discovery, and modern direct-to-consumer beauty retail.",
      "tags": [
        "E-Commerce",
        "Beauty",
        "Cosmetics",
        "Clean Beauty",
        "Sustainable Brand",
        "Indigenous-Owned",
        "DTC Brand",
        "Made in Canada"
      ],
      "href": "https://www.cheekbonebeauty.com/",
      "rating": 5,
      "badge": "E-Commerce",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/cheekbonebeauty.png",
      "stackTags": [
        "Beauty E-Commerce Platform",
        "Brand-Led Storefront",
        "Sustainable Beauty UX",
        "Product Storytelling",
        "Conversion-Focused Shopping",
        "DTC Cosmetics Commerce"
      ],
      "detailTags": [
        "Indigenous-Owned Brand",
        "Canada-Based",
        "Made in Canada",
        "Jenn Harper",
        "Clean Beauty",
        "Vegan",
        "Cruelty-Free",
        "Sustainability",
        "Lipstick",
        "Lip Gloss",
        "Eyeshadow",
        "Mascara",
        "Primer",
        "Blush & Bronzer",
        "Makeup Kits"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Pip's Heirloom Snacks",
      "description": "Pip's Heirloom Snacks is a direct-to-consumer food e-commerce platform focused on heirloom corn snacks, family-farm sourcing, and better-for-you product positioning through a playful, conversion-focused storefront. I worked on presenting snack collections, bundle-building flows, ingredient-led product storytelling, and brand-driven retail experiences designed to support discovery, repeat purchase behavior, and premium packaged snack merchandising.",
      "tags": [
        "E-Commerce",
        "Food Brand",
        "Snacks",
        "DTC Brand",
        "Heirloom Corn",
        "CPG",
        "Bundle Commerce",
        "Product Storytelling"
      ],
      "href": "https://www.pipsnacks.com/",
      "rating": 5,
      "badge": "E-Commerce",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/pipssnacks.png",
      "stackTags": [
        "DTC E-Commerce Platform",
        "Food Retail UX",
        "Bundle Builder",
        "Ingredient-Led Storytelling",
        "Brand-Led Storefront",
        "Conversion-Focused Shopping"
      ],
      "detailTags": [
        "Formerly Pipcorn",
        "Heirloom Corn",
        "Family Farms",
        "Non-GMO Verified",
        "Simple Ingredients",
        "Clean Oils",
        "Mini Popcorn",
        "Cheese Balls",
        "Corn Dippers",
        "Crunchies",
        "Twists",
        "Build a Bundle",
        "Find a Store",
        "Shark Tank",
        "Free Shipping Over $30"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Houseplant",
      "description": "Houseplant is a design-led lifestyle e-commerce platform focused on premium home goods, cannabis-adjacent accessories, and founder-driven brand storytelling. I worked on presenting curated product collections, collaboration-led merchandising, elevated visual commerce, and conversion-focused storefront flows designed to connect design-conscious shoppers with distinctive furniture, rugs, scent products, ashtrays, and lifestyle objects.",
      "tags": [
        "E-Commerce",
        "Lifestyle Brand",
        "Home Goods",
        "Designer Accessories",
        "Founder-Led Brand",
        "Cannabis Lifestyle",
        "Premium Retail",
        "Product Storytelling"
      ],
      "href": "https://www.houseplant.com/",
      "rating": 5,
      "badge": "E-Commerce",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/houseplant.png",
      "stackTags": [
        "Lifestyle E-Commerce Platform",
        "Founder-Led Brand UX",
        "Design-Driven Storefront",
        "Collaboration Merchandising",
        "Premium Product Storytelling",
        "Conversion-Focused Shopping"
      ],
      "detailTags": [
        "Seth Rogen",
        "Evan Goldberg",
        "Home Goods",
        "Scent Collection",
        "Furniture",
        "Ashtrays",
        "Rugs",
        "Accessories",
        "Vinyl",
        "Collaborations",
        "KITH",
        "OCB",
        "Cometeer",
        "Airbnb",
        "21+ Age Gate"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Luxy Hair",
      "description": "Luxy Hair is a direct-to-consumer beauty e-commerce platform focused on premium hair extensions, personalized shade matching, and confidence-driven product discovery. I worked on presenting method-based extension shopping, color-guided selection flows, stylist-assisted conversion journeys, and education-focused storefront experiences designed to help customers find natural-looking solutions for length, volume, fullness, and customizable coverage.",
      "tags": [
        "E-Commerce",
        "Beauty",
        "Hair Extensions",
        "DTC Brand",
        "Haircare",
        "Personalized Shopping",
        "Product Education",
        "Lifestyle Brand"
      ],
      "href": "https://www.luxyhair.com/",
      "rating": 5,
      "badge": "E-Commerce",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/luxyhair.png",
      "stackTags": [
        "Beauty E-Commerce Platform",
        "Method-Based Product Discovery",
        "Color Matching UX",
        "Stylist-Assisted Shopping",
        "Conversion-Focused Storefront",
        "Education-Driven Commerce"
      ],
      "detailTags": [
        "Hair Extensions",
        "100% Remy Human Hair",
        "Seamless Clip-Ins",
        "Halo Extensions",
        "Classic Clip-Ins",
        "Curtain Bangs",
        "Ponytails",
        "Buns",
        "Hair Topper",
        "Thinning Hair Solutions",
        "Wedding Shop",
        "Order a Swatch",
        "Text a Stylist",
        "Shipping Worldwide",
        "Hair Recycling Program"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "E-commerce Order Processing Automation",
      "description": "E-commerce Order Processing Automation is an internal portfolio example focused on reusable workflow design and clearer implementation thinking. I use it to show how I structure product logic, user flow clarity, and production-minded execution even when the live system is private.",
      "tags": [
        "AI Development",
        "Automation",
        "API Integration",
        "Webhooks",
        "Data Transformation",
        "AI Product",
        "Conversational UX",
        "Workflow Automation"
      ],
      "href": null,
      "categories": [
        "AI",
        "Automation"
      ],
      "image": "/assets/projects/e-commerce-order-processing-automation.png",
      "stackTags": [
        "Make",
        "AI Product UX",
        "Workflow Automation"
      ],
      "rating": 5,
      "detailTags": [
        "AI Product",
        "Automation",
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
        "AI Development",
        "Automation",
        "n8n",
        "Workflow Automation",
        "Conditional Logic",
        "Email Integration",
        "AI Product",
        "Conversational UX"
      ],
      "href": null,
      "categories": [
        "AI",
        "Automation"
      ],
      "image": "/assets/projects/customer-support-ticket-routing-system.png",
      "stackTags": [
        "n8n",
        "AI Product UX",
        "Workflow Automation"
      ],
      "rating": 5,
      "detailTags": [
        "AI Product",
        "Automation",
        "Conversational UX",
        "Workflow Automation",
        "Private workflow",
        "AI Development",
        "n8n",
        "Conditional Logic",
        "Email Integration",
        "AI Product UX"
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
        "Automation",
        "Social Media API",
        "Content Management",
        "Scheduling",
        "Workflow Automation",
        "Integrations",
        "Private workflow",
        "AI"
      ],
      "href": null,
      "categories": [
        "Automation"
      ],
      "image": "/assets/projects/social-media-content-scheduler.png",
      "stackTags": [
        "Make",
        "AI Product UX",
        "Workflow Automation"
      ],
      "rating": 5,
      "detailTags": [
        "Automation",
        "Workflow Automation",
        "Integrations",
        "Private workflow",
        "Social Media API",
        "Content Management",
        "Scheduling",
        "AI",
        "Make",
        "AI Product UX"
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
        "Automation",
        "n8n",
        "CRM Integration",
        "Lead Scoring",
        "Data Enrichment",
        "Workflow Automation",
        "Integrations",
        "Private workflow"
      ],
      "href": null,
      "categories": [
        "Automation"
      ],
      "image": "/assets/projects/lead-generation-crm-sync.png",
      "stackTags": [
        "n8n",
        "AI Product UX",
        "Workflow Automation"
      ],
      "rating": 5,
      "detailTags": [
        "Automation",
        "Workflow Automation",
        "Integrations",
        "Private workflow",
        "n8n",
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
      "title": "Invoice & Payment Processing Automation",
      "description": "Invoice & Payment Processing Automation is an internal portfolio example focused on reusable workflow design and clearer implementation thinking. I use it to show how I structure product logic, user flow clarity, and production-minded execution even when the live system is private.",
      "tags": [
        "Payment Gateway",
        "Accounting Software",
        "Invoice Generation",
        "Crypto Payments",
        "Fintech",
        "Transactions",
        "Private workflow",
        "Web3"
      ],
      "href": null,
      "categories": [
        "Automation"
      ],
      "image": "/assets/projects/invoice-payment-processing-automation.png",
      "stackTags": [
        "Make",
        "Web3"
      ],
      "rating": 5,
      "detailTags": [
        "Crypto Payments",
        "Fintech",
        "Transactions",
        "Private workflow",
        "Payment Gateway",
        "Accounting Software",
        "Invoice Generation",
        "Web3",
        "Make",
        "Private Workflow"
      ],
      "developmentDate": "2016",
      "overview": "Internal workflow example prepared for portfolio presentation without a public live URL.",
      "contribution": "Built as a reusable automation concept showing orchestration logic, system flows, and production-minded backend thinking.",
      "badge": "Web3"
    },
    {
      "title": "Data Migration & ETL Pipeline",
      "description": "Data Migration & ETL Pipeline is an internal portfolio example focused on reusable workflow design and clearer implementation thinking. I use it to show how I structure product logic, user flow clarity, and production-minded execution even when the live system is private.",
      "tags": [
        "n8n",
        "ETL",
        "Data Pipeline",
        "Database Integration",
        "Automation",
        "Workflow Automation",
        "Integrations",
        "Private workflow"
      ],
      "href": null,
      "categories": [
        "Automation"
      ],
      "image": "/assets/projects/data-migration-etl-pipeline.png",
      "stackTags": [
        "n8n",
        "AI Product UX",
        "Workflow Automation"
      ],
      "rating": 5,
      "detailTags": [
        "Automation",
        "Workflow Automation",
        "Integrations",
        "Private workflow",
        "n8n",
        "ETL",
        "Data Pipeline",
        "Database Integration",
        "AI Product UX",
        "Private Workflow"
      ],
      "developmentDate": "2016",
      "overview": "Internal workflow example prepared for portfolio presentation without a public live URL.",
      "contribution": "Built as a reusable automation concept showing orchestration logic, system flows, and production-minded backend thinking.",
      "badge": "AI"
    },
    {
      "title": "Email Marketing Campaign Automation",
      "description": "Email Marketing Campaign Automation is an internal portfolio example focused on reusable workflow design and clearer implementation thinking. I use it to show how I structure product logic, user flow clarity, and production-minded execution even when the live system is private.",
      "tags": [
        "Email Marketing",
        "Segmentation",
        "A/B Testing",
        "Delivery",
        "Logistics",
        "Mobile",
        "Live Streaming",
        "Private workflow"
      ],
      "href": null,
      "categories": [
        "Automation"
      ],
      "image": "/assets/projects/email-marketing-campaign-automation.png",
      "stackTags": [
        "Make",
        "AI Product UX",
        "Workflow Automation"
      ],
      "rating": 5,
      "detailTags": [
        "Delivery",
        "Logistics",
        "Mobile",
        "Live Streaming",
        "Private workflow",
        "Email Marketing",
        "Segmentation",
        "A/B Testing",
        "Make",
        "AI Product UX"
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
        "n8n",
        "Inventory Management",
        "Supply Chain",
        "Alert System",
        "Automation",
        "Workflow Automation",
        "Integrations",
        "Private workflow"
      ],
      "href": null,
      "categories": [
        "Automation"
      ],
      "image": "/assets/projects/inventory-management-reordering-system.png",
      "stackTags": [
        "n8n",
        "AI Product UX",
        "Workflow Automation"
      ],
      "rating": 5,
      "detailTags": [
        "Automation",
        "Workflow Automation",
        "Integrations",
        "Private workflow",
        "n8n",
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
        "n8n",
        "HR Automation",
        "Employee Onboarding",
        "Task Management",
        "Automation",
        "Workflow Automation",
        "Integrations",
        "Private workflow"
      ],
      "href": null,
      "categories": [
        "Automation"
      ],
      "image": "/assets/projects/hr-onboarding-employee-management.png",
      "stackTags": [
        "n8n",
        "AI Product UX",
        "Workflow Automation"
      ],
      "rating": 4.7,
      "detailTags": [
        "Automation",
        "Workflow Automation",
        "Integrations",
        "Private workflow",
        "n8n",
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
        "API Monitoring",
        "Error Tracking",
        "Notification System",
        "Automation",
        "Workflow Automation",
        "Integrations",
        "Private workflow",
        "AI"
      ],
      "href": null,
      "categories": [
        "Automation"
      ],
      "image": "/assets/projects/api-monitoring-alert-system.png",
      "stackTags": [
        "Make",
        "AI Product UX",
        "Workflow Automation"
      ],
      "rating": 5,
      "detailTags": [
        "Automation",
        "Workflow Automation",
        "Integrations",
        "Private workflow",
        "API Monitoring",
        "Error Tracking",
        "Notification System",
        "AI",
        "Make",
        "AI Product UX"
      ],
      "developmentDate": "2016",
      "badge": "AI",
      "overview": "Internal workflow example prepared for portfolio presentation without a public live URL.",
      "contribution": "Built as a reusable automation concept showing orchestration logic, system flows, and production-minded backend thinking."
    },
    {
      "title": "Nextcare",
      "description": "Nextcare is a healthcare management and insurance technology platform focused on connecting insurers, healthcare providers, and insured members through digital health services and claims infrastructure. I worked on presenting healthcare administration workflows, partner-focused service positioning, member self-service experiences, and enterprise-grade platform messaging designed to support claims management, appointments, telehealth access, and large-scale healthcare ecosystem coordination.",
      "tags": [
        "HealthTech",
        "Insurance Technology",
        "Healthcare Management",
        "Enterprise Platform",
        "Claims Management",
        "Telehealth",
        "Digital Health",
        "Member Services"
      ],
      "href": "https://www.nextcarehealth.com/",
      "rating": 5,
      "badge": "HealthTech",
      "categories": [
        "Web",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/nextcarehealth.png",
      "stackTags": [
        "Healthcare Management Platform",
        "Insurance Admin UX",
        "Claims Management System",
        "Member Self-Service Portal",
        "Enterprise Health Platform",
        "Digital Health Services"
      ],
      "detailTags": [
        "Founded 1999",
        "Lebanon Origin",
        "Part of Allianz",
        "Insurers & Partners",
        "Healthcare Providers",
        "Insured Members",
        "Claims & Approvals",
        "Telehealth Services",
        "Online Appointments",
        "Lumi App",
        "Healthcare Network Access",
        "24/7 Care Team",
        "4M Insured Members",
        "120+ Partners",
        "Multi-Language Platform"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "VendiBean",
      "description": "VendiBean is a smart office coffee platform focused on barista-quality automated beverages, machine management technology, and workplace amenity experiences for modern teams. I worked on presenting high-volume coffee hardware, backend dashboard capabilities, real-time service visibility, and conversion-focused B2B product messaging designed to support office operations, employee satisfaction, and return-to-office engagement.",
      "tags": [
        "B2B Platform",
        "Office Coffee",
        "Smart Vending",
        "FoodTech",
        "Workplace Solutions",
        "IoT",
        "Dashboard",
        "Coffee Technology"
      ],
      "href": "https://www.vendibean.com/",
      "rating": 5,
      "badge": "FoodTech",
      "categories": [
        "Web",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/vendibean.png",
      "stackTags": [
        "Smart Office Coffee Platform",
        "B2B Service UX",
        "Machine Management Dashboard",
        "Real-Time Notifications",
        "IoT-Enabled Operations",
        "Conversion-Focused Product Site"
      ],
      "detailTags": [
        "San Diego California",
        "VendiBean LLC",
        "Office Coffee Machines",
        "Barista-Quality Drinks",
        "Fresh Bean-to-Cup",
        "Espresso Brewer",
        "High-Volume Machine",
        "300 Drink Capacity",
        "Backend Portal",
        "Centralized Dashboard",
        "Inventory Notifications",
        "Maintenance Alerts",
        "15+ Menu Options",
        "Non-Dairy Alternatives",
        "200 Cup Free Trial"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Energym",
      "description": "Energym is a clean-tech fitness platform focused on energy-generating smart bikes, performance-driven indoor cycling, and connected wellness experiences for home and business environments. I worked on presenting hardware-software product positioning, sustainability-led brand messaging, B2B solution flows, and conversion-focused digital journeys designed to support gyms, offices, live events, and high-performance home users.",
      "tags": [
        "CleanTech",
        "Fitness Technology",
        "Smart Bike",
        "IoT",
        "B2B Platform",
        "Sustainability",
        "Connected Fitness",
        "Wellness Tech"
      ],
      "href": "https://energym.io/",
      "rating": 5,
      "badge": "FitnessTech",
      "categories": [
        "Web",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/energym.png",
      "stackTags": [
        "Connected Fitness Platform",
        "Clean Energy Hardware UX",
        "B2B Solution Marketing",
        "Sustainability-Led Product Site",
        "Performance Data Experience",
        "Conversion-Focused Web Platform"
      ],
      "detailTags": [
        "RE:GEN Smart Bike",
        "Energy-Generating Bike",
        "Home Fitness",
        "Gym Solution",
        "Office Wellness",
        "Live Events",
        "OHM Battery",
        "Precision Digital Resistance",
        "ERG Mode",
        "Power Zone Feedback",
        "Auto-Controlled Resistance",
        "Clean Energy Generation",
        "Carbon Zero Mission",
        "AI-Driven Software",
        "Gymshark Accelerated"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Jontom",
      "description": "Jontom is a multi-category e-commerce platform focused on affordable everyday products across home, beauty, grocery, fashion, toys, and lifestyle categories. I worked on presenting broad catalog navigation, category-driven product discovery, promotional storefront sections, and conversion-focused shopping flows designed to support deal-driven browsing, general retail convenience, and accessible online purchasing for a wide consumer audience.",
      "tags": [
        "E-Commerce",
        "Multi-Category Store",
        "Retail",
        "Home Goods",
        "Beauty",
        "Fashion",
        "Lifestyle Commerce",
        "UK Storefront"
      ],
      "href": "https://jontom.co.uk/new/",
      "rating": 5,
      "badge": "E-Commerce",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/jontom.png",
      "stackTags": [
        "Multi-Category E-Commerce",
        "Category-Driven Storefront",
        "Promotional Retail UX",
        "General Merchandise Catalog",
        "Conversion-Focused Shopping",
        "Discount-Led Commerce"
      ],
      "detailTags": [
        "Scarborough UK",
        "North Yorkshire",
        "Home and Furniture",
        "Grocery",
        "Garden & DIY",
        "Health and Beauty",
        "Gift Sets",
        "Toys",
        "Sports and Leisure",
        "Clothing",
        "Clearance",
        "Free Shipping Over £50",
        "30-Day Return Policy",
        "Secure Payment",
        "JonTom LTD"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "8HEARTS",
      "description": "8HEARTS is a luxury diamond jewelry e-commerce platform focused on Hearts & Arrows craftsmanship, premium natural diamond collections, and appointment-led high-intent shopping experiences. I worked on presenting precision-cut diamond storytelling, category-driven product discovery, luxury brand positioning, and conversion-focused storefront flows designed to support engagements, gifting, milestone purchases, and premium jewelry browsing.",
      "tags": [
        "E-Commerce",
        "Luxury Jewelry",
        "Diamonds",
        "Natural Diamonds",
        "Rings",
        "Necklaces",
        "Bracelets",
        "Earrings"
      ],
      "href": "https://8hearts.com/",
      "rating": 5,
      "badge": "E-Commerce",
      "categories": [
        "Web",
      ],
      "image": "/assets/projects/8hearts.png",
      "stackTags": [
        "CNS",
        "wordpress",
        "Blogs",
        "Yoast SEO",
        "Google Maps"
      ],
      "detailTags": [
        "Luxury Jewelry Storefront",
        "Diamond Product Storytelling",
        "Appointment-Driven UX",
        "Category-Driven Shopping",
        "Premium Brand Presentation",
        "Conversion-Focused E-Commerce",       
        "Hearts & Arrows Diamonds",
        "Natural Diamond Rings",
        "Bracelets",
        "Earrings",
        "Necklaces",
        "Rings",
        "Book Appointment",
        "Luxury Gifting",
        "Engagement Jewelry",
        "Certified Diamonds",
        "Custom Design",
        "Newsletter Signup",
        "WhatsAPP"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Gorilla Competitions",
      "description": "Gorilla Competitions is a UK prize-draw platform focused on live and automated competition experiences for high-interest rewards such as cars, tech, and cash prizes. I worked on presenting ticket-based entry flows, winner announcement journeys, compliance-aware draw messaging, and conversion-focused competition pages designed to support repeat participation, transparent prize visibility, and high-engagement web interactions.",
      "tags": [
        "Competition Platform",
        "Prize Draws",
        "Raffle Platform",
        "Web Platform",
        "Ticketing",
        "Live Draws",
        "Consumer Engagement",
        "UK Platform"
      ],
      "href": "https://www.gorillacompetitions.co.uk/",
      "rating": 5,
      "badge": "Web Platform",
      "categories": [
        "Web",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/gorillacompetitions.png",
      "stackTags": [
        "Competition Web Platform",
        "Ticket Purchase Flow",
        "Winner Reveal UX",
        "Live Draw Experience",
        "Compliance-Aware Messaging",
        "Conversion-Focused Landing Pages"
      ],
      "detailTags": [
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
      "title": "Herald Lenders",
      "description": "Herald Lenders is a digital lending platform focused on fast online applications, verification-driven onboarding, and accessible financing services for individuals and businesses. I worked on presenting loan-product journeys, trust-focused financial service messaging, online verification flows, and conversion-oriented application experiences designed to support quick approvals, funding accessibility, and streamlined borrower interaction.",
      "tags": [
        "FinTech",
        "Lending Platform",
        "Digital Loans",
        "Financial Services",
        "Online Application",
        "Business Financing",
        "Personal Loans",
        "Verification Flow"
      ],
      "href": "https://heraldlenders.com/",
      "rating": 5,
      "badge": "FinTech",
      "categories": [
        "Web",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/heraldlenders.png",
      "stackTags": [
        "Digital Lending Platform",
        "Online Application UX",
        "Verification-Driven Onboarding",
        "Financial Service Web Platform",
        "Conversion-Focused Landing Pages",
        "Trust-Based FinTech UX"
      ],
      "detailTags": [
        "Personal Loans",
        "Business Financing",
        "Emergency Cash",
        "Home Loans",
        "Online Loan Application",
        "Quick Approval Flow",
        "Bank Verification",
        "Email Verification",
        "Loan Services",
        "Support Contact",
        "Financial Onboarding",
        "Borrower Portal",
        "Fast Funding Messaging",
        "FAQ Section",
        "Contact Form"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "GAIL Network",
      "description": "GAIL Network is an invite-only enterprise AI leadership platform focused on helping senior executives turn AI strategy into practical business outcomes through curated peer groups, structured sessions, and governance-focused discussions. I worked on presenting executive community positioning, industry-specific AI leadership tracks, membership-driven engagement flows, and trust-focused platform messaging designed to support strategic alignment, AI maturity growth, and real-world adoption across global organizations.",
      "tags": [
        "AI Platform",
        "Executive Network",
        "Enterprise AI",
        "Governance",
        "Private Community",
        "Leadership",
        "Digital Transformation",
        "Membership Platform"
      ],
      "href": "https://www.gailnetwork.com/",
      "rating": 5,
      "badge": "AI Platform",
      "categories": [
        "AI/Data",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/gailnetwork.png",
      "stackTags": [
        "Enterprise AI Platform",
        "Executive Membership UX",
        "Governance-Focused Community",
        "Industry-Specific AI Programs",
        "Private Network Experience",
        "Trust-Based B2B Platform"
      ],
      "detailTags": [
        "Invite-Only Community",
        "Senior Executives",
        "Enterprise AI Adoption",
        "AI Governance",
        "AI Maturity",
        "Life Sciences SIG",
        "CPG SIG",
        "Compliance SIG",
        "Quarterly Rhythm",
        "Virtual + In-Person",
        "Confidential Sessions",
        "Practical Outputs",
        "Peer Learning",
        "Sponsor Opportunities",
        "Verilance.ai"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "D² Trading",
      "description": "D² Trading is a financial trading web platform focused on secure account access, user onboarding, and branded trading-portal experiences for digital finance users. I worked on presenting a streamlined authentication flow, platform-led product positioning, and trust-focused interface structure designed to support account-based access, financial service usability, and a clean entry point for a broader trading ecosystem.",
      "tags": [
        "FinTech",
        "Trading Platform",
        "Web Platform",
        "Financial Services",
        "User Portal",
        "Authentication Flow",
        "Account Access",
        "Digital Finance"
      ],
      "href": "https://www.d2trading.com/",
      "rating": 5,
      "badge": "FinTech",
      "categories": [
        "Web",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/d2trading.png",
      "stackTags": [
        "Financial Trading Platform",
        "Authentication UX",
        "Account Access Portal",
        "Trust-Focused Interface",
        "Platform Entry Experience",
        "FinTech Web Application"
      ],
      "detailTags": [
        "TradeVision",
        "Global Securities",
        "Sign In Flow",
        "Create Account",
        "Forgot Password",
        "Email Login",
        "Password Access",
        "Financial Portal",
        "Trading Access",
        "Web Authentication",
        "User Onboarding",
        "Secure Entry Point",
        "Platform Branding",
        "Digital Trading",
        "Account Recovery"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Kunal Jewelers",
      "description": "Kunal Jewelers is a fine jewelry e-commerce platform focused on South Asian gold jewelry, bridal collections, and appointment-driven luxury shopping experiences. I worked on presenting category-rich product discovery, gold and diamond collection merchandising, high-intent customer support flows, and conversion-focused storefront experiences designed to support wedding purchases, gifting, milestone shopping, and premium jewelry browsing.",
      "tags": [
        "E-Commerce",
        "Luxury Jewelry",
        "Gold Jewelry",
        "Bridal Jewelry",
        "Diamond Jewelry",
        "South Asian Jewelry",
        "Retail",
        "Appointment Shopping"
      ],
      "href": "https://kunaljewels.com/",
      "rating": 5,
      "badge": "E-Commerce",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/kunaljewels.png",
      "stackTags": [
        "Luxury Jewelry Storefront",
        "Bridal Jewelry UX",
        "Category-Driven Shopping",
        "Appointment-Driven Support",
        "Premium Product Merchandising",
        "Conversion-Focused E-Commerce"
      ],
      "detailTags": [
        "Jackson Heights NY",
        "Hicksville NY",
        "22KT Gold Jewelry",
        "Gold Necklace Sets",
        "Bridal Sets",
        "Gold Bangles",
        "Gold Earrings",
        "Gold Rings",
        "Wedding Bands",
        "Diamond Jewelry",
        "Silver Items",
        "Name Plates",
        "Video Chat Support",
        "Book Appointment",
        "Indian Jewelry Store"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Shark Eyes Australia",
      "description": "Shark Eyes Australia is an ocean-safety and premium water-sports e-commerce platform focused on shark deterrent gear, wetsuits, and performance-driven equipment for surf, dive, and spear users. I worked on presenting product-led ocean safety storytelling, category-driven gear discovery, founder-led brand positioning, and conversion-focused storefront flows designed to support adventurous water-sport audiences with premium protective and technical equipment.",
      "tags": [
        "E-Commerce",
        "Ocean Safety",
        "Water Sports",
        "Wetsuits",
        "Shark Deterrent",
        "Surfing",
        "Diving",
        "Outdoor Gear"
      ],
      "href": "https://www.sharkeyes.com.au/",
      "rating": 5,
      "badge": "E-Commerce",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/sharkeyesaustralia.png",
      "stackTags": [
        "E-Commerce Platform",
        "Ocean Gear Storefront",
        "Founder-Led Brand UX",
        "Technical Product Storytelling",
        "Lifestyle Commerce",
        "Conversion-Focused Shopping"
      ],
      "detailTags": [
        "Redirects to Shark Eyes Global",
        "Premium Ocean Gear",
        "Gen3 Wetsuits",
        "Surf Dive Spear",
        "Shark Deterrents",
        "Thermal Rash Vests",
        "365 Day Guarantee",
        "Compression Resistant Neoprene",
        "Made for Water Sports",
        "Store Locator",
        "Field Notes",
        "In the Media",
        "Ambassadors",
        "B2B Portal",
        "AUD Storefront"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "thingsbetween",
      "description": "thingsbetween is a fashion and lifestyle e-commerce platform focused on curated apparel, knitwear, dresses, accessories, and small lifestyle goods through a soft, boutique-style shopping experience. I worked on presenting seasonal collections, category-driven product discovery, editorial storefront flows, and conversion-focused retail interactions designed to support trend-led browsing, everyday style shopping, and cohesive brand storytelling.",
      "tags": [
        "E-Commerce",
        "Fashion Boutique",
        "Women's Fashion",
        "Lifestyle Brand",
        "Apparel",
        "Accessories",
        "Boutique Retail",
        "Shopify"
      ],
      "href": "https://thethingsbetween.com/",
      "rating": 5,
      "badge": "E-Commerce",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/thethingsbetween.png",
      "stackTags": [
        "Fashion E-Commerce Platform",
        "Boutique Storefront UX",
        "Seasonal Merchandising",
        "Category-Driven Shopping",
        "Lifestyle Commerce",
        "Conversion-Focused Retail"
      ],
      "detailTags": [
        "Shopify Storefront",
        "Gentle Spring",
        "New Arrivals",
        "Soft Knit Sets",
        "Cardigans",
        "Blouses",
        "Mini Dresses",
        "Maxi Dresses",
        "Unisex",
        "Home Goods",
        "Bags",
        "Accessories",
        "The Little Things",
        "Free Shipping Over $150",
        "@thingsbetween_"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "WORX",
      "description": "WORX is a consumer power tools and outdoor equipment e-commerce platform focused on cordless innovation, category-driven product discovery, and performance-led shopping experiences for home, garden, and DIY users. I worked on presenting battery-ecosystem messaging, feature-rich product families, trust-focused support flows, and conversion-oriented storefront experiences designed to support homeowners, makers, and advanced DIY customers across a wide range of project needs.",
      "tags": [
        "E-Commerce",
        "Power Tools",
        "Outdoor Equipment",
        "DIY",
        "Lawn & Garden",
        "Home Improvement",
        "Cordless Tools",
        "Consumer Hardware"
      ],
      "href": "https://www.worx.com/",
      "rating": 5,
      "badge": "E-Commerce",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/worx.png",
      "stackTags": [
        "Hardware E-Commerce Platform",
        "Category-Driven Storefront",
        "Battery Ecosystem UX",
        "Product-Led Merchandising",
        "Conversion-Focused Shopping",
        "Support-Integrated Retail Experience"
      ],
      "detailTags": [
        "Founded 2007",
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
      "title": "8Elements Technologies",
      "description": "8Elements Technologies is an IT consulting and staffing platform focused on technology talent solutions, enterprise support, and cloud-based service delivery for businesses across multiple industries. I worked on presenting staffing augmentation services, consulting-led business positioning, hiring-driven service pages, and trust-focused B2B messaging designed to support resource scaling, technology delivery, and long-term client partnership growth.",
      "tags": [
        "IT Consulting",
        "Staffing",
        "Staff Augmentation",
        "Enterprise Solutions",
        "Cloud Services",
        "B2B Services",
        "Technology Recruiting",
        "Digital Transformation"
      ],
      "href": "https://8elementstech.com/",
      "rating": 5,
      "badge": "IT Services",
      "categories": [
        "Web",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/8elementstech.png",
      "stackTags": [
        "IT Consulting Platform",
        "Staffing Services UX",
        "B2B Service Positioning",
        "Hiring-Focused Web Platform",
        "Enterprise Solutions Marketing",
        "Trust-Based Lead Generation"
      ],
      "detailTags": [
        "Plano Texas",
        "Dallas Area",
        "IT Consulting",
        "Staff Augmentation",
        "Enterprise Solutions",
        "Cloud Based Services",
        "Java Developer",
        "Full Stack Developer",
        "DevOps Engineering",
        "Database Admin",
        "SDET Java Python",
        "Advanced SQL & Python",
        "24/7 Support",
        "Technology Staffing",
        "Human Capital Solutions"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Fun House",
      "description": "Fun House is a family entertainment web platform focused on indoor play experiences, arcade activities, rides, and birthday-party bookings through a fun, conversion-focused customer journey. I worked on presenting activity-based pricing, booking-driven user flows, membership and gift-card offerings, and family-friendly service messaging designed to support quick decision-making, repeat visits, and event-based engagement.",
      "tags": [
        "Entertainment Platform",
        "Family Fun Center",
        "Arcade",
        "Indoor Play",
        "Birthday Parties",
        "Booking Platform",
        "Kids Activities",
        "Membership"
      ],
      "href": "https://comfortfunhouse.com/",
      "rating": 5,
      "badge": "Web Platform",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/funhouse.png",
      "stackTags": [
        "Family Entertainment Platform",
        "Booking-Driven UX",
        "Activity-Based Storefront",
        "Membership Sales Flow",
        "Event Conversion Experience",
        "Customer-Friendly Web Platform"
      ],
      "detailTags": [
        "Indoor Play Area",
        "Arcade Games",
        "Rides",
        "Birthday Parties",
        "Online Booking",
        "Gift Cards",
        "Monthly Membership",
        "Family Membership",
        "Waiver Form",
        "Merchandise",
        "Play Packages",
        "Token System",
        "Private Party Room",
        "Walk-Ins Allowed",
        "Family Entertainment Center"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Endorse Learning",
      "description": "Endorse Learning is an online education platform focused on accessible professional training, skills development, and category-based digital learning experiences. I worked on presenting course-led discovery flows, trust-focused educational platform messaging, structured learner journeys, and conversion-oriented enrollment experiences designed to support upskilling, certification-focused learning, and practical knowledge access across multiple industries.",
      "tags": [
        "EdTech",
        "E-Learning",
        "Online Courses",
        "Training Platform",
        "Professional Development",
        "Skills Learning",
        "Digital Education",
        "Web Platform"
      ],
      "href": "https://endorselearning.co.uk/",
      "rating": 5,
      "badge": "EdTech",
      "categories": [
        "Web",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/endorselearning.png",
      "stackTags": [
        "E-Learning Platform",
        "Course Discovery UX",
        "Enrollment-Focused Web Flow",
        "Category-Driven Learning Portal",
        "Digital Training Experience",
        "Trust-Focused Education Platform"
      ],
      "detailTags": [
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
        "Hospitality",
        "Hotel Website",
        "Booking Platform",
        "Spa",
        "Business Travel",
        "Events",
        "Wedding Venue",
        "Accommodation"
      ],
      "href": "https://www.europarkhotelbursa.com/",
      "rating": 5,
      "badge": "Hospitality",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/europarkhotelbursa.png",
      "stackTags": [
        "Hotel Booking Platform",
        "Hospitality Web Experience",
        "Room Discovery UX",
        "Event Venue Presentation",
        "Service-Led Conversion Flow",
        "Trust-Focused Guest Journey"
      ],
      "detailTags": [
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
      "title": "High Ticket Solutions",
      "description": "High Ticket Solutions is a sales enablement and revenue-growth platform focused on done-for-you high-ticket sales systems, remote team buildout, and performance-driven business scaling. I worked on presenting consulting-led service flows, closer and setter recruitment positioning, analytics-backed sales operations, and conversion-focused B2B messaging designed to help founders scale premium offers through structured sales processes and outsourced growth infrastructure.",
      "tags": [
        "Sales Platform",
        "Revenue Growth",
        "B2B Services",
        "High-Ticket Sales",
        "Lead Generation",
        "Appointment Setting",
        "Sales Operations",
        "Consulting"
      ],
      "href": "https://www.highticketsolutions.com/",
      "rating": 5,
      "badge": "B2B Platform",
      "categories": [
        "Web",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/highticketsolutions.png",
      "stackTags": [
        "Sales Enablement Platform",
        "B2B Service Positioning",
        "Closer & Setter Recruitment",
        "Performance-Driven Growth UX",
        "Analytics-Led Sales Operations",
        "Conversion-Focused Landing Pages"
      ],
      "detailTags": [
        "Calgary Canada",
        "Done-For-You Sales",
        "Sales and Marketing",
        "Remote Closers",
        "Appointment Setters",
        "Consulting",
        "Build Out",
        "Operations",
        "Advanced Analytics",
        "Call Insights",
        "Lead Qualification",
        "Sales Leadership",
        "10x Revenue Guarantee",
        "Zero Upfront Fees",
        "No Monthly Retainer"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "IT World",
      "description": "IT World is an IT services and infrastructure platform focused on consultancy, cybersecurity, virtualization, hardware solutions, and scalable business technology support. I worked on presenting enterprise-focused service positioning, infrastructure modernization offerings, hardware supply solutions, and trust-oriented lead-generation flows designed to support business growth, operational stability, and secure digital transformation.",
      "tags": [
        "IT Services",
        "IT Consultancy",
        "Cybersecurity",
        "Infrastructure",
        "Server Virtualization",
        "Hardware Solutions",
        "B2B Services",
        "Digital Transformation"
      ],
      "href": "https://it-world.ae/",
      "rating": 5,
      "badge": "IT Services",
      "categories": [
        "Web",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/itworld.png",
      "stackTags": [
        "IT Services Platform",
        "Infrastructure Consulting UX",
        "B2B Service Positioning",
        "Cybersecurity Service Pages",
        "Hardware Solutions Marketing",
        "Lead-Generation Web Platform"
      ],
      "detailTags": [
        "Dubai UAE",
        "IT Consultancy",
        "Server Virtualization",
        "IT Retrofitting",
        "Cybersecurity Services",
        "Refurbished IT Hardware",
        "Hardware Rental Supply",
        "Printer Rental",
        "UPS Supply",
        "Online Double Conversion UPS",
        "Skilled IT Professionals",
        "Rapid Support Response",
        "Competitive Pricing",
        "sales@it-world.ae",
        "+971551239888"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Naba Digital",
      "description": "Naba Digital is a digital marketing and web development platform focused on SEO, paid media, content creation, social media management, influencer marketing, and business growth strategy. I worked on presenting agency service positioning, conversion-focused lead-generation flows, trust-driven brand messaging, and performance-oriented digital solutions designed to help businesses improve visibility, strengthen brand presence, and scale through measurable online growth.",
      "tags": [
        "Digital Marketing",
        "SEO",
        "Web Development",
        "PPC",
        "Social Media",
        "Influencer Marketing",
        "Content Creation",
        "B2B Services"
      ],
      "href": "https://nabadigital.com/",
      "rating": 5,
      "badge": "Digital Agency",
      "categories": [
        "Web",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/nabadigital.png",
      "stackTags": [
        "Digital Marketing Platform",
        "Agency Lead-Generation UX",
        "SEO Service Positioning",
        "Web Design & Development",
        "Performance-Driven B2B Messaging",
        "Conversion-Focused Service Website"
      ],
      "detailTags": [
        "Dubai UAE",
        "Al Murqabat",
        "SEO Optimization",
        "Influencer Marketing",
        "Paid Advertising",
        "PPC Campaigns",
        "Content Creation",
        "Social Media Management",
        "Web Design",
        "Web Development",
        "Growth Strategy",
        "Lead Generation",
        "24/7 Support",
        "Call-Back Request",
        "Business Analysis"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "NexMuv",
      "description": "NexMuv is a relocation and moving-services web platform focused on simplifying personal, corporate, and office moves through transparent pricing, centralized coordination, and service-led customer journeys. I worked on presenting quote-driven onboarding, relocation service discovery, financing-supported checkout flows, and trust-focused operational messaging designed to support smoother bookings, clearer expectations, and a more organized moving experience.",
      "tags": [
        "Web Platform",
        "Moving Services",
        "Relocation",
        "Logistics",
        "Corporate Moving",
        "Office Moves",
        "Quote System",
        "Service Platform"
      ],
      "href": "https://nexmuv.com/",
      "rating": 5,
      "badge": "Web Platform",
      "categories": [
        "Web",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/nexmuv.png",
      "stackTags": [
        "Moving Services Platform",
        "Quote-Driven UX",
        "Relocation Workflow Design",
        "Customer Coordination Flow",
        "Financing-Integrated Checkout",
        "Trust-Focused Service Website"
      ],
      "detailTags": [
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
      "title": "Northwick Cyber",
      "description": "Northwick Cyber is a cybersecurity services platform focused on risk reduction, incident readiness, and managed security support for businesses facing increasingly complex digital threats. I worked on presenting consulting-led security services, response-driven customer journeys, compliance-focused messaging, and trust-based B2B platform flows designed to support resilience, visibility, and stronger security posture across modern IT environments.",
      "tags": [
        "Cybersecurity",
        "Managed Security",
        "Incident Response",
        "Threat Monitoring",
        "Risk Management",
        "Compliance",
        "Cloud Security",
        "B2B Services"
      ],
      "href": "https://northwickcyber.com/",
      "rating": 5,
      "badge": "Cybersecurity",
      "categories": [
        "Web",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/northwickcyber.png",
      "stackTags": [
        "Cybersecurity Services Platform",
        "Managed Security UX",
        "Incident Response Positioning",
        "Compliance-Focused B2B Messaging",
        "Trust-Based Lead Generation",
        "Security Consulting Website"
      ],
      "detailTags": [
        "Neutral Bay NSW",
        "Australia",
        "Bushey Pty Ltd",
        "CYBERv360",
        "Penetration Testing",
        "24/7 Incident Response",
        "24/7 Threat Monitoring",
        "Security Assessment",
        "Strategy and Planning",
        "Data Privacy",
        "Cloud Security",
        "Identity and Access Management",
        "Governance Risk and Compliance",
        "Employee Training",
        "Disaster Recovery Advisory"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Ha Giang Loop With Odyssey",
      "description": "Ha Giang Loop With Odyssey is a travel and booking platform focused on guided loop adventures, hostel services, motorbike rentals, and transport coordination for travelers exploring northern Vietnam. I worked on presenting tour-based service discovery, route-focused itinerary storytelling, accommodation and rental offerings, and conversion-oriented booking flows designed to support adventure travel planning, trust-building, and memorable group or private tour experiences.",
      "tags": [
        "Travel Platform",
        "Tour Booking",
        "Adventure Travel",
        "Motorbike Tours",
        "Hostel Booking",
        "Transportation",
        "Vietnam Travel",
        "Outdoor Experience"
      ],
      "href": "https://www.odysseyhagiangloop.com/",
      "rating": 5,
      "badge": "Travel Platform",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/odysseyhagiangloop.png",
      "stackTags": [
        "Tour Booking Platform",
        "Adventure Travel UX",
        "Itinerary-Driven Storytelling",
        "Hostel & Rental Services",
        "Conversion-Focused Booking Flow",
        "Travel Experience Website"
      ],
      "detailTags": [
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
      "title": "Rolls Right Driving School",
      "description": "Rolls Right Driving School is a driver training and booking platform focused on in-car lessons, road test preparation, and flexible scheduling for beginner, refresher, foreign, and out-of-province drivers. I worked on presenting lesson packages, service-area targeting, trust-focused review content, and conversion-oriented booking flows designed to help learners build confidence, prepare for ICBC road tests, and schedule training conveniently across Surrey, Delta, and Langley.",
      "tags": [
        "Driving School",
        "Driver Training",
        "Road Test Prep",
        "Booking Platform",
        "Education Services",
        "Local Services",
        "ICBC Training",
        "Automotive Education"
      ],
      "href": "https://rollsrightdrivingschool.ca/",
      "rating": 5,
      "badge": "Education Services",
      "categories": [
        "Web",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/rollsrightdrivingschool.png",
      "stackTags": [
        "Service Booking Platform",
        "Lesson Package UX",
        "Local Lead-Generation Website",
        "Review-Driven Trust Design",
        "Conversion-Focused Service Pages",
        "Education Service Web Platform"
      ],
      "detailTags": [
        "24 Hours Online Booking",
        "Class 4 5 7 Lessons",
        "Road Test Preparation",
        "Road Test Vehicle Use",
        "Free Pick-Up & Drop-Off",
        "Surrey",
        "Delta",
        "Langley",
        "ICBC Resources",
        "Video Instruction",
        "Google Reviews",
        "WhatsApp Contact",
        "Google Maps Location",
        "Pricing Packages",
        "FAQ"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Sea Green Hotel",
      "description": "Sea Green Hotel is a hospitality and booking-focused web platform designed to showcase sea-view accommodation, heritage stay experiences, and event-friendly travel stays in the heart of Mumbai. I worked on presenting room categories, trust-focused hotel messaging, attraction-led travel content, and conversion-oriented booking flows designed to support both leisure and business travelers looking for a scenic stay on Marine Drive.",
      "tags": [
        "Hospitality",
        "Hotel Website",
        "Booking Platform",
        "Travel Accommodation",
        "Sea View Hotel",
        "Business Travel",
        "Leisure Travel",
        "Guest Services"
      ],
      "href": "https://www.seagreenhotel.com/",
      "rating": 5,
      "badge": "Hospitality",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/seagreenhotel.png",
      "stackTags": [
        "Hotel Booking Platform",
        "Hospitality Web Experience",
        "Room Discovery UX",
        "Attraction-Led Travel Content",
        "Service-Led Conversion Flow",
        "Trust-Focused Guest Journey"
      ],
      "detailTags": [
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
      "title": "Universal Basic Income",
      "description": "Universal Basic Income is a policy-focused informational web platform designed to explain the principles, debates, and future implications of UBI through educational content, global case studies, and thought-leadership resources. I worked on presenting research-driven topic structures, article-led knowledge discovery, policy comparison content, and trust-focused editorial flows designed to help visitors understand UBI, explore global pilot programs, and engage with future-of-work discussions.",
      "tags": [
        "Policy Platform",
        "Editorial Website",
        "Research Content",
        "Public Policy",
        "Future of Work",
        "AI & Society",
        "Educational Platform",
        "Thought Leadership"
      ],
      "href": "https://universalbasicincome.com/",
      "rating": 5,
      "badge": "Editorial Platform",
      "categories": [
        "Web",
        "AI/Data"
      ],
      "image": "/assets/projects/universalbasicincome.png",
      "stackTags": [
        "Editorial Content Platform",
        "Knowledge Architecture",
        "Topic-Driven Navigation",
        "Research-Focused UX",
        "Article-Led Discovery",
        "Trust-Focused Information Design"
      ],
      "detailTags": [
        "What is UBI",
        "Why UBI Matters",
        "UBI vs Welfare",
        "The Cost Question",
        "Global Pilots",
        "UBI in Finland",
        "UBI in the USA",
        "UBI in Canada",
        "UBI in Africa",
        "AI and Automation",
        "Future of Work",
        "Arguments For UBI",
        "Arguments Against UBI",
        "Blog Articles",
        "Contact Page"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "WebRowdy",
      "description": "WebRowdy is a digital marketing and development platform focused on SEO, paid media, content growth, reputation management, and conversion-driven web solutions for businesses seeking stronger online visibility. I worked on presenting service-led agency positioning, trust-focused case study content, performance-oriented marketing messaging, and lead-generation website flows designed to support client acquisition, measurable growth, and long-term digital expansion.",
      "tags": [
        "Digital Marketing",
        "SEO",
        "PPC",
        "Social Media Marketing",
        "Content Marketing",
        "Web Development",
        "Mobile App Development",
        "Lead Generation"
      ],
      "href": "https://webrowdy.com/",
      "rating": 5,
      "badge": "Digital Agency",
      "categories": [
        "Web",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/webrowdy.png",
      "stackTags": [
        "Agency Service Website",
        "Lead-Generation UX",
        "SEO Service Positioning",
        "Case Study Presentation",
        "Conversion-Focused Landing Pages",
        "Trust-Driven B2B Messaging"
      ],
      "detailTags": [
        "Dallas Texas",
        "Search Engine Optimization",
        "Answer Engine Optimization",
        "Social Media Marketing",
        "Pay Per Click",
        "Content Marketing",
        "Email Marketing",
        "Online Reputation Management",
        "Web Development",
        "Mobile App Development",
        "Pricing",
        "Case Studies",
        "Video Testimonials",
        "Blog",
        "Newsletter Signup"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "MeetWithMe.ai",
      "description": "MeetWithMe.ai is an AI scheduling and meeting-coordination platform focused on reducing back-and-forth communication through assistant-led booking, rescheduling, follow-ups, and calendar-aware availability management. I worked on presenting conversational scheduling flows, trust-focused productivity messaging, guest-friendly booking experiences, and conversion-oriented SaaS pages designed to help professionals save time and handle meeting changes more smoothly.",
      "tags": [
        "AI Platform",
        "Scheduling SaaS",
        "Productivity Tool",
        "Calendar Assistant",
        "Meeting Automation",
        "Conversational Booking",
        "Workflow Automation",
        "Business Productivity"
      ],
      "href": "https://www.meetwithme.ai/",
      "rating": 5,
      "badge": "AI Platform",
      "categories": [
        "AI/Data",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/meetwithmeai.png",
      "stackTags": [
        "AI Scheduling Platform",
        "Conversational Booking UX",
        "Productivity SaaS Positioning",
        "Assistant-Led Coordination Flow",
        "Conversion-Focused SaaS Website",
        "Trust-Focused User Experience"
      ],
      "detailTags": [
        "AI Scheduling Assistant",
        "Meeting Rescheduling",
        "Booking Links",
        "Google Sign-In",
        "Microsoft Sign-In",
        "Free Plan",
        "Plus Plan",
        "Premium Plan",
        "Custom Branding URL",
        "One-Off Booking Links",
        "Offline-Only Meeting Links",
        "Email Verification",
        "Guest Language Support",
        "Email Reminders",
        "Meeting Agenda Prompts"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Twym",
      "description": "Twym is a networking and relationship-management platform focused on digital business cards, smart lead capture, AI-assisted follow-up, and calendar-connected networking workflows. I worked on presenting connection-driven product flows, profile-based sharing experiences, event-oriented lead capture, and trust-focused platform messaging designed to help professionals, teams, and event participants turn real interactions into stronger long-term relationships.",
      "tags": [
        "Networking Platform",
        "Digital Business Card",
        "Lead Capture",
        "AI Assistant",
        "Calendar Integration",
        "CRM Companion",
        "Event Networking",
        "Productivity Platform"
      ],
      "href": "https://www.twym.com/",
      "rating": 5,
      "badge": "AI Platform",
      "categories": [
        "AI/Data",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/twym.png",
      "stackTags": [
        "Relationship Management Platform",
        "Digital Identity UX",
        "Lead Capture Workflow",
        "Calendar-Connected Networking",
        "AI-Assisted Follow-Up",
        "Conversion-Focused SaaS Website"
      ],
      "detailTags": [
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
      "title": "10XTraders.AI",
      "description": "10XTraders.AI is an AI-powered trading platform focused on building, deploying, and operating professional-grade trading systems through a unified terminal experience. I worked on presenting prompt-based strategy creation, importable system workflows, multi-exchange trading operations, and control-oriented platform messaging designed to help experienced traders run, monitor, and optimize live trading logic with clearer visibility and risk boundaries.",
      "tags": [
        "AI Platform",
        "FinTech",
        "Trading Platform",
        "Algorithmic Trading",
        "Multi-Exchange Trading",
        "Risk Management",
        "Real-Time Monitoring",
        "Automation"
      ],
      "href": "https://10xtraders.ai/",
      "rating": 5,
      "badge": "AI Platform",
      "categories": [
        "AI/Data",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/10xtradersai.png",
      "stackTags": [
        "AI Trading Platform",
        "Terminal-Based UX",
        "System Deployment Workflow",
        "Multi-Exchange Operations",
        "Risk-Controlled Trading Interface",
        "Real-Time Monitoring Experience"
      ],
      "detailTags": [
        "10XT Trading Terminal",
        "Control Plane",
        "Strategy Prompt Input",
        "Strategy Import",
        "Proven System Selection",
        "Paper Mode",
        "Live Market Operation",
        "Spot Trading",
        "Perpetual Trading",
        "Capital Allocation Controls",
        "Risk Settings",
        "Lifecycle States",
        "Live Charts",
        "Streaming Logs",
        "AI Optimization"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Coast",
      "description": "Coast is a fleet and expense management platform focused on fuel cards, field spending, corporate cards, and integrated back-office controls for businesses with vehicles and field teams. I worked on presenting card-based spend management, fraud-prevention workflows, integration-driven operations, and conversion-focused SaaS messaging designed to help companies control fuel, field, and office expenses in one unified system.",
      "tags": [
        "FinTech",
        "Fleet Management",
        "Expense Management",
        "Corporate Cards",
        "Fuel Cards",
        "SaaS Platform",
        "Business Automation",
        "Operations Platform"
      ],
      "href": "https://coastpay.com/",
      "rating": 5,
      "badge": "FinTech",
      "categories": [
        "Web",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/coastpay.png",
      "stackTags": [
        "Expense Management Platform",
        "Fleet Spend Control UX",
        "Fraud Prevention Workflow",
        "Integration-Driven Operations",
        "Conversion-Focused SaaS Website",
        "Business Finance Platform"
      ],
      "detailTags": [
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
      "title": "Emergent Ventures",
      "description": "Emergent Ventures is a corporate venture capital platform focused on connecting large enterprises with emerging innovators through strategic investment, startup growth support, and enterprise integration expertise. I worked on presenting partner credibility, investment-focused positioning, corporate innovation messaging, and trust-oriented lead-generation flows designed to help established companies identify high-potential ventures and deliver meaningful strategic outcomes.",
      "tags": [
        "Venture Capital",
        "Corporate Venture Capital",
        "Investment Platform",
        "Startup Growth",
        "Innovation Strategy",
        "Enterprise Innovation",
        "Finance",
        "Business Advisory"
      ],
      "href": "https://emergentventures.vc/",
      "rating": 5,
      "badge": "Investment Platform",
      "categories": [
        "Web",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/emergentventures.png",
      "stackTags": [
        "Corporate Venture Capital Website",
        "Trust-Focused B2B Platform",
        "Partner Credibility Presentation",
        "Investment Thesis Messaging",
        "Lead-Generation Website",
        "Enterprise Innovation Positioning"
      ],
      "detailTags": [
        "Corporate Venture Capital Partner",
        "Australian Companies",
        "US Investment Access",
        "Partner Profiles",
        "Team Section",
        "Experience Section",
        "Technology Expertise",
        "Enterprise Integration",
        "Operational Know-how",
        "Entrepreneurial Success",
        "Investment Track Record",
        "LinkedIn Profiles",
        "Contact Form",
        "Sydney NSW",
        "388 George Street"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Option Premium LLC",
      "description": "Option Premium LLC is an online notarization platform focused on fast document notarization, identity verification, and legally valid remote signing workflows for individuals and businesses. I worked on presenting trust-focused legal service messaging, pricing-led conversion flows, review-driven credibility, and user-friendly notarization journeys designed to help customers complete important document transactions quickly and securely from anywhere.",
      "tags": [
        "LegalTech",
        "Online Notarization",
        "Identity Verification",
        "Remote Signing",
        "Digital Documents",
        "Trust Platform",
        "Business Services",
        "Web Platform"
      ],
      "href": "https://optionpremium.llc/",
      "rating": 5,
      "badge": "LegalTech",
      "categories": [
        "Web",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/optionpremiumllc.png",
      "stackTags": [
        "Online Notary Platform",
        "Trust-Focused Service UX",
        "Pricing-Driven Conversion Flow",
        "Identity Verification Journey",
        "Legal Service Web Platform",
        "Review-Led Credibility Design"
      ],
      "detailTags": [
        "Online Notarization",
        "24/7 Access to Notaries",
        "Accepted in All 50 States",
        "$25 First Notary Seal",
        "Additional Notary Seals",
        "On-Demand Witnesses",
        "Additional Signers",
        "Video Call Notary Session",
        "Document Upload",
        "Identity Verification",
        "Document Download and Sharing",
        "For Individuals",
        "For Notaries",
        "For Businesses",
        "FAQs"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "UNBREAKABLE",
      "description": "UNBREAKABLE is a fitness coaching and training platform focused on pain-free performance, strength development, longevity, and sustainable health results through app-based programming. I worked on presenting expert-led training tracks, membership-driven fitness journeys, nutrition support, and conversion-oriented coaching flows designed to help users train smarter, recover better, and build strength without burnout or injury.",
      "tags": [
        "Fitness Platform",
        "Coaching App",
        "Training Programs",
        "Health & Longevity",
        "Nutrition Coaching",
        "Membership Platform",
        "Performance Training",
        "Wellness Platform"
      ],
      "href": "https://becomeunbreakable.com/",
      "rating": 5,
      "badge": "Fitness Platform",
      "categories": [
        "Web",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/unbreakable.png",
      "stackTags": [
        "Fitness Membership Platform",
        "Program-Led UX",
        "Coaching-Driven Conversion Flow",
        "Health & Performance Website",
        "Community-Based Training Experience",
        "Trust-Focused Subscription Platform"
      ],
      "detailTags": [
        "Pain-Free Performance Training",
        "Dr. John Rusin",
        "Expert Coaching",
        "Workout Calendar",
        "In-App Messaging",
        "Discussion Boards",
        "Nutrition Guides",
        "Macro Calculators",
        "Meal Plans",
        "Grocery Lists",
        "Demo Videos",
        "Mobility Work",
        "Hybrid Health",
        "Functional Kettlebell Training",
        "Women’s Strength Program"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Jason Ruedy",
      "description": "Jason Ruedy is a mortgage and lending-focused web platform built around personal-brand credibility, home loan services, and refinance guidance for buyers across Denver and greater Colorado. I worked on presenting lender expertise, trust-focused service messaging, educational content flows, and conversion-oriented contact journeys designed to help homebuyers, refinancers, and credit-challenged borrowers navigate financing options with more clarity and confidence.",
      "tags": [
        "FinTech",
        "Mortgage Services",
        "Home Loans",
        "Refinance",
        "Lending Platform",
        "Personal Brand Website",
        "Financial Services",
        "Lead Generation"
      ],
      "href": "https://jasonruedy.com/",
      "rating": 5,
      "badge": "FinTech",
      "categories": [
        "Web",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/jasonruedy.png",
      "stackTags": [
        "Mortgage Services Website",
        "Personal Brand Platform",
        "Trust-Focused Lead Generation",
        "Educational Financial Content",
        "Service-Led Conversion Flow",
        "Local Finance Business Website"
      ],
      "detailTags": [
        "Denver Colorado",
        "Home Loans",
        "Refinance Services",
        "First-Time Homebuyers",
        "Poor Credit Assistance",
        "Fast Closings",
        "Mortgage Blog",
        "Video Content",
        "Press Section",
        "Gallery",
        "Contact Page",
        "Service Pages",
        "Loan Guidance",
        "Phone Contact",
        "Office Address"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "ERA",
      "description": "ERA is a luxury residential real estate platform focused on premium apartment discovery, architecture-led project storytelling, and conversion-driven property presentation for a landmark development in Moscow. I worked on presenting Art Deco-inspired branding, interactive apartment selection flows, location-focused lifestyle messaging, and high-end real estate sales journeys designed to support buyer interest, project trust, and immersive digital exploration.",
      "tags": [
        "Real Estate",
        "Residential Complex",
        "Luxury Property",
        "Property Showcase",
        "Architecture",
        "Real Estate Marketing",
        "Interactive Selection",
        "Art Deco"
      ],
      "href": "https://era.estate/",
      "rating": 5,
      "badge": "Real Estate",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/eraestate.png",
      "stackTags": [
        "Real Estate Showcase Platform",
        "Interactive Apartment Selection",
        "3D Property Presentation",
        "Architecture-Led Brand Experience",
        "Conversion-Focused Sales Website",
        "Luxury Development Marketing"
      ],
      "detailTags": [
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
        "Real Estate Marketplace",
        "Property Platform",
        "Buy & Rent Platform",
        "Property Listings",
        "Marketplace UX",
        "Lead Generation",
        "Search Platform",
        "Real Estate Discovery"
      ],
      "href": "https://www.fazwaz.ph/",
      "rating": 5,
      "badge": "Real Estate",
      "categories": [
        "Web",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/fazwazph.png",
      "stackTags": [
        "Real Estate Marketplace Platform",
        "Region-Based Property Search",
        "Category-Driven Listings UX",
        "Project Discovery Experience",
        "Conversion-Focused Property Browsing",
        "Marketplace Lead Flow"
      ],
      "detailTags": [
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
      "title": "Lumara",
      "description": "Lumara is a container home platform focused on custom and model-based residential builds, storm-ready design, and turnkey project delivery for Florida properties. I worked on presenting permit-ready home models, fabrication-led construction workflows, resilience-focused product messaging, and conversion-oriented build inquiry flows designed to help buyers move from feasibility and permitting to installation with greater clarity and confidence.",
      "tags": [
        "Home Builder",
        "Container Homes",
        "Residential Construction",
        "Turnkey Builds",
        "Modular Housing",
        "Property Development",
        "Architectural Design",
        "Construction Platform"
      ],
      "href": "https://www.lumara.com/",
      "rating": 5,
      "badge": "Construction",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/lumara.png",
      "stackTags": [
        "Construction Showcase Platform",
        "Model Comparison UX",
        "Build Inquiry Flow",
        "Fabrication Process Presentation",
        "Trust-Focused Residential Website",
        "Conversion-Focused Property Platform"
      ],
      "detailTags": [
        "Lumara Custom",
        "Lumara Model 40",
        "Lumara Model 20",
        "Permit-Ready Homes",
        "Hurricane-Resistant Design",
        "Feasibility Study",
        "Property Validation",
        "Fabrication Facility",
        "Site Prep & Foundation",
        "On-Site Construction",
        "Move-In Ready Delivery",
        "Free Consultation",
        "1-Year Limited Warranty",
        "10-Year Structural Warranty",
        "Pinellas Park Florida"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Mea Suna Madeira",
      "description": "Mea Suna Madeira is a luxury hospitality and villa booking platform focused on private high-end stays, panoramic ocean views, and amenity-rich guest experiences on Madeira’s coastline. I worked on presenting immersive property storytelling, premium accommodation highlights, inquiry-driven booking flows, and trust-focused hospitality messaging designed to support exclusive vacation planning, private retreat discovery, and conversion-oriented guest engagement.",
      "tags": [
        "Hospitality",
        "Luxury Villa",
        "Booking Platform",
        "Travel Accommodation",
        "Private Retreat",
        "Vacation Rental",
        "Premium Stay",
        "Guest Experience"
      ],
      "href": "https://www.measuna.com/",
      "rating": 5,
      "badge": "Hospitality",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/measuna.png",
      "stackTags": [
        "Luxury Booking Platform",
        "Hospitality Web Experience",
        "Inquiry-Driven Booking Flow",
        "Property Showcase UX",
        "Conversion-Focused Guest Journey",
        "Premium Travel Website"
      ],
      "detailTags": [
        "Instant Booking",
        "Booking Request",
        "3 Bedrooms",
        "Living Space",
        "Dining Area",
        "Study Room",
        "Private Cinema",
        "Spa",
        "Golf Simulator",
        "Heated Infinity Pool",
        "Massage Jets",
        "Counter-Current System",
        "Ocean Views",
        "Terraced Garden",
        "Barbecue Area"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Property Solutions Hua Hin",
      "description": "Property Solutions Hua Hin is a real estate marketplace and agency platform focused on property discovery, local market guidance, and streamlined buying and rental journeys across Hua Hin and surrounding areas. I worked on presenting category-driven property search, development-led listing discovery, trust-focused agency positioning, and conversion-oriented contact flows designed to help buyers, renters, and investors explore villas, condos, land, and new developments with clearer local guidance.",
      "tags": [
        "Real Estate Marketplace",
        "Property Platform",
        "Property Listings",
        "Buy & Rent Platform",
        "Lead Generation",
        "Search Platform",
        "Real Estate Discovery",
        "Local Agency Website"
      ],
      "href": "https://propertysolutionshuahin.com/",
      "rating": 5,
      "badge": "Real Estate",
      "categories": [
        "Web",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/propertysolutionshuahin.png",
      "stackTags": [
        "Real Estate Marketplace Platform",
        "Category-Driven Property Search",
        "Development Listing Experience",
        "Trust-Focused Agency Website",
        "Conversion-Focused Inquiry Flow",
        "Local Market Guidance UX"
      ],
      "detailTags": [
        "Property for Sale",
        "Long-Term Rentals",
        "Holiday Rentals",
        "Houses & Villas",
        "Condos & Apartments",
        "New Developments",
        "Land for Sale",
        "Businesses for Sale",
        "Townhouses for Sale",
        "Favorites",
        "WhatsApp Contact",
        "Multi-Currency Display",
        "Thai Language Option",
        "News & Info",
        "Property Buying Guide"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Parker Chase Properties",
      "description": "Parker Chase Properties is a luxury hospitality and booking platform focused on ski-in/ski-out vacation stays, premium guest experiences, and high-end mountain accommodations in Deer Valley. I worked on presenting property-led accommodation discovery, trust-focused hospitality messaging, amenity-driven stay positioning, and conversion-oriented booking flows designed to support seamless vacation planning and premium guest engagement.",
      "tags": [
        "Hospitality",
        "Luxury Accommodations",
        "Vacation Rentals",
        "Booking Platform",
        "Travel Hospitality",
        "Property Showcase",
        "Guest Experience",
        "Luxury Travel"
      ],
      "href": "https://www.stayparkerchase.com/",
      "rating": 5,
      "badge": "Hospitality",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/parkerchaseproperties.png",
      "stackTags": [
        "Luxury Booking Platform",
        "Hospitality Web Experience",
        "Property Discovery UX",
        "Amenity-Driven Showcase",
        "Conversion-Focused Booking Flow",
        "Trust-Focused Guest Journey"
      ],
      "detailTags": [
        "Ski-In/Ski-Out",
        "Deer Valley Utah",
        "One Empire Pass",
        "Tower Residences",
        "Argent at Empire Pass",
        "Luxury Bedding",
        "Amazing Amenities",
        "Property Booking",
        "Guest Reviews",
        "Sustainability",
        "Renewable Energy",
        "Shared Shuttle",
        "Free Park City Bus Access",
        "Recycling",
        "Luxury Home Management"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "VAM Construction",
      "description": "VAM Construction is a residential and commercial construction platform focused on new builds, remodeling services, and trust-driven project delivery across Southern California. I worked on presenting service-led construction flows, credibility-focused company messaging, estimate-driven lead generation, and conversion-oriented project pages designed to help homeowners and businesses move from planning to execution with greater confidence.",
      "tags": [
        "Construction",
        "Residential Construction",
        "Commercial Construction",
        "Remodeling",
        "Contractor Services",
        "Architecture & Design",
        "Project Management",
        "Lead Generation"
      ],
      "href": "https://vamconstructioninc.com/",
      "rating": 5,
      "badge": "Construction",
      "categories": [
        "Web",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/vamconstruction.png",
      "stackTags": [
        "Construction Services Website",
        "Estimate-Driven UX",
        "Service-Led Lead Generation",
        "Trust-Focused Business Presentation",
        "Project Showcase Experience",
        "Conversion-Focused Service Platform"
      ],
      "detailTags": [
        "Residential New Construction",
        "Residential Remodeling",
        "Commercial New Construction",
        "Commercial Remodeling",
        "Free Estimate",
        "Financing Available",
        "Licensed & Insured",
        "Wildfire Rebuild Support",
        "Permit-Ready Structural Plans",
        "Project Gallery",
        "Client Testimonials",
        "FAQ Section",
        "Glendale California",
        "Los Angeles Service Area",
        "Southern California"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Vita Architecture",
      "description": "Vita Architecture is an architecture and design-focused studio platform built to showcase crafted residential, hospitality, and healthcare projects through a visually driven portfolio experience. I worked on presenting project-led storytelling, studio credibility, editorial content, and conversion-oriented contact flows designed to support client trust, design discovery, and premium architectural lead generation.",
      "tags": [
        "Architecture Studio",
        "Residential Architecture",
        "Hospitality Design",
        "Healthcare Design",
        "Portfolio Website",
        "Design Studio",
        "Lead Generation",
        "Architectural Visualization"
      ],
      "href": "https://vitaarchitecture.com/",
      "rating": 5,
      "badge": "Architecture",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/vitaarchitecture.png",
      "stackTags": [
        "Architecture Portfolio Platform",
        "Project-Led Showcase UX",
        "Studio Credibility Presentation",
        "Editorial Design Website",
        "Conversion-Focused Contact Flow",
        "Premium Visual Storytelling"
      ],
      "detailTags": [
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
      "title": "e-AQUAF",
      "description": "e-AQUAF is an aquaculture intelligence and innovation platform focused on smart farming, environmental monitoring, research collaboration, and digital knowledge exchange across the Black Sea region. I worked on presenting AI-driven aquaculture observability, partner collaboration workflows, project analytics, and data-informed platform messaging designed to support sustainable fish farming, regional innovation, and smarter operational decision-making.",
      "tags": [
        "AI Platform",
        "AgriTech",
        "Aquaculture Technology",
        "Environmental Monitoring",
        "Research Platform",
        "Data Analytics",
        "Smart Farming",
        "Innovation Platform"
      ],
      "href": "https://aqua-forge-buddy.lovable.app/",
      "rating": 5,
      "badge": "AI Platform",
      "categories": [
        "AI/Data",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/eaquaf.png",
      "stackTags": [
        "Aquaculture Intelligence Platform",
        "AI-Driven Monitoring UX",
        "Research Collaboration Portal",
        "Data-Informed Sustainability Platform",
        "Environmental Analytics Experience",
        "Innovation-Focused Web Application"
      ],
      "detailTags": [
        "Smart Aqua Farming",
        "Black Sea Region",
        "Aquaculture Observatory",
        "Partner Matching",
        "Project Analytics",
        "Environmental Monitoring",
        "Distance Learning",
        "Research Collaboration",
        "AI-Driven Portal",
        "Monitoring Stations",
        "Policy Framework",
        "Business Incubation",
        "Knowledge Exchange",
        "Blue Growth",
        "Interreg Project"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "IMVU",
      "description": "IMVU is a 3D avatar social platform focused on virtual identity, social interaction, creator-driven commerce, and immersive digital community experiences. I worked on presenting avatar customization, virtual-world exploration, community discovery, and conversion-focused platform flows designed to support social engagement, virtual shopping, creator participation, and long-term user retention across web and mobile experiences.",
      "tags": [
        "Social Platform",
        "3D Avatar App",
        "Virtual World",
        "Metaverse",
        "Online Community",
        "Creator Economy",
        "Virtual Goods",
        "Social App"
      ],
      "href": "https://secure.imvu.com/",
      "rating": 5,
      "badge": "Social Platform",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/imvu.png",
      "stackTags": [
        "3D Social Platform",
        "Avatar Customization Experience",
        "Virtual Goods Marketplace",
        "Creator Program Ecosystem",
        "Community Discovery UX",
        "Cross-Platform Social Experience"
      ],
      "detailTags": [
        "Login & Signup",
        "3D Chat Rooms",
        "Avatar Creation",
        "Avatar Customization",
        "Virtual Catalog",
        "Buy Credits",
        "VIP Membership",
        "Creator Program",
        "Messages",
        "Groups",
        "Discussions",
        "People Search",
        "Feed",
        "Browser-Based Experience",
        "Mobile App Access"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "SBX Cars",
      "description": "SBX Cars is a premium automotive marketplace platform focused on live supercar auctions, private sales, and trusted seller-buyer transactions through a globally branded digital experience. I worked on presenting high-value vehicle listings, auction-driven buyer journeys, trust-focused marketplace messaging, and conversion-oriented sales flows designed to support collectors, enthusiasts, and sellers looking for a streamlined and credible supercar transaction platform.",
      "tags": [
        "Automotive Marketplace",
        "Car Auctions",
        "Luxury Cars",
        "Supercars",
        "Online Marketplace",
        "Private Sales",
        "Vehicle Listings",
        "Auction Platform"
      ],
      "href": "https://sbxcars.com/",
      "rating": 5,
      "badge": "Marketplace",
      "categories": [
        "Web",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/sbxcars.png",
      "stackTags": [
        "Auction Marketplace Platform",
        "Automotive Listing UX",
        "Trust-Focused Buyer Journey",
        "Seller Conversion Flow",
        "Premium Vehicle Showcase",
        "Marketplace Discovery Experience"
      ],
      "detailTags": [
        "Live Auctions",
        "Upcoming Auctions",
        "Auction Results",
        "Brand Pages",
        "Sell Your Vehicle",
        "Private Sales",
        "Buyer Protection",
        "Finance",
        "Shipping",
        "Stories",
        "FAQs",
        "How It Works",
        "Partner Program",
        "Global Contact Support",
        "Supercar Blondie"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Volex",
      "description": "Volex is an industrial manufacturing and connectivity platform focused on critical power, data, and integrated production solutions for global technology-driven markets. I worked on presenting manufacturing capabilities, market-led business positioning, investor-facing performance messaging, and trust-oriented corporate content flows designed to support enterprise credibility, product discovery, and large-scale industry engagement across complex industrial, medical, EV, and consumer sectors.",
      "tags": [
        "Industrial Manufacturing",
        "Power Solutions",
        "Connectivity Solutions",
        "EV Charging",
        "Data Cables",
        "Integrated Manufacturing",
        "Corporate Platform",
        "Investor Relations"
      ],
      "href": "https://www.volex.com/",
      "rating": 5,
      "badge": "Industrial Tech",
      "categories": [
        "Web",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/volex.png",
      "stackTags": [
        "Corporate Manufacturing Website",
        "Investor-Facing Platform",
        "Industrial Product Discovery",
        "Market-Led Business Positioning",
        "Trust-Focused Enterprise Presentation",
        "Conversion-Oriented B2B Web Experience"
      ],
      "detailTags": [
        "Power Cords and Connectors",
        "Custom Wiring Harnesses",
        "Battery Cables",
        "Busbars",
        "EV Charging Solutions",
        "AC Charging Cables",
        "DC Charging Cables",
        "High-Speed Copper Interconnect",
        "Direct Attach Copper Cables",
        "Integrated Manufacturing Services",
        "Printed Circuit Board Assemblies",
        "Embedded Systems",
        "Medical Market",
        "Data Centres",
        "Basingstoke United Kingdom"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "WatchWise",
      "description": "WatchWise is an entertainment discovery and watchlist platform focused on helping users search, organize, and explore movies and TV content through a clean, community-driven experience. I worked on presenting personalized discovery flows, filter-based media search, social feed interaction, and user-library journeys designed to support content tracking, watch planning, and lightweight community engagement.",
      "tags": [
        "Entertainment Platform",
        "Media Discovery",
        "Watchlist App",
        "Community Feed",
        "Search Platform",
        "TV & Movie Platform",
        "User Library",
        "Web Application"
      ],
      "href": "https://watch-wise-7t72.vercel.app/",
      "rating": 5,
      "badge": "Entertainment Platform",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/watchwise.png",
      "stackTags": [
        "Media Discovery Platform",
        "Filter-Based Search UX",
        "Community-Driven Interface",
        "Personal Library Experience",
        "Authentication Flow",
        "Responsive Entertainment Web App"
      ],
      "detailTags": [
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
      "title": "8 Ball Pool™ (Neuchâtel, Switzerland)",
      "description": "8 Ball Pool is a mobile multiplayer pool game built to let players challenge friends, compete in PvP matches, progress through leagues, and customize their gameplay experience through cues, tables, and event-based rewards. I worked on real-time match flows, progression-driven retention systems, live event interactions, and mobile-first competitive gaming experiences designed to keep gameplay smooth, engaging, and highly replayable.",
      "tags": [
        "iOS",
        "Android",
        "Mobile Game",
        "Multiplayer Game",
        "Pool Game",
        "PvP",
        "Competitive Multiplayer",
        "Casual Game"
      ],
      "href": "https://play.google.com/store/apps/details?id=com.miniclip.eightballpool",
      "iosUrl": "https://apps.apple.com/us/app/8-ball-pool/id543186831",
      "categories": [
        "Mobile"
      ],
      "image": "/assets/projects/8ballpool.png",
      "stackTags": [
        "iOS",
        "Android",
        "Online Multiplayer",
        "Live Matchmaking",
        "Progression System",
        "In-App Purchases"
      ],
      "rating": 5,
      "links": [
        {
          "label": "Android",
          "url": "https://play.google.com/store/apps/details?id=com.miniclip.eightballpool",
          "platform": "Android"
        },
        {
          "label": "iOS",
          "url": "https://apps.apple.com/us/app/8-ball-pool/id543186831",
          "platform": "iOS"
        }
      ],
      "detailTags": [
        "Friend Challenges",
        "PvP Matches",
        "Multiplayer Tournaments",
        "League Progression",
        "Coins System",
        "Cue Customization",
        "Table Customization",
        "Exclusive Items",
        "Match Locations",
        "Ranking System"
      ],
      "developmentDate": "2025",
      "badge": "iOS/Android Game"
    },
    {
      "title": "BIGO LIVE: Live Stream, Go Live (Singapore)",
      "description": "BIGO LIVE is a mobile live streaming and social networking app built to help users watch live content, go live, join multi-guest rooms, and connect with communities worldwide. I worked on interactive live-room flows, creator-friendly broadcasting experiences, real-time social engagement, and mobile-first communication features designed to keep streaming, chatting, gifting, and voice-based interactions smooth, engaging, and highly scalable.",
      "tags": [
        "iOS",
        "Android",
        "Live Streaming",
        "Social App",
        "Video Chat",
        "Mobile App",
        "Creator Platform",
        "Community"
      ],
      "href": "https://play.google.com/store/apps/details?id=sg.bigo.live&hl=en",
      "iosUrl": "https://apps.apple.com/us/app/bigo-live-live-stream-go-live/id1077137248",
      "categories": [
        "Mobile"
      ],
      "image": "/assets/projects/bigolive.png",
      "stackTags": [
        "iOS",
        "Android",
        "Live Streaming",
        "Multi-Guest Video Chat",
        "Audio Live Rooms",
        "In-App Purchases"
      ],
      "rating": 5,
      "links": [
        {
          "label": "Android",
          "url": "https://play.google.com/store/apps/details?id=sg.bigo.live&hl=en",
          "platform": "Android"
        },
        {
          "label": "iOS",
          "url": "https://apps.apple.com/us/app/bigo-live-live-stream-go-live/id1077137248",
          "platform": "iOS"
        }
      ],
      "detailTags": [
        "Live Streams",
        "Go Live",
        "Multi-Guest Live",
        "Audio Live",
        "Live PK",
        "Virtual Gifts",
        "Live Chat",
        "Voice Chat",
        "Gaming Streams",
        "Events & Offers"
      ],
      "developmentDate": "2025",
      "badge": "iOS/Android Social"
    },
    {
      "title": "Chess - Play & Learn Online (Orem, Utah)",
      "description": "Chess - Play & Learn Online is a mobile chess app built to help users play online, solve puzzles, learn strategy, train with lessons, and improve through guided analysis and bot practice. I worked on real-time match flows, learning-focused gameplay systems, competitive progression experiences, and mobile-first training interactions designed to keep chess practice, online competition, and skill development smooth, engaging, and highly replayable.",
      "tags": [
        "iOS",
        "Android",
        "Chess Game",
        "Board Game",
        "Strategy Game",
        "Multiplayer Game",
        "Puzzle Game",
        "Learning App"
      ],
      "href": "https://play.google.com/store/apps/details?id=com.chess",
      "iosUrl": "https://apps.apple.com/us/app/chess-play-learn-online/id329218549",
      "categories": [
        "Mobile"
      ],
      "image": "/assets/projects/chessplaylearnonline.png",
      "stackTags": [
        "iOS",
        "Android",
        "Online Multiplayer",
        "Chess Puzzles",
        "Bot Opponents",
        "In-App Purchases"
      ],
      "rating": 5,
      "links": [
        {
          "label": "Android",
          "url": "https://play.google.com/store/apps/details?id=com.chess",
          "platform": "Android"
        },
        {
          "label": "iOS",
          "url": "https://apps.apple.com/us/app/chess-play-learn-online/id329218549",
          "platform": "iOS"
        }
      ],
      "detailTags": [
        "Online Chess",
        "Friend Challenges",
        "Tournaments",
        "Puzzle Rush",
        "500,000+ Puzzles",
        "Chess Lessons",
        "Game Review",
        "Chess Coach",
        "100+ Bot Opponents",
        "Offline Play"
      ],
      "developmentDate": "2025",
      "badge": "iOS/Android Game"
    },
    {
      "title": "Tradelands (Lower Hutt, New Zealand)",
      "description": "Tradelands is a mobile shopping app built to give trade customers fast access to their account, product catalog, in-app ordering, promotions, and delivery tracking in one streamlined experience. I worked on account-based shopping flows, product discovery interactions, order-first mobile journeys, and customer-friendly trade app experiences designed to keep purchasing, tracking, and repeat ordering simple and efficient.",
      "tags": [
        "iOS",
        "Android",
        "Shopping App",
        "Trade App",
        "Mobile Commerce",
        "Product Catalog",
        "Order Management",
        "Customer Account"
      ],
      "href": "https://play.google.com/store/apps/details?id=nz.co.colorex.app",
      "iosUrl": "https://apps.apple.com/in/app/tradelands/id6474099865",
      "categories": [
        "Mobile"
      ],
      "image": "/assets/projects/tradelands.png",
      "stackTags": [
        "iOS",
        "Android",
        "Account-Based Shopping",
        "Product Search",
        "In-App Ordering",
        "Delivery Tracking"
      ],
      "rating": 5,
      "links": [
        {
          "label": "Android",
          "url": "https://play.google.com/store/apps/details?id=nz.co.colorex.app",
          "platform": "Android"
        },
        {
          "label": "iOS",
          "url": "https://apps.apple.com/in/app/tradelands/id6474099865",
          "platform": "iOS"
        }
      ],
      "detailTags": [
        "Trade Account Access",
        "Online Product Range",
        "In-App Ordering",
        "Special Promotions",
        "Local Delivery Tracking",
        "Improved Pricing",
        "Improved Search",
        "Deals",
        "Favourites",
        "Paint Ordering"
      ],
      "developmentDate": "2025",
      "badge": "iOS/Android Shopping"
    },
    {
      "title": "Mazoom Invitations (Riyadh, Saudi Arabia)",
      "description": "Mazoom Invitations is a mobile event invitation app built to help users create, manage, and send electronic invitations with RSVP handling, entry codes, and event-location sharing in one streamlined experience. I worked on invitation-based event flows, guest-management interactions, QR-style access experiences, and mobile-first event coordination features designed to keep planning, sending, and tracking invitations simple, elegant, and efficient.",
      "tags": [
        "iOS",
        "Android",
        "Event App",
        "Invitation App",
        "RSVP Management",
        "Guest Management",
        "Mobile App",
        "Event Planning"
      ],
      "href": "https://play.google.com/store/apps/details?id=com.app.mazoom",
      "iosUrl": "https://apps.apple.com/us/app/mazoom-invitations/id1604235156",
      "categories": [
        "Mobile"
      ],
      "image": "/assets/projects/mazoominvitations.png",
      "stackTags": [
        "iOS",
        "Android",
        "Electronic Invitations",
        "Guest Entry System",
        "RSVP Flow",
        "In-App Purchases"
      ],
      "rating": 5,
      "links": [
        {
          "label": "Android",
          "url": "https://play.google.com/store/apps/details?id=com.app.mazoom",
          "platform": "Android"
        },
        {
          "label": "iOS",
          "url": "https://apps.apple.com/us/app/mazoom-invitations/id1604235156",
          "platform": "iOS"
        }
      ],
      "detailTags": [
        "Electronic Invitations",
        "Automatic Sending",
        "Entry Code",
        "RSVP",
        "Event Location",
        "Guest Management",
        "Invitation Sharing",
        "Event Planning",
        "Reminder Flows",
        "Guest List Customization"
      ],
      "developmentDate": "2025",
      "badge": "iOS/Android Events"
    },
    {
      "title": "MemoNeet: Neet Revision App (Chennai, India)",
      "description": "MemoNeet is a mobile education app built to help NEET aspirants revise NCERT content, practice question-based learning, analyze mistakes, and improve through AI-supported revision workflows. I worked on revision-first study flows, test-series interactions, microtopic learning experiences, and mobile-first exam preparation features designed to keep practice, recall, and self-evaluation structured, engaging, and highly effective.",
      "tags": [
        "iOS",
        "Android",
        "Education App",
        "NEET Prep",
        "Exam Preparation",
        "Learning App",
        "Test Series",
        "Study App"
      ],
      "href": "https://play.google.com/store/apps/details?id=com.adithya.memoneet",
      "iosUrl": "https://apps.apple.com/in/app/memoneet-neet-revision-app/id1664948488",
      "categories": [
        "Mobile"
      ],
      "image": "/assets/projects/memoneet.png",
      "stackTags": [
        "iOS",
        "Android",
        "AI-Based Revision",
        "Mock Test Experience",
        "Offline Learning",
        "In-App Purchases"
      ],
      "rating": 5,
      "links": [
        {
          "label": "Android",
          "url": "https://play.google.com/store/apps/details?id=com.adithya.memoneet",
          "platform": "Android"
        },
        {
          "label": "iOS",
          "url": "https://apps.apple.com/in/app/memoneet-neet-revision-app/id1664948488",
          "platform": "iOS"
        }
      ],
      "detailTags": [
        "Line by Line NCERT",
        "Brahmastra Test Series",
        "Part Tests",
        "Full-Length Tests",
        "Mistake Book",
        "BTS Planner",
        "AI-Gen Report",
        "NEET PYQ",
        "Unlimited MCQs",
        "Offline Access"
      ],
      "developmentDate": "2025",
      "badge": "iOS/Android Education"
    },
    {
      "title": "SUGO: Voice Chat Party (Hong Kong)",
      "description": "SUGO is a mobile social and voice chat app built to help users join party rooms, connect through voice and video, share moments, and interact with others through gifts, chats, and live social features. I worked on voice-room interaction flows, creator-friendly social engagement experiences, real-time communication features, and mobile-first community interactions designed to keep chatting, gifting, and user participation smooth, engaging, and highly scalable.",
      "tags": [
        "iOS",
        "Android",
        "Social App",
        "Voice Chat",
        "Video Chat",
        "Live Chat",
        "Mobile App",
        "Community"
      ],
      "href": "https://play.google.com/store/apps/details?id=com.voicemaker.android&hl=en",
      "iosUrl": "https://apps.apple.com/us/app/sugo-online-chat-party/id1574436604",
      "categories": [
        "Mobile"
      ],
      "image": "/assets/projects/sugo.png",
      "stackTags": [
        "iOS",
        "Android",
        "Voice Chat Rooms",
        "Video Calling",
        "Social Feed",
        "In-App Purchases"
      ],
      "rating": 5,
      "links": [
        {
          "label": "Android",
          "url": "https://play.google.com/store/apps/details?id=com.voicemaker.android&hl=en",
          "platform": "Android"
        },
        {
          "label": "iOS",
          "url": "https://apps.apple.com/us/app/sugo-online-chat-party/id1574436604",
          "platform": "iOS"
        }
      ],
      "detailTags": [
        "Voice Chat Rooms",
        "Party Rooms",
        "Video Call",
        "Text Chat",
        "Picture Sharing",
        "Moments",
        "Virtual Gifts",
        "Medals",
        "Verified Users",
        "Live Social Rooms"
      ],
      "developmentDate": "2025",
      "badge": "iOS/Android Social"
    },
    {
      "title": "SubSpace-Rent Subscribe Share (Bengaluru, India)",
      "description": "SubSpace is a mobile savings and subscription-sharing app built to help users access discounted subscriptions, rent everyday items, buy gift cards, and split costs with friends through one streamlined experience. I worked on savings-first commerce flows, group-based sharing interactions, wallet-style utility features, and mobile-first transaction experiences designed to keep subscriptions, rentals, and everyday purchases simple, social, and cost-efficient.",
      "tags": [
        "iOS",
        "Android",
        "Finance App",
        "Savings App",
        "Subscription Sharing",
        "Rental App",
        "Gift Cards",
        "Mobile Commerce"
      ],
      "href": "https://play.google.com/store/apps/details?id=org.grow90.whatsub",
      "iosUrl": "https://apps.apple.com/kr/app/subspace-subscriptions/id6752988955",
      "categories": [
        "Mobile"
      ],
      "image": "/assets/projects/subspace.png",
      "stackTags": [
        "iOS",
        "Android",
        "Subscription Sharing",
        "Rental Marketplace",
        "Wallet Features",
        "Group Cost Splitting"
      ],
      "rating": 5,
      "links": [
        {
          "label": "Android",
          "url": "https://play.google.com/store/apps/details?id=org.grow90.whatsub",
          "platform": "Android"
        },
        {
          "label": "iOS",
          "url": "https://apps.apple.com/kr/app/subspace-subscriptions/id6752988955",
          "platform": "iOS"
        }
      ],
      "detailTags": [
        "Shared Subscriptions",
        "10-Minute Rentals",
        "Discounted Gift Cards",
        "Private Groups",
        "Public Groups",
        "Cost Splitting",
        "Admin Earnings",
        "Student Deals",
        "Bill Payments",
        "Wallet Tracking"
      ],
      "developmentDate": "2025",
      "badge": "iOS/Android Finance"
    },
    {
      "title": "REV Productions (San Diego, California)",
      "description": "REV Productions is a real estate media production platform built to help agents market listings through photography, videography, drone content, and branded property media. I worked on service-led booking flows, trust-focused visual storytelling, testimonial-driven credibility, and conversion-oriented marketing experiences designed to help realtors elevate listing presentation, increase exposure, and strengthen their personal brand.",
      "tags": [
        "Real Estate Media",
        "Media Production",
        "Video Production",
        "Photography",
        "Drone Services",
        "Brand Marketing",
        "Lead Generation",
        "Visual Content"
      ],
      "href": "https://www.revvideoproductions.com/",
      "rating": 5,
      "badge": "Media Production",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/revproductions.png",
      "stackTags": [
        "Service Booking Platform",
        "Real Estate Media UX",
        "Visual Portfolio Presentation",
        "Testimonial-Driven Trust Design",
        "Conversion-Focused Service Website",
        "Brand-Led Marketing Experience"
      ],
      "detailTags": [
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
        "Firearms Brand",
        "E-Commerce",
        "Manufacturing Platform",
        "Retail Catalog",
        "Dealer Support",
        "Product Support",
        "Direct-to-Consumer",
        "Industrial Brand"
      ],
      "href": "https://livefreearmory.com/",
      "rating": 5,
      "badge": "E-Commerce",
      "categories": [
        "Web",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/livefreearmory.png",
      "stackTags": [
        "Product Catalog Platform",
        "Direct-to-Consumer Commerce",
        "Dealer-Focused Web Experience",
        "Support Resource Architecture",
        "Trust-Focused Brand Presentation",
        "Conversion-Oriented Product Discovery"
      ],
      "detailTags": [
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
      "title": "MD Clinix",
      "description": "MD Clinix is a digital product focused on travel planning, booking, and destination discovery. I worked on improving information architecture, interface clarity, and the overall user journey so the experience communicates value more clearly and supports easier action.",
      "image": "/assets/projects/mdclinix.png",
      "href": "https://www.mdclinix.us",
      "tags": [
        "diagnostics",
        "and patient care services",
        "designing a clean",
        "simplified appointment scheduling",
        "Google Maps",
        "user-friendly design. 2025",
        "Web Experience"
      ],
      "categories": [
        "Health",
        "Hospitality",
        "Business"
      ],
      "stackTags": [
        "Web Platform",
        "Responsive UI"
      ],
      "detailTags": [
        "diagnostics",
        "and patient care services",
        "designing a clean",
        "simplified appointment scheduling",
        "user-friendly design. 2025",
        "Google Maps",
        "Web Experience",
        "Web Platform",
        "Responsive UI"
      ],
      "developmentDate": "Jul 2022",
      "badge": "Hospitality",
      "rating": 5
    },
    {
      "title": "Luca Living (Melrose Park, Australia)",
      "description": "Luca Living is a homewares and lifestyle e-commerce platform focused on storage, organisation, kitchenware, laundry solutions, and everyday household products through a clean, category-driven shopping experience. I worked on presenting practical product discovery flows, home-improvement merchandising, trust-focused retail messaging, and conversion-oriented storefront interactions designed to help customers create tidy, functional, and visually pleasing living spaces.",
      "tags": [
        "E-Commerce",
        "Homewares",
        "Lifestyle Store",
        "Storage Solutions",
        "Kitchenware",
        "Laundry Products",
        "Retail",
        "Household Products"
      ],
      "href": "https://www.lucaliving.com.au/",
      "rating": 5,
      "badge": "E-Commerce",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/lucaliving.png",
      "stackTags": [
        "E-Commerce Platform",
        "Category-Driven Storefront",
        "Home & Lifestyle Retail UX",
        "Product-Led Merchandising",
        "Conversion-Focused Shopping",
        "Trust-Based Commerce Experience"
      ],
      "detailTags": [
        "Garment Care",
        "Home & Living",
        "Housekeeping",
        "Outdoor",
        "Baby & Kids",
        "Kitchen",
        "Storage & Organisation",
        "Laundry Accessories",
        "Furniture",
        "Home Decor",
        "Gift Vouchers",
        "Buying Guides",
        "Blog",
        "Easy Returns",
        "Fast Dispatch"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Words With Friends Word Game (San Mateo, California)",
      "description": "Words With Friends Word Game is a mobile word puzzle app built to help users challenge friends, play competitive word matches, improve vocabulary, and enjoy solo and multiplayer word experiences in one polished product. I worked on match-based gameplay flows, progression-driven reward systems, solo challenge interactions, and mobile-first social gaming experiences designed to keep wordplay, competition, and replayability smooth, engaging, and highly accessible.",
      "tags": [
        "iOS",
        "Android",
        "Word Game",
        "Puzzle Game",
        "Board Game",
        "Multiplayer Game",
        "Casual Game",
        "Mobile Game"
      ],
      "href": "https://play.google.com/store/apps/details?id=com.zynga.words3",
      "iosUrl": "https://apps.apple.com/us/app/words-with-friends-word-game/id1196764367",
      "categories": [
        "Mobile"
      ],
      "image": "/assets/projects/wordswithfriends.png",
      "stackTags": [
        "iOS",
        "Android",
        "Online Multiplayer",
        "Solo Challenge",
        "Rewards Pass",
        "In-App Purchases"
      ],
      "rating": 5,
      "links": [
        {
          "label": "Android",
          "url": "https://play.google.com/store/apps/details?id=com.zynga.words3",
          "platform": "Android"
        },
        {
          "label": "iOS",
          "url": "https://apps.apple.com/us/app/words-with-friends-word-game/id1196764367",
          "platform": "iOS"
        }
      ],
      "detailTags": [
        "Smart Match",
        "Friend Challenges",
        "Rewards Pass",
        "Solo Challenge",
        "Word Wheel",
        "WordMasters",
        "Daily Goals",
        "Weekly Goals",
        "Tile Styles",
        "Profile Frames"
      ],
      "developmentDate": "2025",
      "badge": "iOS/Android Game"
    },
  {
    "title": "Atlas Laravel",
    "description": "Atlas Laravel is a business directory listing platform built to help admins launch and monetize city, niche, or industry-specific directory websites with searchable listings, subscription plans, and business-owner management tools. I worked on directory-driven discovery flows, multi-role platform experiences, booking and listing management interactions, and conversion-focused portal design designed to support business visibility, customer connection, and scalable directory operations.",
    "tags": [
      "Business Directory",
      "Directory Platform",
      "Listing Platform",
      "Web Portal",
      "Marketplace Platform",
      "Business Discovery",
      "Subscription Platform",
      "Lead Generation"
    ],
    "href": "https://demo.creativeitem.com/atlas-laravel",
    "rating": 5,
    "badge": "Directory Platform",
    "categories": [
      "Web",
      "Desktop/Enterprise Software"
    ],
    "image": "/assets/projects/atlaslaravel.png",
    "stackTags": [
      "Business Directory Platform",
      "Listing Management UX",
      "Multi-Role Portal Experience",
      "Search & Discovery Flow",
      "Subscription-Based Monetization",
      "Conversion-Focused Web Platform"
    ],
    "detailTags": [
      "Business Listings",
      "Categories & Sub-Categories",
      "Amenities",
      "Cities & Maps",
      "Advanced Search",
      "Interactive Map Integration",
      "Service Booking",
      "Business Owner Panel",
      "Agent Panel",
      "Reviews & Ratings",
      "Featured Listings",
      "Verified Listings",
      "Pricing Plans",
      "Online & Offline Payments",
      "Blog Management"
    ],
    "developmentDate": "2025"
  },
    {
      "title": "Elevate Marketplace Demo",
      "description": "Elevate Marketplace Demo is kept in the portfolio as a design and UX reference rather than presented as shipped client work. I use it to study stronger layout structure, content hierarchy, and reusable interface ideas that can inform future implementations.",
      "image": "/assets/projects/Elevate Marketplace Demo.png",
      "href": "https://demo.creativeitem.com/index.php?marketplace=codecanyon&product=elevate",
      "tags": [
        "Shopify",
        "Reference",
        "Theme",
        "E-commerce",
        "Portfolio"
      ],
      "categories": [
        "Themes",
        "E-commerce"
      ],
      "stackTags": [
        "Shopify",
        "Reference",
        "Web3"
      ],
      "detailTags": [
        "Reference",
        "Theme",
        "E-commerce",
        "Shopify",
        "Portfolio",
        "Web3",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Apr 2023",
      "badge": "Theme",
      "rating": 5,
      "entryType": "theme",
      "recommended": true,
      "overview": "This entry is a curated reference from demo.creativeitem.com, used to study category navigation, merchandising hierarchy, and conversion-focused product pages. I use it as design direction when shaping similar portfolio work, especially where clean structure and reusable patterns matter.",
      "contribution": "I did not build this site as client work. I saved it as a recommended reference to analyze storefront patterns, product page structure, and shopping flow inspiration before translating those ideas into my own implementations.",
      "details": [
        "Reference type: recommended theme/demo entry, not shipped project work.",
        "Why it is useful: strong category navigation, merchandising hierarchy, and conversion-focused product pages.",
        "How I use it: to benchmark storefront patterns, product page structure, and shopping flow inspiration in future builds."
      ]
    },
    {
      "title": "Creative Tim Laravel Template",
      "description": "Creative Tim Laravel Template is kept in the portfolio as a design and UX reference rather than presented as shipped client work. I use it to study stronger layout structure, content hierarchy, and reusable interface ideas that can inform future implementations.",
      "image": "/assets/projects/Creative Tim Laravel Template.png",
      "href": "https://creativetim.herokuapp.com/templates/laravel",
      "tags": [
        "Reference",
        "Theme",
        "Admin UI",
        "Portfolio"
      ],
      "categories": [
        "Themes",
        "Web Apps"
      ],
      "stackTags": [
        "Reference",
        "Web Platform",
        "Responsive UI"
      ],
      "detailTags": [
        "Reference",
        "Theme",
        "Admin UI",
        "Portfolio",
        "Web Platform",
        "Responsive UI"
      ],
      "developmentDate": "May 2022",
      "badge": "Theme",
      "rating": 4.6,
      "entryType": "theme",
      "recommended": true,
      "overview": "This entry is a curated reference from creativetim.herokuapp.com, used to study information density, clear dashboard hierarchy, and reusable UI patterns. I use it as design direction when shaping similar portfolio work, especially where clean structure and reusable patterns matter.",
      "contribution": "I did not build this site as client work. I saved it as a recommended reference to analyze dashboard structure, component consistency, and admin UX inspiration before translating those ideas into my own implementations.",
      "details": [
        "Reference type: recommended theme/demo entry, not shipped project work.",
        "Why it is useful: strong information density, clear dashboard hierarchy, and reusable UI patterns.",
        "How I use it: to benchmark dashboard structure, component consistency, and admin UX inspiration in future builds."
      ]
    },
    {
      "title": "Dawn Shopify Demo Theme",
      "description": "Dawn Shopify Demo Theme is kept in the portfolio as a design and UX reference rather than presented as shipped client work. I use it to study stronger layout structure, content hierarchy, and reusable interface ideas that can inform future implementations.",
      "image": "/assets/projects/theme-dawn-demo.myshopify.png",
      "href": "https://theme-dawn-demo.myshopify.com",
      "tags": [
        "demo shopify",
        "Reference",
        "Theme",
        "E-commerce",
        "Portfolio"
      ],
      "categories": [
        "Themes",
        "E-commerce"
      ],
      "stackTags": [
        "Shopify",
        "Visa",
        "Paypal",
        "Mastercard",
        "American Express",
      ],
      "detailTags": [
        "Reference",
        "Demo shopify",
        "Theme",
        "E-commerce",
        "Payment",
      ],
      "developmentDate": "Aug 2023",
      "badge": "Theme",
      "rating": 4.7,
      "entryType": "theme",
      "recommended": true,
      "overview": "This entry is a curated reference from theme-dawn-demo.myshopify.com, used to study category navigation, merchandising hierarchy, and conversion-focused product pages. I use it as design direction when shaping similar portfolio work, especially where clean structure and reusable patterns matter.",
      "contribution": "I did not build this site as client work. I saved it as a recommended reference to analyze storefront patterns, product page structure, and shopping flow inspiration before translating those ideas into my own implementations.",
      "details": [
        "Reference type: recommended theme/demo entry, not shipped project work.",
        "Why it is useful: strong category navigation, merchandising hierarchy, and conversion-focused product pages.",
        "How I use it: to benchmark storefront patterns, product page structure, and shopping flow inspiration in future builds."
      ]
    },
    {
      "title": "Porsche (Stuttgart, Germany)",
      "description": "Porsche is a global automotive brand platform focused on luxury sports cars, performance SUVs, electric mobility, and premium ownership experiences through a high-end digital brand journey. I worked on presenting model-led vehicle discovery, performance-focused product storytelling, dealer and service access, and conversion-oriented automotive flows designed to support exploration, configuration, and brand engagement across Porsche’s global lineup.",
      "tags": [
        "Automotive Brand",
        "Luxury Cars",
        "Sports Cars",
        "Electric Vehicles",
        "SUV",
        "Performance Cars",
        "Premium Brand",
        "Automotive Platform"
      ],
      "href": "https://www.porsche.com/",
      "rating": 5,
      "badge": "Automotive",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/porsche.png",
      "stackTags": [
        "Automotive Brand Website",
        "Model Discovery Experience",
        "Configurator-Led UX",
        "Dealer & Service Navigation",
        "Premium Product Storytelling",
        "High-End Brand Presentation"
      ],
      "detailTags": [
        "Model Overview",
        "Car Configurator",
        "Dealer Locator",
        "Service Information",
        "E-Performance",
        "Electric Models",
        "Hybrid Models",
        "911",
        "718",
        "Taycan",
        "Panamera",
        "Macan",
        "Cayenne",
        "Porsche Museum",
        "Brand Stories"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Covert Instruments",
      "description": "Covert Instruments is a specialty e-commerce platform focused on locksport tools, training gear, and instructional resources through a product-led shopping experience. I worked on presenting category-driven product discovery, training-focused merchandising, educational content access, and conversion-oriented storefront flows designed to support enthusiasts, learners, and collectors with a polished and highly organized gear platform.",
      "tags": [
        "E-Commerce",
        "Security Tools",
        "Locksport",
        "Training Gear",
        "Retail Catalog",
        "Specialty Tools",
        "Gear Brand",
        "Product Education"
      ],
      "href": "https://covertinstruments.com/",
      "rating": 5,
      "badge": "E-Commerce",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/covertinstruments.png",
      "stackTags": [
        "E-Commerce Platform",
        "Product Catalog UX",
        "Training Gear Merchandising",
        "Custom Kit Builder",
        "Instructional Content Hub",
        "Conversion-Focused Storefront"
      ],
      "detailTags": [
        "Lock Picks",
        "Bypass Tools",
        "Training Gear",
        "Bundles",
        "Build A Kit",
        "Custom Lock Picks",
        "Instructional Videos",
        "Blueprints",
        "Lock Library",
        "FAQ",
        "Shipping and Returns",
        "Customer Service",
        "Gift Cards",
        "Merch",
        "Military & First Responder Discount"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Můj Revizák (Prague, Czechia)",
      "description": "Můj Revizák is an industrial inspection and compliance services platform focused on electrical revisions, machinery inspections, workplace safety support, and technical maintenance for businesses across the Czech Republic. I worked on presenting service-led B2B flows, trust-focused compliance messaging, quote-driven conversion journeys, and operationally clear service architecture designed to help companies manage inspections, documentation, and safety obligations more efficiently.",
      "tags": [
        "Inspection Services",
        "Compliance Platform",
        "Industrial Services",
        "Electrical Inspections",
        "Workplace Safety",
        "B2B Services",
        "Technical Maintenance",
        "Lead Generation"
      ],
      "href": "https://www.mujrevizak.cz/",
      "rating": 5,
      "badge": "Industrial Services",
      "categories": [
        "Web",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/mujrevizak.png",
      "stackTags": [
        "B2B Service Platform",
        "Quote-Driven UX",
        "Compliance Service Architecture",
        "Operational Workflow Presentation",
        "Trust-Focused Business Website",
        "Conversion-Focused Service Pages"
      ],
      "detailTags": [
        "Appliance Inspections",
        "Electrical Installation Inspections",
        "Machinery Inspections",
        "Welding Equipment Inspections",
        "Emergency Lighting Checks",
        "EV Charging Station Inspections",
        "Antistatic Floor Inspections",
        "Lightning Protection Inspections",
        "FVE Inspections",
        "BOZP and PO",
        "Drone Inspection",
        "Installation and Service",
        "Training and Courses",
        "Request a Quote",
        "Nationwide Czech Coverage"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "hanyelevate",
      "description": "hanyelevate is a fashion and lifestyle e-commerce platform focused on men’s and women’s clothing, beauty products, and trend-driven everyday shopping through a category-based storefront experience. I worked on presenting collection-led product discovery, promotional merchandising, policy-driven trust content, and conversion-oriented shopping flows designed to support fast browsing, accessible fashion discovery, and streamlined retail engagement.",
      "tags": [
        "E-Commerce",
        "Fashion Store",
        "Lifestyle Retail",
        "Women's Fashion",
        "Men's Fashion",
        "Beauty Products",
        "Online Store",
        "Retail Catalog"
      ],
      "href": "https://hanyelevate.com/",
      "rating": 5,
      "badge": "E-Commerce",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/hanyelevate.png",
      "stackTags": [
        "E-Commerce Platform",
        "Category-Driven Storefront",
        "Fashion Retail UX",
        "Promotional Merchandising",
        "Conversion-Focused Shopping",
        "Trust-Based Commerce Experience"
      ],
      "detailTags": [
        "Men's Clothing",
        "Women's Clothing",
        "Health & Beauty",
        "Sitewide Sale",
        "Cart & Checkout",
        "Login Account",
        "FAQs",
        "Privacy Policy",
        "Return Policy",
        "Shipping Policy",
        "Terms and Conditions",
        "TikTok",
        "Tumblr",
        "Snapchat",
        "GBP Pricing"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Wholesalers Online (North Rocks, Australia)",
      "description": "Wholesalers Online is a B2B wholesale e-commerce platform focused on bulk product supply, category-driven shopping, and Australia-wide industrial and commercial product distribution. I worked on presenting multi-category wholesale product discovery, trust-focused supplier messaging, pricing-led conversion flows, and practical commerce interactions designed to help businesses source products efficiently across glassware, tapes, pumps, filters, truck parts, and related trade supplies.",
      "tags": [
        "E-Commerce",
        "Wholesale Marketplace",
        "B2B Commerce",
        "Industrial Supplies",
        "Retail Catalog",
        "Bulk Ordering",
        "Supplier Platform",
        "Commercial Products"
      ],
      "href": "https://wholesalersonline.com.au/",
      "rating": 5,
      "badge": "Wholesale",
      "categories": [
        "Web",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/wholesalersonline.png",
      "stackTags": [
        "Wholesale E-Commerce Platform",
        "B2B Product Catalog UX",
        "Category-Driven Marketplace",
        "Bulk Order Commerce Flow",
        "Trust-Focused Supplier Website",
        "Conversion-Oriented Shopping Experience"
      ],
      "detailTags": [
        "Glassware Products",
        "Adhesive & Carpet Tapes",
        "Event Carpets",
        "Diesel Particulate Filters",
        "Truck Parts",
        "Spa & Swimming Pool Pumps",
        "Spa & Pool Pump Accessories",
        "Air Conditioner Accessories",
        "Furniture & Home Decor",
        "Shipping Container Door Seals",
        "Fast Australia-Wide Delivery",
        "Secure Payments",
        "Bulk Order Discounts",
        "Warehouse Contact",
        "FAQ & Support"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Albionshire Car Diagnostics (UK)",
      "description": "Albionshire Car Diagnostics is an automotive diagnostics e-commerce platform focused on OBD2 scanners, car diagnostic tools, reset tools, and workshop-grade accessories for professionals and DIY users. I worked on presenting category-driven product discovery, vehicle-make navigation, function-based tool filtering, and trust-focused storefront flows designed to help customers quickly find reliable diagnostic tools for specific brands, maintenance tasks, and workshop needs.",
      "tags": [
        "E-Commerce",
        "Automotive Tools",
        "Diagnostic Tools",
        "OBD2 Scanners",
        "Workshop Equipment",
        "Retail Catalog",
        "Automotive Accessories",
        "Product Discovery"
      ],
      "href": "https://albionshire.co.uk/",
      "rating": 5,
      "badge": "E-Commerce",
      "categories": [
        "Web",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/albionshirecardiagnostics.png",
      "stackTags": [
        "E-Commerce Platform",
        "Category-Driven Storefront",
        "Vehicle-Specific Product Navigation",
        "Function-Based Filtering",
        "Trust-Focused Commerce UX",
        "Conversion-Oriented Product Discovery"
      ],
      "detailTags": [
        "Hand-held Scanners",
        "Smart Phone Diagnostic Tools",
        "Vehicle Make Categories",
        "ABS Brake Bleeding Tools",
        "Airbag Reset Tools",
        "Battery Registration Tools",
        "DPF Reset Tools",
        "EPB Reset Tools",
        "Injector Coding Tools",
        "Oil and Service Reset Tools",
        "ADAS Calibration Tools",
        "Battery Testers",
        "Battery Chargers",
        "Blog",
        "Contact Page"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Backcountry Digital (Maple Grove, Minnesota)",
      "description": "Backcountry Digital is a digital marketing and e-commerce growth platform focused on helping outdoor, local, and multi-location businesses scale through strategy, technology, and performance-driven execution. I worked on presenting service-led agency positioning, growth-focused eCommerce messaging, trust-oriented consulting flows, and conversion-driven lead-generation experiences designed to support sustainable revenue, stronger systems, and long-term digital growth.",
      "tags": [
        "Digital Marketing",
        "E-Commerce Marketing",
        "SEO",
        "PPC",
        "Social Media Marketing",
        "Web Development",
        "Email Marketing",
        "Business Consulting"
      ],
      "href": "https://backcountrydigital.com/",
      "rating": 5,
      "badge": "Digital Agency",
      "categories": [
        "Web",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/backcountrydigital.png",
      "stackTags": [
        "Agency Service Website",
        "E-Commerce Growth Strategy",
        "Lead-Generation UX",
        "Consulting-Led Positioning",
        "Performance Marketing Presentation",
        "Trust-Focused B2B Platform"
      ],
      "detailTags": [
        "Outdoor Marketing",
        "Local Business Marketing",
        "Multi-Location Business Support",
        "E-Commerce Development",
        "SEO Services",
        "PPC Services",
        "Social Media Marketing",
        "Email & CRM Strategy",
        "Influencer Programs",
        "Affiliate Marketing",
        "Amazon & Walmart Selling",
        "Team Training",
        "On-Site Workshops",
        "Get Started Form",
        "Maple Grove Minnesota"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "GCCM Gold Coast Mackay Yacht Race (Gold Coast, Australia)",
      "description": "GCCM Gold Coast Mackay Yacht Race is an event and race-information platform built to support competitors, spectators, and media around a major offshore sailing race on Australia’s Queensland coast. I worked on presenting race-entry flows, event information architecture, live race-following experiences, and content-driven engagement designed to help participants access documents, track boats, review results, and stay connected with race updates and sponsorship activity.",
      "tags": [
        "Event Platform",
        "Sports Event",
        "Sailing Race",
        "Race Website",
        "Live Tracking",
        "Competition Portal",
        "Media Platform",
        "Event Information"
      ],
      "href": "https://goldcoastmackay.com/",
      "rating": 5,
      "badge": "Sports Event",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/goldcoastmackay.png",
      "stackTags": [
        "Event Information Platform",
        "Race Entry Flow",
        "Live Tracker Experience",
        "Results & Media Hub",
        "Sponsor-Focused Event Website",
        "Content-Driven Sports Portal"
      ],
      "detailTags": [
        "2026 Entries Open",
        "2026 Entrants",
        "2025 Entrants",
        "Race Documents",
        "Mandatory Race Forms",
        "Start and Finish Lines",
        "Mackay Race Village",
        "Where to Stay and Play",
        "Live Tracker",
        "Latest News",
        "Race Booklet",
        "Photo Gallery",
        "Sponsors",
        "Trophies",
        "Past Results"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Sunday Red Golf",
      "description": "Sunday Red Golf is a golf community and content platform focused on events, articles, offers, and course discovery for everyday golfers who want a more social and relaxed way to enjoy the game. I worked on presenting community-led engagement flows, event-driven golf interactions, content-based discovery, and conversion-oriented membership experiences designed to keep golfers connected through banter, competition, course exploration, and shared experiences.",
      "tags": [
        "Community Platform",
        "Golf Platform",
        "Content Platform",
        "Events Platform",
        "Membership Platform",
        "Sports Community",
        "Lead Generation",
        "Lifestyle Platform"
      ],
      "href": "https://sundayredgolf.com/",
      "rating": 5,
      "badge": "Sports Community",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/sundayredgolf.png",
      "stackTags": [
        "Community-Led Web Platform",
        "Event Discovery UX",
        "Content-Driven Engagement",
        "Membership Conversion Flow",
        "Lifestyle Sports Website",
        "Trust-Focused Community Presentation"
      ],
      "detailTags": [
        "Join The Club",
        "Golf Events",
        "Articles",
        "Exclusive Offers",
        "Golf Courses Near Me",
        "Community Testimonials",
        "Email Signup",
        "Advertise With Us",
        "Contact Page",
        "Golf Community",
        "Social Content",
        "Free Membership",
        "Podcast Mentions",
        "Host Your Own Event",
        "Chris Wright"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "GladiatorBoost",
      "description": "GladiatorBoost is a gaming services marketplace focused on boosting, coaching, currencies, and progression support across a wide range of competitive and MMO titles. I worked on presenting category-driven service discovery, game-specific order flows, trust-focused purchase messaging, and conversion-oriented storefront interactions designed to help players quickly find, purchase, and track progression services in one streamlined platform.",
      "tags": [
        "Gaming Marketplace",
        "Boosting Platform",
        "Service Marketplace",
        "Game Services",
        "E-Commerce",
        "Digital Services",
        "Player Progression",
        "Conversion Platform"
      ],
      "href": "https://gladiatorboost.com/",
      "rating": 5,
      "badge": "Gaming Marketplace",
      "categories": [
        "Web",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/gladiatorboost.png",
      "stackTags": [
        "Service Marketplace Platform",
        "Game-Specific Product Catalog",
        "Category-Driven Discovery",
        "Order Flow UX",
        "Trust-Focused Checkout Journey",
        "Conversion-Oriented Gaming Storefront"
      ],
      "detailTags": [
        "Multi-Game Boosting",
        "Game Coaching",
        "Buy Gold",
        "Character Services",
        "PvP Boosting",
        "Mythic+ Boosting",
        "Raid Boosts",
        "Secure Payment",
        "Fast Order Start",
        "Discord Community",
        "Guides",
        "Game Boosting Jobs",
        "Verified Reviews",
        "Guarantee Messaging",
        "Account Dashboard"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Volodarka (Vinnytsia, Ukraine)",
      "description": "Volodarka is a menswear e-commerce platform focused on classic tailoring, business style, and formal wardrobe essentials through a category-driven online shopping experience. I worked on presenting structured product discovery, fit-oriented service pages, tailoring-related support content, and conversion-focused storefront flows designed to help customers browse suits, jackets, shirts, trousers, and accessories with greater confidence and convenience.",
      "tags": [
        "E-Commerce",
        "Menswear",
        "Fashion Retail",
        "Classic Clothing",
        "Tailoring Services",
        "Formalwear",
        "Retail Catalog",
        "Product Discovery"
      ],
      "href": "https://volodarka.com/",
      "rating": 5,
      "badge": "E-Commerce",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/volodarka.png",
      "stackTags": [
        "E-Commerce Platform",
        "Category-Driven Storefront",
        "Menswear Retail UX",
        "Tailoring Service Presentation",
        "Fit-Focused Shopping Experience",
        "Conversion-Focused Product Discovery"
      ],
      "detailTags": [
        "Suits",
        "Shirts",
        "Jackets",
        "Trousers",
        "Vests",
        "Knitwear",
        "Shoes",
        "Outerwear",
        "Accessories",
        "Atelier",
        "Fit Adjustment",
        "Gifts",
        "Blog",
        "Payment & Delivery",
        "Sale"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Elvis van Tomato (Warsaw, Poland)",
      "description": "Elvis van Tomato is an audio production and recording studio platform focused on commercial sound production, voice-over recording, music composition, and film post-production through a professional studio-led service experience. I worked on presenting service-based audio workflows, studio credibility, artist and commercial recording capabilities, and conversion-oriented contact flows designed to support brands, agencies, vocalists, and media producers with polished sound production services.",
      "tags": [
        "Audio Production",
        "Recording Studio",
        "Voice-Over Recording",
        "Music Production",
        "Sound Design",
        "Post-Production",
        "Commercial Audio",
        "Studio Services"
      ],
      "href": "https://elvisvantomato.com/",
      "rating": 5,
      "badge": "Audio Production",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/elvisvantomato.png",
      "stackTags": [
        "Studio Service Website",
        "Audio Production UX",
        "Commercial Recording Presentation",
        "Creative Service Positioning",
        "Trust-Focused Studio Branding",
        "Conversion-Focused Contact Flow"
      ],
      "detailTags": [
        "Radio Commercials",
        "TV Commercial Sound",
        "Voice-Over Recording",
        "Vocal Recording",
        "Band Recording",
        "Music Composition",
        "SFX Production",
        "Film Postproduction",
        "Presentation Sound Design",
        "Casting Support",
        "Copywriting Support",
        "Gallery",
        "Trusted Us",
        "Contact Page",
        "Founded 1996"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "TerraLiving (Melaka, Malaysia)",
      "description": "TerraLiving is a botanical art and terrarium e-commerce platform focused on preserved moss sculptures, geometric glass creations, and immersive nature-inspired décor through a premium visual shopping experience. I worked on presenting collection-led product discovery, care-focused educational content, gallery-driven brand storytelling, and conversion-oriented storefront flows designed to help customers explore distinctive terrariums, preserved botanical art, and sculptural living-space pieces with greater confidence and inspiration.",
      "tags": [
        "E-Commerce",
        "Home Decor",
        "Botanical Art",
        "Terrariums",
        "Lifestyle Retail",
        "Glass Art",
        "Sculptural Design",
        "Premium Storefront"
      ],
      "href": "https://www.theterraliving.com/",
      "rating": 5,
      "badge": "E-Commerce",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/terraliving.png",
      "stackTags": [
        "E-Commerce Platform",
        "Collection-Driven Storefront",
        "Visual Product Storytelling",
        "Gallery-Led Brand Experience",
        "Care Guide Content",
        "Conversion-Focused Shopping"
      ],
      "detailTags": [
        "ZERO Moss Collection",
        "Preserved Moss Terrariums",
        "Botanical Sculptures",
        "Glass Sculptures",
        "Care Guide",
        "Physical Gallery",
        "Blog Posts & Articles",
        "Official Partners",
        "Corporate Orders",
        "FAQ",
        "Contact Form",
        "Etsy Reviews",
        "Collectors Worldwide",
        "Appointment-Only Gallery",
        "Melaka Malaysia"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Meten Solutions (Thessaloniki, Greece)",
      "description": "Meten Solutions is an energy technology and consulting platform focused on software solutions, renewable forecasting, battery optimization, and financial analysis for modern energy systems. I worked on presenting service-led technical workflows, AI- and analytics-driven energy use cases, trust-focused B2B messaging, and conversion-oriented contact flows designed to help energy companies make smarter operational, forecasting, and market-participation decisions.",
      "tags": [
        "Energy Technology",
        "AI Platform",
        "Renewable Energy",
        "Forecasting",
        "Battery Optimization",
        "Financial Modeling",
        "B2B Services",
        "Consulting Platform"
      ],
      "href": "https://metensolutions.com/",
      "rating": 5,
      "badge": "Energy Tech",
      "categories": [
        "Web",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/metensolutions.png",
      "stackTags": [
        "Energy Services Platform",
        "AI-Driven Analytics UX",
        "Forecasting & Optimization Workflows",
        "B2B Service Positioning",
        "Trust-Focused Technical Website",
        "Conversion-Focused Quote Flow"
      ],
      "detailTags": [
        "Sustainability Engineering & Tech Services",
        "Financial Services",
        "Renewable Energy Forecasting",
        "Energy Market Participation Solutions",
        "Battery and Storage Optimization",
        "Consumption and Demand Forecasting",
        "Power Purchase Agreements",
        "Virtual Power Plant Integration",
        "Battery Energy Storage Systems",
        "Techno-Economic Analysis",
        "Quote Request",
        "Book an Intro Call",
        "Blog and Updates",
        "Career Page",
        "Team and FAQ"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Teacher Ink (Bangalore, India)",
      "description": "Teacher Ink is an educator-focused learning and professional development platform built to make high-quality teacher training, reading resources, and community-driven learning experiences more accessible. I worked on programme-led course discovery, resource-based content flows, educator engagement journeys, and conversion-oriented enrolment interactions designed to support teacher development through structured learning, curated books, videos, and collaborative initiatives.",
      "tags": [
        "EdTech",
        "Learning Platform",
        "Teacher Training",
        "Professional Development",
        "Educational Resources",
        "Community Learning",
        "Web Platform",
        "Course Platform"
      ],
      "href": "https://teacherink.in/",
      "rating": 5,
      "badge": "EdTech",
      "categories": [
        "Web",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/teacherink.png",
      "stackTags": [
        "Learning Platform",
        "Programme Discovery UX",
        "Resource Library Experience",
        "Educator Community Flow",
        "Content-Driven Enrolment",
        "Trust-Focused Education Website"
      ],
      "detailTags": [
        "TI Ingenuities",
        "Teacher Intersect",
        "Master Teacher Educator Certificate",
        "Teachers' Reading Circle",
        "Teacher Travelogues",
        "Teacher Bibliotheca",
        "TI Flicks",
        "TI Galleria",
        "TI Founder Diaries",
        "Tariff Plans",
        "Books",
        "Videos",
        "Calendar of Events",
        "People We Work With",
        "Newsletter Subscription"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Hipcamp (San Francisco, California)",
      "description": "Hipcamp is a camping and outdoor booking platform focused on campsite discovery, roadtrip planning, and real-time reservations across private land, public parks, caravan sites, and glamping stays. I worked on presenting location-driven search experiences, map-based camping discovery, review-led trust flows, and conversion-oriented booking journeys designed to help travellers find and reserve outdoor stays more easily across a wide range of camping styles.",
      "tags": [
        "Travel Platform",
        "Camping Marketplace",
        "Booking Platform",
        "Outdoor Travel",
        "Glamping",
        "Roadtrip Planning",
        "Accommodation Discovery",
        "Marketplace UX"
      ],
      "href": "https://www.hipcamp.com/en-AU",
      "rating": 5,
      "badge": "Travel Platform",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/hipcamp.png",
      "stackTags": [
        "Booking Marketplace Platform",
        "Map-Based Discovery UX",
        "Review-Driven Trust Design",
        "Search & Filter Experience",
        "Roadtrip Planning Flow",
        "Conversion-Focused Travel Platform"
      ],
      "detailTags": [
        "Tent Sites",
        "RV Sites",
        "Lodging",
        "Glamping",
        "National Park Camping",
        "Private Land Camping",
        "Real-Time Availability",
        "Free Availability Alerts",
        "Roadtrip Planner",
        "Pro Map Layers",
        "Camping Reviews",
        "Camping Filters",
        "Gift Cards",
        "Hipcamp App",
        "Australia Camping"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "IAMAI",
      "description": "IAMAI is an AI-powered education and tutoring platform focused on personalized study guides, practice tests, tutor workflows, and student progress management through a streamlined digital learning experience. I worked on presenting AI-assisted study support, tutor-facing management flows, structured learning interactions, and conversion-oriented education journeys designed to help students prepare more efficiently while giving tutors better tools for planning, tracking, and delivering support.",
      "tags": [
        "EdTech",
        "AI Platform",
        "Tutoring Platform",
        "Learning Platform",
        "Study Tools",
        "Education SaaS",
        "Student Management",
        "Practice Testing"
      ],
      "href": "https://iamai.co/",
      "rating": 5,
      "badge": "EdTech",
      "categories": [
        "AI/Data",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/iamai.png",
      "stackTags": [
        "AI Learning Platform",
        "Tutor CRM",
        "Student Progress Tracking",
        "Practice Test Experience",
        "Tutor Workflow Management",
        "Personalized Study Support"
      ],
      "detailTags": [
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
      "title": "Triyana",
      "description": "Triyana is a handmade gemstone jewellery and wellness e-commerce platform focused on intentional design, holistic living, and spiritually inspired accessories through a premium category-driven shopping experience. I worked on presenting collection-led product discovery, wellness-oriented brand storytelling, sustainability-focused messaging, and conversion-oriented storefront flows designed to help customers explore meaningful jewellery, crystal décor, and ritual-based lifestyle products with clarity and inspiration.",
      "tags": [
        "E-Commerce",
        "Jewellery Store",
        "Wellness Brand",
        "Lifestyle Retail",
        "Gemstone Jewellery",
        "Holistic Living",
        "Retail Catalog",
        "Product Discovery"
      ],
      "href": "https://www.triyana.in/",
      "rating": 5,
      "badge": "E-Commerce",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/triyana.png",
      "stackTags": [
        "E-Commerce Platform",
        "Category-Driven Storefront",
        "Jewellery Retail UX",
        "Wellness Brand Storytelling",
        "Sustainability-Led Commerce",
        "Conversion-Focused Shopping"
      ],
      "detailTags": [
        "Women's Necklaces",
        "Women's Bracelets",
        "Women's Earrings",
        "Men's Necklaces",
        "Men's Bracelets",
        "Crystal & Decor",
        "Wellness Rituals",
        "New Arrivals",
        "Bestseller",
        "Sale",
        "Journal",
        "Worldwide Shipping",
        "Secure Payments",
        "Sustainability Commitment",
        "Free Shipping"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Baraf Desserts (Dubai, UAE)",
      "description": "Baraf Desserts is a dessert and coffee e-commerce storefront focused on handcrafted sweets, Afghan-inspired frozen treats, specialty drinks, and café-style indulgence through a visually driven menu experience. I worked on presenting category-led product discovery, offer-based merchandising, trust-focused brand storytelling, and conversion-oriented storefront flows designed to help customers explore fresh desserts, premium beverages, and signature treats with ease.",
      "tags": [
        "E-Commerce",
        "Dessert Shop",
        "Coffee Shop",
        "Food & Beverage",
        "Cafe Storefront",
        "Menu Platform",
        "Retail Catalog",
        "Product Discovery"
      ],
      "href": "https://barafdesserts.com/",
      "rating": 5,
      "badge": "E-Commerce",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/barafdesserts.png",
      "stackTags": [
        "E-Commerce Platform",
        "Menu-Driven Storefront",
        "Food Retail UX",
        "Offer-Led Merchandising",
        "Visual Product Storytelling",
        "Conversion-Focused Shopping"
      ],
      "detailTags": [
        "Sheer Yakh",
        "Coffee",
        "Waffles",
        "Milkshakes",
        "Gelato",
        "Falooda",
        "Mocktails",
        "Mojitos",
        "Pancakes",
        "Smoothies",
        "Sundaes",
        "Tea",
        "Special Offers",
        "Instagram Integration",
        "Dubai UAE"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "MyPlates (UAE)",
      "description": "MyPlates is a premium number-plate marketplace platform focused on helping buyers and sellers discover, list, and trade distinctive registration plates through a streamlined classified-commerce experience. I worked on presenting listing-led product discovery, seller onboarding flows, premium-upgrade visibility mechanics, and trust-focused marketplace interactions designed to help collectors, enthusiasts, and plate sellers connect more efficiently across the UAE.",
      "tags": [
        "Marketplace Platform",
        "Automotive Marketplace",
        "Classified Platform",
        "Listing Platform",
        "Buyer-Seller Platform",
        "Trading Platform",
        "Premium Listings",
        "Lead Generation"
      ],
      "href": "https://myplates.ae/",
      "rating": 5,
      "badge": "Marketplace",
      "categories": [
        "Web",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/myplates.png",
      "stackTags": [
        "Marketplace UX",
        "Listing Management Flow",
        "Seller Onboarding",
        "Premium Visibility Upgrade",
        "Bilingual Platform Experience",
        "Conversion-Focused Classified Portal"
      ],
      "detailTags": [
        "License Plate Listings",
        "Seller Accounts",
        "Buyer Discovery",
        "Create and Publish Listings",
        "Premium Visibility Upgrade",
        "Login Flow",
        "Contact Support",
        "English and Arabic",
        "Privacy Policy",
        "Terms and Conditions",
        "UAE Marketplace",
        "Collectors and Enthusiasts",
        "Listing Details",
        "Premium Plate Trading",
        "Business Growth for Sellers"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Turbulent (Montréal, Canada)",
      "description": "Turbulent is a digital product and web experience platform focused on building audience-igniting products, digital ecosystems, and high-impact brand experiences through a blend of technology, artistry, and strategy. I worked on presenting service-led creative positioning, trust-focused agency messaging, and polished digital experience storytelling designed to help brands create stronger engagement, deeper audience connection, and more meaningful product interactions.",
      "tags": [
        "Digital Agency",
        "Web Development",
        "Product Design",
        "Creative Technology",
        "Interactive Media",
        "Brand Experience",
        "Digital Strategy",
        "Audience Engagement"
      ],
      "href": "https://turbulent.ca/",
      "rating": 5,
      "badge": "Digital Agency",
      "categories": [
        "Web",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/turbulent.png",
      "stackTags": [
        "Agency Website",
        "Digital Product Positioning",
        "Creative Service Presentation",
        "Trust-Focused Brand Experience",
        "Portfolio-Driven Storytelling",
        "Conversion-Focused Lead Generation"
      ],
      "detailTags": [
        "Tech Artistry and Strategy",
        "Audience-Igniting Products",
        "Digital Ecosystems",
        "Creative Engagement",
        "Service Discovery",
        "Project Showcase",
        "Join Us Page",
        "Social Links",
        "Contact Information",
        "Montréal Office",
        "Cloud Imperium Company",
        "French Language Option",
        "Portfolio Presentation",
        "Brand Storytelling",
        "Digital Experience Design"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Likes.io",
      "description": "Likes.io is a digital services e-commerce platform focused on social media growth products, platform-specific engagement packages, and conversion-driven purchase flows for creators, brands, and accounts looking to increase visibility across major social platforms. I worked on presenting service-led product discovery, multi-platform navigation, trust-focused storefront messaging, and streamlined account-based purchase interactions designed to help users browse, compare, and order growth packages efficiently.",
      "tags": [
        "E-Commerce",
        "Digital Services",
        "Social Media Marketing",
        "Growth Services",
        "Creator Tools",
        "Service Marketplace",
        "Online Store",
        "Product Discovery"
      ],
      "href": "https://likes.io",
      "rating": 5,
      "badge": "Digital Services",
      "categories": [
        "Web",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/likesio.png",
      "stackTags": [
        "E-Commerce Platform",
        "Multi-Platform Service Catalog",
        "Account-Based Purchase Flow",
        "Conversion-Focused Storefront",
        "Category-Driven Navigation",
        "Digital Service Merchandising"
      ],
      "detailTags": [
        "Instagram Likes",
        "Instagram Followers",
        "Instagram Views",
        "Instagram Comments",
        "TikTok Likes",
        "TikTok Followers",
        "TikTok Views",
        "YouTube Views",
        "YouTube Subscribers",
        "Facebook Followers",
        "Threads Followers",
        "Twitch Followers",
        "Spotify Plays",
        "Affiliate Program",
        "FAQ & Blog"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Sales Aida (Muscat, Oman)",
      "description": "Sales Aida is a luxury real estate landing platform focused on high-end villas, mansions, gated-community living, and conversion-driven property inquiry flows for buyers exploring premium coastal residences in Muscat. I worked on presenting product-led unit discovery, payment-plan messaging, lifestyle-driven location storytelling, and trust-focused lead capture experiences designed to support investor interest, buyer engagement, and premium property enquiries.",
      "tags": [
        "Real Estate",
        "Luxury Property",
        "Property Landing Page",
        "Lead Generation",
        "Villa Sales",
        "Gated Community",
        "Property Marketing",
        "High-End Real Estate"
      ],
      "href": "https://sales-aida.com/",
      "rating": 5,
      "badge": "Real Estate",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/salesaida.png",
      "stackTags": [
        "Real Estate Landing Page",
        "Lead Capture UX",
        "Luxury Property Presentation",
        "Payment-Plan Messaging",
        "Conversion-Focused Inquiry Flow",
        "Lifestyle-Driven Property Storytelling"
      ],
      "detailTags": [
        "AIDA Oceana",
        "Muscat Oman",
        "Luxury Villas",
        "Luxury Mansions",
        "Featured Properties",
        "Request More Details",
        "Get Prices & Payment Plan",
        "Download Floor Plans",
        "Gated Community",
        "Trump International Golf Club Oman",
        "Oceanfront Estates",
        "Starting Price $250,000",
        "70/30 Payment Plan",
        "March 2027 Completion",
        "DarGlobal"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "FOTOBOXX (Dubai, UAE)",
      "description": "FOTOBOXX is an exhibition stand and experiential marketing platform focused on booth design, stand production, brand activation, and end-to-end exhibition execution for businesses across the Middle East and Europe. I worked on presenting service-led event workflows, trust-focused project messaging, visually driven stand-build positioning, and conversion-oriented contact flows designed to help brands plan, build, and manage exhibition experiences with greater confidence and operational clarity.",
      "tags": [
        "Event Services",
        "Exhibition Platform",
        "Booth Design",
        "Brand Activation",
        "Experiential Design",
        "Project Management",
        "B2B Services",
        "Lead Generation"
      ],
      "href": "https://fotoboxx.live/",
      "rating": 5,
      "badge": "Event Services",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/fotoboxx.png",
      "stackTags": [
        "B2B Service Website",
        "Exhibition Stand Presentation",
        "Project-Led Service Architecture",
        "Trust-Focused Business Website",
        "Conversion-Focused Contact Flow",
        "Visual Service Storytelling"
      ],
      "detailTags": [
        "Consultation & Innovation",
        "Booth Design & Build",
        "Project Management",
        "Exhibition Management",
        "Logistics",
        "Dismantling",
        "Warehousing",
        "Event Catering",
        "Event Rentals",
        "Photography",
        "Videography",
        "Robot Rentals",
        "Hostess & Staff Management",
        "Dubai Office",
        "Poland Office"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Mawelle (Stockholm, Sweden)",
      "description": "Mawelle is a sustainable fashion e-commerce platform focused on limited-edition women’s apparel, elevated seasonal collections, and premium category-driven shopping experiences. I worked on presenting collection-led product discovery, fashion-forward storefront storytelling, trust-focused commerce flows, and polished retail interactions designed to help customers browse dresses, outerwear, tailoring, and knitwear through a refined and conversion-oriented shopping journey.",
      "tags": [
        "E-Commerce",
        "Women's Fashion",
        "Sustainable Fashion",
        "Limited-Edition Fashion",
        "Fashion Retail",
        "Lifestyle Store",
        "Online Store",
        "Product Discovery"
      ],
      "href": "https://wearandsmile.com/",
      "rating": 5,
      "badge": "E-Commerce",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/mawelle.png",
      "stackTags": [
        "E-Commerce Platform",
        "Category-Driven Storefront",
        "Fashion Retail UX",
        "Collection-Based Merchandising",
        "Multi-Currency Shopping",
        "Conversion-Focused Shopping"
      ],
      "detailTags": [
        "New In",
        "Dresses",
        "Trousers & Shorts",
        "Blazers",
        "Tops/Shirts & Blouses",
        "Skirts",
        "Jumpsuits & Two Piece Sets",
        "Outerwear",
        "Knitted",
        "Sustainability",
        "Free Delivery in Europe",
        "30 Days Free Returns",
        "Worldwide Shipping",
        "Multi-Currency Support",
        "Wishlist & Account Login"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Stampli",
      "description": "Stampli is a finance operations and procure-to-pay platform focused on request-to-payment workflows, AP automation, vendor controls, and ERP-aligned financial operations through a unified enterprise software experience. I worked on presenting module-led product discovery, AI-focused workflow positioning, trust-driven finance messaging, and conversion-oriented SaaS journeys designed to help finance teams improve visibility, control, and process efficiency without adding operational overhead.",
      "tags": [
        "FinTech",
        "Procure-to-Pay",
        "AP Automation",
        "Finance Operations",
        "ERP Integrations",
        "Enterprise SaaS",
        "Workflow Automation",
        "B2B Platform"
      ],
      "href": "https://www.stampli.com/",
      "rating": 5,
      "badge": "FinTech",
      "categories": [
        "Web",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/stampli.png",
      "stackTags": [
        "Enterprise SaaS Platform",
        "Module-Led Product UX",
        "ERP-Aligned Workflow Design",
        "AI-Driven Operations Positioning",
        "Trust-Focused Finance Website",
        "Conversion-Focused B2B SaaS"
      ],
      "detailTags": [
        "Procure-to-Pay",
        "Stampli AI",
        "Procurement",
        "Accounts Payable",
        "Vendor Management",
        "Payments",
        "Stampli Card",
        "ERP Integrations",
        "Microsoft Dynamics 365",
        "Oracle NetSuite",
        "Sage Intacct",
        "SAP S/4HANA",
        "QuickBooks",
        "Customer Stories",
        "Partner Program"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "SC Dealer",
      "description": "SC Dealer is an automotive F&I platform focused on dealer-driven protection programs, vehicle coverage products, and streamlined dealership support flows. I worked on presenting program-led product discovery, trust-focused claims and coverage messaging, dealer onboarding interactions, and conversion-oriented contact flows designed to help dealerships offer stronger protection options while improving operational efficiency and customer confidence.",
      "tags": [
        "Automotive Platform",
        "F&I Platform",
        "Dealer Services",
        "Vehicle Protection",
        "Warranty Services",
        "Automotive Finance",
        "B2B Services",
        "Lead Generation"
      ],
      "href": "https://scdealer.com/",
      "rating": 5,
      "badge": "Automotive",
      "categories": [
        "Web",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/scdealer.png",
      "stackTags": [
        "Automotive F&I Platform",
        "Dealer Program UX",
        "Product-Led Service Architecture",
        "Claims & Coverage Messaging",
        "Portal-Driven Dealer Flow",
        "Conversion-Focused B2B Website"
      ],
      "detailTags": [
        "Vehicle Service Contract",
        "Guaranteed Asset Protection",
        "Tire & Wheel Service Contract",
        "Certified Warranty",
        "Adventure Guard",
        "Truck Guard",
        "Signature Series",
        "Special Edition",
        "Portal Login",
        "Dealer Agreement",
        "F&I Manager Agreement",
        "Marketing Hub",
        "Blog Resources",
        "Contact Form",
        "Agent Application"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Moonworks (Keerbergen, Belgium)",
      "description": "Moonworks is a digital agency platform focused on custom websites, webshops, AI-powered solutions, and growth-oriented digital strategy for businesses and agencies. I worked on presenting service-led product discovery, trust-focused agency messaging, portfolio-driven storytelling, and conversion-oriented lead-generation flows designed to help brands strengthen their digital presence through design, development, automation, and strategic online growth.",
      "tags": [
        "Digital Agency",
        "Web Design",
        "Web Development",
        "E-Commerce Development",
        "AI Solutions",
        "Automation",
        "Cybersecurity",
        "SEO"
      ],
      "href": "https://www.moonworks.be/",
      "rating": 5,
      "badge": "Digital Agency",
      "categories": [
        "Web",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/moonworks.png",
      "stackTags": [
        "Agency Website",
        "Portfolio Presentation",
        "Service-Led UX",
        "Lead-Generation Flow",
        "CMS Development Positioning",
        "Trust-Focused Brand Experience"
      ],
      "detailTags": [
        "Custom Websites",
        "Webshops",
        "Artificial Intelligence",
        "Digital Strategy",
        "Lead Generation",
        "Brand Identity",
        "Online Marketing",
        "Cyber Security",
        "Drupal Development",
        "WordPress Development",
        "SEO Services",
        "Automation",
        "Portfolio",
        "Client Reviews",
        "Contact Form"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "LAS",
      "description": "LAS is a luxury travel and lifestyle booking platform focused on premium transportation, exclusive stays, concierge services, and high-end destination experiences through a visually driven discovery journey. I worked on presenting category-led luxury service discovery, editorial-style travel storytelling, trust-focused premium-brand messaging, and conversion-oriented inquiry flows designed to help users explore jets, yachts, villas, islands, and bespoke concierge experiences in one polished platform.",
      "tags": [
        "Travel Platform",
        "Luxury Travel",
        "Booking Platform",
        "Concierge Services",
        "Lifestyle Platform",
        "Premium Services",
        "Hospitality Discovery",
        "Lead Generation"
      ],
      "href": "http://las.pp.ua",
      "rating": 5,
      "badge": "Luxury Travel",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/las.png",
      "stackTags": [
        "Luxury Booking Platform",
        "Category-Driven Discovery",
        "Editorial Travel Storytelling",
        "Premium Brand Presentation",
        "Inquiry-Focused UX",
        "Conversion-Oriented Service Website"
      ],
      "detailTags": [
        "Private Jets",
        "Yachts",
        "Luxury Cars",
        "Villas & Hotels",
        "Personal Concierge",
        "Private Islands",
        "Travel Blog",
        "About Us",
        "Contact Us",
        "Careers",
        "Press",
        "List With Us",
        "User Login",
        "Sign Up",
        "Luxury Travel Content"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Juwelier Wagner Wien (Vienna, Austria)",
      "description": "Juwelier Wagner is a luxury jewelry and watch e-commerce platform focused on fine jewellery, Swiss timepieces, bridal collections, and heritage craftsmanship through a premium appointment-led shopping experience. I worked on presenting brand-led product discovery, collection-focused merchandising, atelier-driven trust messaging, and conversion-oriented storefront flows designed to help customers explore exceptional watches, jewellery, and wedding pieces with confidence and refinement.",
      "tags": [
        "E-Commerce",
        "Luxury Jewelry",
        "Luxury Watches",
        "Bridal Jewelry",
        "Swiss Watches",
        "Retail Catalog",
        "Premium Storefront",
        "Product Discovery"
      ],
      "href": "https://www.juwelier-wagner.at/",
      "rating": 5,
      "badge": "Luxury Retail",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/juwelierwagner.png",
      "stackTags": [
        "E-Commerce Platform",
        "Luxury Storefront UX",
        "Appointment-Driven Shopping",
        "Brand-Led Merchandising",
        "Collection-Based Discovery",
        "Conversion-Focused Retail Experience"
      ],
      "detailTags": [
        "Rolex",
        "Breitling",
        "Cartier",
        "Chopard",
        "IWC Schaffhausen",
        "Jaeger-LeCoultre",
        "Longines",
        "Panerai",
        "TAG Heuer",
        "Tudor",
        "Jewellery Collections",
        "High Jewellery",
        "Wedding Rings",
        "Engagement",
        "Appointment Booking"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Virtual F&I",
      "description": "Virtual F&I is an automotive retail and finance platform focused on modernizing the dealership buying journey through online, hybrid, and in-store deal experiences. I worked on presenting product-led workflow discovery, trust-focused dealership messaging, omnichannel customer-flow positioning, and conversion-oriented SaaS interactions designed to help dealers streamline F&I operations, improve transparency, and guide buyers from vehicle selection through finance, documents, and delivery.",
      "tags": [
        "Automotive SaaS",
        "FinTech",
        "Dealership Platform",
        "F&I Platform",
        "Digital Retailing",
        "Workflow Automation",
        "Enterprise SaaS",
        "B2B Platform"
      ],
      "href": "https://virtualfi.com/",
      "rating": 5,
      "badge": "Automotive SaaS",
      "categories": [
        "Web",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/virtualfi.png",
      "stackTags": [
        "Automotive Retail Platform",
        "Omnichannel Deal Flow UX",
        "Dealer Workflow Management",
        "F&I Product Presentation",
        "Trust-Focused SaaS Positioning",
        "Conversion-Focused B2B Website"
      ],
      "detailTags": [
        "100% Online Experience",
        "Hybrid Deal Flow",
        "In-Store Experience",
        "Desking",
        "Menu Platform",
        "Remote F&I",
        "Documents & E-Signature",
        "Finance Management",
        "Vehicle Delivery",
        "vPortal",
        "vMenu",
        "vRetail",
        "Dealer Enrollment",
        "Agent Enrollment",
        "DMS Integrations"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "The Homestead Berry (Berry, Australia)",
      "description": "The Homestead Berry is a boutique hospitality and event platform focused on luxury rural accommodation, wedding experiences, and scenic getaway stays through a premium countryside booking journey. I worked on presenting stay-led property discovery, event-focused service storytelling, trust-driven guest messaging, and conversion-oriented booking flows designed to help visitors explore boutique accommodation, special events, and relaxing Berry experiences in one polished destination platform.",
      "tags": [
        "Hospitality",
        "Boutique Accommodation",
        "Luxury Stay",
        "Wedding Venue",
        "Event Venue",
        "Travel Accommodation",
        "Guest Experience",
        "Booking Platform"
      ],
      "href": "https://thehomesteadberry.com/",
      "rating": 5,
      "badge": "Hospitality",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/thehomesteadberry.png",
      "stackTags": [
        "Hospitality Booking Platform",
        "Boutique Stay Presentation",
        "Wedding Venue UX",
        "Event-Focused Property Storytelling",
        "Trust-Focused Guest Journey",
        "Conversion-Focused Travel Website"
      ],
      "detailTags": [
        "Luxury Accommodation",
        "Weddings & Events",
        "The Dairy",
        "Rooms",
        "Gift Vouchers",
        "Book Now",
        "Things To Do Berry NSW",
        "Corporate Retreats",
        "Health & Wellness Workshops",
        "Cowshed Event Space",
        "Silo Venue Space",
        "Heritage-Listed Property",
        "Mananga",
        "Berry NSW",
        "Boutique Getaway"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Maybe Cyprus (Paphos, Cyprus)",
      "description": "Maybe Cyprus is a real estate and relocation platform focused on helping buyers explore apartments, houses, and lifestyle-driven property opportunities in Cyprus through a personalized matchmaking approach. I worked on presenting trust-focused property guidance, relocation-oriented discovery flows, and polished brand messaging designed to help clients navigate Cyprus real estate with more clarity, confidence, and local insight.",
      "tags": [
        "Real Estate",
        "Property Platform",
        "Relocation Services",
        "Property Advisory",
        "Luxury Property",
        "Lead Generation",
        "Real Estate Discovery",
        "Buyer Support"
      ],
      "href": "https://www.maybecyprus.co",
      "rating": 5,
      "badge": "Real Estate",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/maybecyprus.png",
      "stackTags": [
        "Property Discovery Platform",
        "Buyer Guidance UX",
        "Relocation-Focused Positioning",
        "Trust-Based Lead Generation",
        "Lifestyle-Driven Real Estate Storytelling",
        "Conversion-Focused Property Website"
      ],
      "detailTags": [
        "Cyprus Real Estate",
        "Apartment Buying",
        "House Buying",
        "Property Matchmaking",
        "Relocation Guidance",
        "Lifestyle Property Search",
        "Real Estate Presentations",
        "Quiet Luxury Positioning",
        "Investment-Focused Content",
        "Residency by Investment Content",
        "Owner-Led Brand",
        "Anna Wieruszewska",
        "Paphos Cyprus",
        "Cyprus Property Insights",
        "Buyer Consultation"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "PactFlow",
      "description": "PactFlow is a freelancer operations platform focused on managing contracts, generating invoices, collecting online payments, and automating payment reminders through a streamlined business workflow. I worked on presenting service-led freelancer tooling, trust-focused financial workflow messaging, and conversion-oriented SaaS interactions designed to help independent professionals handle agreements, billing, and payments more efficiently.",
      "tags": [
        "Freelancer SaaS",
        "Contract Management",
        "Invoicing Platform",
        "Online Payments",
        "Stripe Integration",
        "Billing Automation",
        "Productivity Platform",
        "Business Operations"
      ],
      "href": "https://pactflow.it/",
      "rating": 5,
      "badge": "Freelancer SaaS",
      "categories": [
        "Web",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/pactflow.png",
      "stackTags": [
        "Freelancer Workflow Platform",
        "Contract & Invoice Management",
        "Stripe Payment Flow",
        "Billing Automation UX",
        "Trust-Focused SaaS Positioning",
        "Conversion-Focused Product Website"
      ],
      "detailTags": [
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
      "title": "Floor Land (Warrington, UK)",
      "description": "Floor Land is a flooring e-commerce platform focused on carpets, laminate, parquet, luxury vinyl tiles, wood flooring, and matching accessories through a highly filter-driven shopping experience. I worked on presenting category-led product discovery, finish and installation-based filtering, trust-focused retail messaging, and conversion-oriented storefront flows designed to help customers find suitable flooring options quickly across style, colour, thickness, and room-use needs.",
      "tags": [
        "E-Commerce",
        "Flooring Store",
        "Home Improvement",
        "Retail Catalog",
        "Interior Products",
        "Product Discovery",
        "Home Decor",
        "Online Store"
      ],
      "href": "https://www.floor-land.co.uk/",
      "rating": 5,
      "badge": "E-Commerce",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/floorland.png",
      "stackTags": [
        "E-Commerce Platform",
        "Filter-Driven Storefront",
        "Category-Based Shopping",
        "Product Attribute Navigation",
        "Conversion-Focused Shopping",
        "Home Retail UX"
      ],
      "detailTags": [
        "Carpets",
        "Laminate",
        "Parquet",
        "LVT",
        "Wood Flooring",
        "Accessories",
        "Brand Filters",
        "Colour Filters",
        "Thickness Filters",
        "Installation Filters",
        "Water Resistant Options",
        "Bathroom Flooring",
        "Kitchen Flooring",
        "Sale",
        "Free UK Shipping"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Glud Vin (Randers, Denmark)",
      "description": "Glud Vin is a wine and specialty-drinks e-commerce platform focused on direct-imported wines, curated tasting experiences, and premium gift-oriented shopping through a category-driven storefront. I worked on presenting collection-led product discovery, event-focused brand storytelling, trust-based commerce messaging, and conversion-oriented retail flows designed to help customers explore distinctive wines, spirits, and tasting experiences with more confidence and inspiration.",
      "tags": [
        "E-Commerce",
        "Wine Store",
        "Beverage Retail",
        "Gift Store",
        "Specialty Retail",
        "Event Commerce",
        "Online Store",
        "Product Discovery"
      ],
      "href": "https://www.gludvin.dk/",
      "rating": 5,
      "badge": "E-Commerce",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/gludvin.png",
      "stackTags": [
        "E-Commerce Platform",
        "Category-Driven Storefront",
        "Event-Led Brand Experience",
        "Gift-Oriented Merchandising",
        "Trust-Based Commerce UX",
        "Conversion-Focused Shopping"
      ],
      "detailTags": [
        "Webshop",
        "Wine Tastings",
        "Current Events",
        "Wine Festival",
        "Red Wine",
        "White Wine",
        "Gift Baskets",
        "Wine Gifts",
        "Rum & Rum Liqueur",
        "Organic Wine",
        "Biodynamic Wine",
        "Blog",
        "Newsletter",
        "Direct Import",
        "Free Shipping Over 799 DKK"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Vegamar (Calles, Valencia)",
      "description": "Vegamar is a winery and gourmet e-commerce platform focused on wines, tastings, wine tourism, and premium food products through a category-driven shopping and booking experience. I worked on presenting collection-led product discovery, winery-visit storytelling, gift-oriented merchandising, and conversion-focused storefront flows designed to help customers explore wines, gourmet packs, tastings, and cellar experiences with clarity and confidence.",
      "tags": [
        "E-Commerce",
        "Winery Store",
        "Wine Shop",
        "Gourmet Retail",
        "Food & Beverage",
        "Wine Tourism",
        "Retail Catalog",
        "Product Discovery"
      ],
      "href": "https://vegamar.es/en",
      "rating": 5,
      "badge": "E-Commerce",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/vegamar.png",
      "stackTags": [
        "E-Commerce Platform",
        "Category-Driven Storefront",
        "Wine Retail UX",
        "Booking-Integrated Experience",
        "Gift-Oriented Merchandising",
        "Conversion-Focused Shopping"
      ],
      "detailTags": [
        "Winery Visits",
        "Wine Tastings",
        "Wine Tourism",
        "Red Wines",
        "White Wines",
        "Cavas",
        "Champagne",
        "Vermouth",
        "Spirits",
        "Gourmet Packs",
        "Gift Ideas",
        "Cheeses",
        "Foie",
        "Olive Oils",
        "Magazine & Recipes"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "The Scent Stories (Mumbai, India)",
      "description": "The Scent Stories is a luxury fragrance e-commerce platform focused on perfume discovery through miniatures, samples, pocket perfumes, testers, and full-size retail packs. I worked on presenting category-led product discovery, trust-focused fragrance storytelling, gift-oriented merchandising, and conversion-focused storefront flows designed to help customers explore designer and niche scents more confidently before committing to full-size purchases.",
      "tags": [
        "E-Commerce",
        "Luxury Fragrances",
        "Perfume Store",
        "Beauty Retail",
        "Product Discovery",
        "Gift Store",
        "Online Store",
        "Retail Catalog"
      ],
      "href": "https://thescentstories.com",
      "rating": 5,
      "badge": "E-Commerce",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/thescentstories.png",
      "stackTags": [
        "E-Commerce Platform",
        "Category-Driven Storefront",
        "Fragrance Discovery UX",
        "Gift-Oriented Merchandising",
        "Beauty Retail Experience",
        "Conversion-Focused Shopping"
      ],
      "detailTags": [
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
      "title": "Showaiter Delights (Bahrain)",
      "description": "Showaiter Delights is a sweets and café e-commerce platform focused on traditional Bahraini treats, snacks, gifts, and catering services through a category-driven shopping experience. I worked on presenting product-led discovery flows, gift and event-oriented merchandising, trust-focused food retail messaging, and conversion-oriented storefront interactions designed to help customers browse sweets, café items, and catering options more easily for everyday orders and special occasions.",
      "tags": [
        "E-Commerce",
        "Food & Beverage",
        "Sweets Store",
        "Cafe Storefront",
        "Gift Store",
        "Catering Services",
        "Retail Catalog",
        "Product Discovery"
      ],
      "href": "https://www.showaiterdelights.com/",
      "rating": 5,
      "badge": "E-Commerce",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/showaiterdelights.png",
      "stackTags": [
        "E-Commerce Platform",
        "Category-Driven Storefront",
        "Food Retail UX",
        "Gift & Catering Merchandising",
        "Cafe Menu Presentation",
        "Conversion-Focused Shopping"
      ],
      "detailTags": [
        "Bahrain Sweets",
        "Chocolate & Nuts",
        "Savory Snack",
        "Coffee & Tea",
        "Jams",
        "Dairy Products",
        "Flavored Water",
        "Pickles & Sauces",
        "Spices",
        "Gifts & Giveaways",
        "Catering & Events",
        "Showaiter Cafe",
        "Free Delivery Above BD 40",
        "Same Day Delivery",
        "Branch List"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Jepc Import",
      "description": "Jepc Import is an automotive and mobility parts e-commerce platform focused on motorcycle tires, bicycle tires, tubes, batteries, and essential riding accessories through a category-driven shopping experience. I worked on presenting product-led discovery flows, performance-focused merchandising, trust-oriented storefront messaging, and conversion-focused retail interactions designed to help customers and distributors browse durable parts and maintenance essentials more efficiently.",
      "tags": [
        "E-Commerce",
        "Automotive Parts",
        "Motorcycle Tires",
        "Bicycle Tires",
        "Batteries",
        "Accessories",
        "Retail Catalog",
        "Product Discovery"
      ],
      "href": "https://ecommerce.jepc-import.com",
      "rating": 5,
      "badge": "E-Commerce",
      "categories": [
        "Web",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/jepcimport.png",
      "stackTags": [
        "E-Commerce Platform",
        "Category-Driven Storefront",
        "Automotive Retail UX",
        "Product-Led Merchandising",
        "Trust-Focused Commerce Flow",
        "Conversion-Focused Shopping"
      ],
      "detailTags": [
        "Motorcycle Tires",
        "Bicycle Tires",
        "Inner Tubes",
        "Motorcycle Batteries",
        "Accessories",
        "Fast Delivery",
        "Free Shipping",
        "Free Returns",
        "24x7 Support",
        "Wishlist",
        "Cart & Checkout",
        "Brands",
        "Offers",
        "Contact Support",
        "Import & Distribution"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Arabian Hunter (Saudi Arabia)",
      "description": "Arabian Hunter is a hunting and outdoor e-commerce platform focused on air rifles, optics, accessories, camping gear, and specialty sporting products through a category-driven shopping experience. I worked on presenting performance-led product discovery, trust-focused storefront messaging, support-driven buying flows, and conversion-oriented retail interactions designed to help customers browse precision gear, outdoor equipment, and after-sales resources more efficiently.",
      "tags": [
        "E-Commerce",
        "Outdoor Gear",
        "Hunting Store",
        "Sporting Goods",
        "Retail Catalog",
        "Product Discovery",
        "Specialty Retail",
        "Online Store"
      ],
      "href": "https://www.arabianhunter.com/",
      "rating": 5,
      "badge": "E-Commerce",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/arabianhunter.png",
      "stackTags": [
        "E-Commerce Platform",
        "Category-Driven Storefront",
        "Outdoor Retail UX",
        "Support-Integrated Shopping",
        "Product-Led Merchandising",
        "Conversion-Focused Shopping"
      ],
      "detailTags": [
        "Air Rifles",
        "Air Pistols",
        "Pellets",
        "Scopes",
        "Binoculars",
        "Knives",
        "Hunting Clothes",
        "Accessories",
        "Spare Parts",
        "Cleaning Kits",
        "Camping Gear",
        "Lighting",
        "Bags and Sheaths",
        "Branches",
        "Free Shipping Over 300 SAR"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Lougher Contemporary",
      "description": "Lougher Contemporary is a contemporary art e-commerce and gallery platform focused on editions, multiples, consignments, and collector-led discovery through a premium digital art-buying experience. I worked on presenting artist-led collection browsing, trust-focused gallery messaging, editorial-driven engagement, and conversion-oriented storefront flows designed to help collectors explore, acquire, and consign contemporary artworks with greater clarity and confidence.",
      "tags": [
        "E-Commerce",
        "Art Gallery",
        "Contemporary Art",
        "Art Marketplace",
        "Luxury Retail",
        "Collector Platform",
        "Online Store",
        "Product Discovery"
      ],
      "href": "https://www.loughercontemporary.com/",
      "rating": 5,
      "badge": "Art Gallery",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/loughercontemporary.png",
      "stackTags": [
        "E-Commerce Platform",
        "Artist-Led Storefront",
        "Premium Art Retail UX",
        "Editorial Content Experience",
        "Collector-Focused Discovery",
        "Conversion-Focused Shopping"
      ],
      "detailTags": [
        "Contemporary Art Editions",
        "Prints & Multiples",
        "Consignments",
        "Primary Market",
        "Editorial",
        "Join Our Community",
        "Collector Mailing List",
        "Publisher Collaborations",
        "Artist Collections",
        "Artsy",
        "Artnet",
        "1stDibs",
        "FAQs",
        "Shipping Policy",
        "Returns Policy"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Nextdoor Agency (Auderghem, Belgium)",
      "description": "Nextdoor Agency is a real estate platform focused on property sales, rentals, valuation, and personalized buyer support through a service-led digital experience. I worked on presenting commune-based property discovery, trust-focused agency messaging, tailored client-support flows, and conversion-oriented real-estate interactions designed to help buyers, renters, and owners navigate transactions with more clarity, guidance, and confidence.",
      "tags": [
        "Real Estate",
        "Property Platform",
        "Real Estate Agency",
        "Property Search",
        "Lead Generation",
        "Rental Platform",
        "Sales Platform",
        "Buyer Support"
      ],
      "href": "https://www.nextdooragency.be/",
      "rating": 5,
      "badge": "Real Estate",
      "categories": [
        "Web",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/nextdooragency.png",
      "stackTags": [
        "Real Estate Website",
        "Commune-Based Property Discovery",
        "Lead Capture UX",
        "Trust-Focused Agency Presentation",
        "Service-Led Conversion Flow",
        "Property Search Experience"
      ],
      "detailTags": [
        "À vendre",
        "À louer",
        "Estimation gratuite",
        "On cherche pour vous",
        "Studio",
        "Maison",
        "Appartement",
        "Terrain",
        "Bureau",
        "Parking",
        "Commerce",
        "Estimation des coûts",
        "Financement",
        "Rénovations",
        "Commune Search"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "IDEAL OF SWEDEN (Stockholm, Sweden)",
      "description": "IDEAL OF SWEDEN is a fashion-tech accessories e-commerce platform focused on stylish phone cases, mobile accessories, and bags through a trend-driven shopping experience. I worked on presenting collection-led product discovery, brand-focused merchandising, fashion-oriented accessory storytelling, and conversion-focused storefront flows designed to help customers explore protective and stylish everyday tech accessories with ease.",
      "tags": [
        "E-Commerce",
        "Tech Accessories",
        "Phone Cases",
        "Mobile Accessories",
        "Fashion Retail",
        "Lifestyle Brand",
        "Bags & Accessories",
        "Product Discovery"
      ],
      "href": "https://idealofsweden.us",
      "rating": 5,
      "badge": "E-Commerce",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/idealofsweden.png",
      "stackTags": [
        "E-Commerce Platform",
        "Category-Driven Storefront",
        "Fashion-Tech Retail UX",
        "Collection-Based Merchandising",
        "Accessory-Led Product Discovery",
        "Conversion-Focused Shopping"
      ],
      "detailTags": [
        "Phone Cases",
        "Bags",
        "Screen Protectors",
        "Phone Rings",
        "Phone Holders",
        "Wristlets",
        "Phone Straps",
        "Card Holders",
        "MagSafe Compatibility",
        "Outlet",
        "New Arrivals",
        "Track Order",
        "FAQ",
        "Returns",
        "Newsletter Signup"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Lark Funding (Montréal, Canada)",
      "description": "Lark Funding is a prop trading and trader-evaluation platform focused on simulated funded accounts, structured challenge models, and payout-driven progression for traders building a performance-based trading career. I worked on presenting program-led product discovery, trader-focused onboarding flows, trust-oriented payout and rules messaging, and conversion-focused platform interactions designed to help users evaluate, qualify, and manage funded-style trading accounts with greater clarity and confidence.",
      "tags": [
        "FinTech",
        "Prop Trading",
        "Trading Platform",
        "Trader Evaluation",
        "Funded Accounts",
        "Financial Services",
        "SaaS Platform",
        "Performance Tracking"
      ],
      "href": "https://larkfunding.com/",
      "rating": 5,
      "badge": "FinTech",
      "categories": [
        "Web",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/larkfunding.png",
      "stackTags": [
        "Trader Evaluation Platform",
        "Challenge-Based Onboarding",
        "Payout Workflow UX",
        "Rules & Dashboard Experience",
        "Trust-Focused FinTech Website",
        "Conversion-Focused Trading Portal"
      ],
      "detailTags": [
        "1-Step Career Evaluation",
        "2-Step Evaluation",
        "3-Step Evaluation",
        "Instant Accounts",
        "cTrader Platform",
        "Simulated Funded Accounts",
        "Free Retry",
        "Dashboard Login",
        "Payout Requests",
        "Riseworks Withdrawals",
        "Weekly Payout Add-On",
        "Forex",
        "Indices",
        "Crypto",
        "Stock CFDs"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Dolinski Group (Lansing, Michigan)",
      "description": "Dolinski Group is a real estate platform focused on probate, estate-related, and inherited property transactions through a service-led and guidance-driven client experience. I worked on presenting trust-focused real estate support, transition-oriented property messaging, and conversion-focused contact flows designed to help executors, trustees, and families navigate estate property sales with more clarity, coordination, and confidence.",
      "tags": [
        "Real Estate",
        "Property Platform",
        "Probate Real Estate",
        "Estate Services",
        "Inherited Property",
        "Lead Generation",
        "Real Estate Advisory",
        "Client Guidance"
      ],
      "href": "https://dolinskigroup.com/",
      "rating": 5,
      "badge": "Real Estate",
      "categories": [
        "Web",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/dolinskigroup.png",
      "stackTags": [
        "Real Estate Website",
        "Service-Led Client UX",
        "Trust-Focused Property Guidance",
        "Probate-Oriented Positioning",
        "Lead Capture Flow",
        "Transition-Focused Messaging"
      ],
      "detailTags": [
        "Probate Real Estate",
        "Estate Property Sales",
        "Inherited Property Support",
        "Executor Guidance",
        "Trustee Support",
        "Property Transition Services",
        "Residential Listings",
        "Contact Form",
        "Phone Support",
        "Featured Listings",
        "Michigan Coverage",
        "Alex Craig",
        "EXIT Realty Home Partners",
        "Lansing Office",
        "Estate Settlement Support"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Purelite Electrical (London, UK)",
      "description": "Purelite Electrical is an emergency electrical services platform focused on rapid-response residential and commercial callouts, EV charger installation, inspection and testing, and lighting solutions through a service-led booking experience. I worked on presenting emergency-first service discovery, trust-focused credentials, conversion-oriented contact flows, and practical service messaging designed to help customers quickly access qualified electrical support across London and surrounding areas.",
      "tags": [
        "Electrical Services",
        "Emergency Electrician",
        "EV Charger Installation",
        "Inspection & Testing",
        "Lighting Installation",
        "B2B Services",
        "Local Services",
        "Lead Generation"
      ],
      "href": "https://pureliteelectrical.com/",
      "rating": 5,
      "badge": "Electrical Services",
      "categories": [
        "Web",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/pureliteelectrical.png",
      "stackTags": [
        "Service Booking Website",
        "Emergency Service UX",
        "Trust-Focused Business Presentation",
        "Credential-Led Conversion Flow",
        "Local Lead-Generation Platform",
        "Service-Led Web Experience"
      ],
      "detailTags": [
        "24/7 Emergency Electricians",
        "Residential Electrical Services",
        "Commercial Electrical Services",
        "Emergency Electrical Work",
        "EV Charger Installation",
        "Electrical Inspection & Testing",
        "EICR",
        "PAT Testing",
        "Lighting Design and Installation",
        "NICEIC Approved",
        "No Call Out Charges",
        "Quick Response",
        "Greater London Coverage",
        "Surrey Coverage",
        "Kent Coverage"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Labor Solution Services",
      "description": "Labor Solution Services is a staffing and facility-services platform focused on workforce support, commercial cleaning, housekeeping, and property service coordination through a service-led booking experience. I worked on presenting quote-driven service discovery, trust-focused operational messaging, and conversion-oriented booking flows designed to help businesses and property owners request staffing, cleaning, and support services more efficiently.",
      "tags": [
        "Staffing Services",
        "Cleaning Services",
        "Facility Services",
        "Housekeeping",
        "Airbnb Services",
        "B2B Services",
        "Local Services",
        "Lead Generation"
      ],
      "href": "https://www.laborsolutionservices.ca/",
      "rating": 5,
      "badge": "Service Platform",
      "categories": [
        "Web",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/laborsolutionservices.png",
      "stackTags": [
        "Service Booking Website",
        "Quote-Driven UX",
        "Staffing & Cleaning Service Flow",
        "Trust-Focused Business Presentation",
        "Lead-Generation Platform",
        "Conversion-Focused Service Website"
      ],
      "detailTags": [
        "Staffing Agency",
        "Cleaning Services",
        "Airbnb Services",
        "Housekeeping Services",
        "Commercial Cleaning",
        "Industrial Cleaning",
        "Construction Clean-Up",
        "Office Cleaning",
        "Apartment Cleaning",
        "Move In / Move Out Cleaning",
        "Window Washing",
        "Request a Free Quote",
        "Book Online Form",
        "Careers",
        "Contact Support"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "A Real Home Away",
      "description": "A Real Home Away is a short-term furnished rental platform focused on helping families and individuals find comfortable temporary housing during relocation, restoration, construction, or extended visits. I worked on presenting property-led stay discovery, trust-focused hospitality messaging, and conversion-oriented availability flows designed to help guests quickly find clean, spacious, fully furnished homes that feel more personal and livable than standard temporary accommodations.",
      "tags": [
        "Hospitality",
        "Short-Term Rentals",
        "Furnished Housing",
        "Corporate Housing",
        "Property Management",
        "Travel Accommodation",
        "Guest Experience",
        "Booking Platform"
      ],
      "href": "https://arealhomeaway.com/",
      "rating": 5,
      "badge": "Hospitality",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/arealhomeaway.png",
      "stackTags": [
        "Hospitality Booking Platform",
        "Property Discovery UX",
        "Availability Search",
        "Trust-Focused Guest Journey",
        "Service-Led Property Presentation",
        "Conversion-Focused Accommodation Website"
      ],
      "detailTags": [
        "Availability Search",
        "Fully Furnished Housing",
        "Property Management",
        "Furniture Package",
        "Corporate Housing",
        "Relocation Stays",
        "Disaster Restoration Housing",
        "Family Temporary Housing",
        "Fenced Backyard",
        "Enclosed Garage",
        "Direct Contact",
        "Guest Reviews",
        "Oklahoma Metro",
        "Tulsa Metro",
        "Dallas-Fort Worth Metro"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Buggy Adventure Dubrovnik (Dubrovnik, Croatia)",
      "description": "Buggy Adventure Dubrovnik is an outdoor adventure booking platform focused on guided off-road buggy tours, panoramic sightseeing, and adrenaline-driven travel experiences around Dubrovnik. I worked on presenting tour-led activity discovery, pricing-based booking flows, trust-focused review content, and conversion-oriented contact interactions designed to help travelers quickly explore available ride options, compare tour plans, and book memorable off-road experiences with ease.",
      "tags": [
        "Travel Platform",
        "Adventure Booking",
        "Tour Booking",
        "Outdoor Experience",
        "Activity Platform",
        "Off-Road Tours",
        "Travel Services",
        "Booking Platform"
      ],
      "href": "https://buggy-dubrovnik.com/",
      "rating": 5,
      "badge": "Travel Platform",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/buggydubrovnik.png",
      "stackTags": [
        "Booking Platform",
        "Tour Discovery UX",
        "Pricing-Led Conversion Flow",
        "Adventure Travel Presentation",
        "Review-Driven Trust Design",
        "Activity Booking Experience"
      ],
      "detailTags": [
        "Guided Buggy Tours",
        "Single Rider Plan",
        "Two-Person Plan",
        "Family 4-Seater Plan",
        "Children's Plans",
        "2-Hour Private Tour",
        "3-Hour Private Tour",
        "Mount Srd Adventure",
        "Panoramic Views",
        "TripAdvisor Reviews",
        "Gallery",
        "Blog",
        "FAQ",
        "Book Adventure",
        "Direct Contact"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Octoro Software Solutions (Kington, England)",
      "description": "Octoro Software Solutions is a bespoke software and app development platform focused on transforming outdated business processes into streamlined, tailored digital solutions. I worked on presenting service-led product positioning, trust-focused client proof, and conversion-oriented contact flows designed to help businesses explore custom applications, CRM systems, payroll tools, and modern web solutions with greater clarity and confidence.",
      "tags": [
        "Software Development",
        "App Development",
        "Custom CRM",
        "Business Automation",
        "Bespoke Software",
        "Web Development",
        "IT Consultancy",
        "Lead Generation"
      ],
      "href": "https://octoro.co.uk/",
      "rating": 5,
      "badge": "Software Services",
      "categories": [
        "Web",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/octoro.png",
      "stackTags": [
        "Bespoke Software Platform",
        "Service-Led Business UX",
        "Trust-Focused Testimonial Design",
        "Custom Solution Positioning",
        "Lead-Generation Website",
        "Conversion-Focused Contact Flow"
      ],
      "detailTags": [
        "Bespoke Software Development",
        "App Development",
        "Custom CRM",
        "Payroll Software",
        "Website Development",
        "WordPress Performance Support",
        "Client Testimonials",
        "Contact Form",
        "Phone Support",
        "Email Support",
        "Facebook",
        "LinkedIn",
        "WhatsApp",
        "About Page",
        "Solutions Page"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Signage Clothing & Crafts (Paradise, Newfoundland, Canada)",
      "description": "Signage Clothing & Crafts is an e-commerce platform focused on African-inspired clothing, handmade crafts, textiles, bags, and home décor products in Canada. I worked on presenting a culture-driven brand story, organizing product collections across fashion and craft categories, and supporting a direct-to-consumer shopping experience with product discovery, testimonials, FAQs, and customer contact flows.",
      "tags": [
        "E-Commerce",
        "African Fashion",
        "Handmade Crafts",
        "Textiles",
        "Home Decor",
        "Accessories",
        "Online Store",
        "Cultural Brand"
      ],
      "href": "https://signagecrafts.ca/",
      "rating": 5,
      "badge": "E-Commerce",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/signagecrafts.png",
      "stackTags": [
        "E-Commerce Storefront",
        "Culture-Driven Brand Website",
        "Product Collection Navigation",
        "Direct-to-Consumer Shopping Flow",
        "Testimonial-Based Trust Design",
        "FAQ and Contact Support UX"
      ],
      "detailTags": [
        "African-Inspired Clothing",
        "Handmade Crafts",
        "Fabric",
        "Accessories",
        "Home Decor",
        "Hand Woven Raffia",
        "Bags",
        "Testimonials",
        "FAQs",
        "Contact Page",
        "Shipping Information",
        "Newsletter Signup",
        "Facebook",
        "Instagram",
        "Pinterest",
        "Shopify"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "2Seasons (Abu Dhabi, UAE)",
      "description": "2Seasons is an e-commerce platform focused on personalized bags, luggage, and lifestyle accessories in the UAE. I worked on presenting a product-led shopping experience built around customization, travel essentials, gifting, and direct customer inquiries, with clear category navigation, brand storytelling, and conversion-focused support flows for retail, franchise, and B2B interest.",
      "tags": [
        "E-Commerce",
        "Personalized Products",
        "Travel Accessories",
        "Luggage",
        "Handbags",
        "Gift Store",
        "Direct-to-Consumer",
        "B2B Inquiries"
      ],
      "href": "https://2seasons.ae/",
      "rating": 5,
      "badge": "E-Commerce",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/2seasons.png",
      "stackTags": [
        "Shopify",
        "Liquid",
        "E-Commerce Storefront",
        "Personalized Product UX",
        "Product Collection Navigation",
        "Travel & Gift Shopping Flow",
        "Brand Storytelling Website",
        "Conversion-Focused Support Flow"
      ],
      "detailTags": [
        "Personalized Bags",
        "Customized Luggage",
        "Weekend Bags",
        "Dress Cover",
        "Cosmetic Bags",
        "Hand Bags",
        "Travel Luggage",
        "Hats & Beach",
        "Socks Gifts",
        "Perfumes",
        "WhatsApp Support",
        "Instagram",
        "Contact Form",
        "Franchise Inquiries",
        "B2B Inquiries",
        "Shipping Policy",
        "Blog",
        "Newsletter Signup"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "One8 (Dubai, United Arab Emirates)",
      "description": "One8 is a Dubai-based vintage Arabian streetwear e-commerce platform focused on Gulf-inspired apparel and accessories. I worked on presenting a culture-led fashion brand experience, organizing product collections across tees, trucker hats, and sale items, and supporting a direct-to-consumer shopping flow with strong brand storytelling, collection-led merchandising, and contact-driven customer support.",
      "tags": [
        "E-Commerce",
        "Streetwear",
        "Fashion Brand",
        "Apparel Store",
        "T-Shirts",
        "Trucker Hats",
        "Gulf Culture",
        "Shopify Store"
      ],
      "href": "https://www.one8.co/",
      "rating": 5,
      "badge": "Streetwear E-Commerce",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/one8.png",
      "stackTags": [
        "E-Commerce Storefront",
        "Culture-Led Fashion Branding",
        "Collection-Driven Merchandising",
        "Direct-to-Consumer Shopping Flow",
        "Brand Storytelling Website",
        "Shopify Commerce Platform"
      ],
      "detailTags": [
        "Vintage Arabian Streetwear",
        "Dubai Streetwear",
        "T-Shirts",
        "Trucker Hats",
        "Snapbacks",
        "Salalah Surf Club",
        "Camel Racing Club",
        "Sale Collection",
        "Product Catalog",
        "Shopping Cart",
        "Contact Form",
        "Instagram",
        "Al Seef Boutique",
        "Dubai Store Location",
        "Shopify"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Naturance (Pakistan)",
      "description": "Naturance is a health-focused e-commerce platform centered on oats blends, roasted nuts and seed mixes, cinnamon, and wellness-oriented food bundles in Pakistan. I worked on presenting a clean product-led shopping experience, highlighting ingredient transparency, educational content, and conversion-focused support flows that help customers explore simple daily nutrition products with confidence.",
      "tags": [
        "E-Commerce",
        "Health Foods",
        "Oats Blends",
        "Seed Mixes",
        "Cinnamon Products",
        "Wellness Brand",
        "Direct-to-Consumer",
        "Nutrition Content"
      ],
      "href": "https://naturance.shop/",
      "rating": 5,
      "badge": "Health Food E-Commerce",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/naturance.png",
      "stackTags": [
        "E-Commerce Storefront",
        "Health-Focused Brand Website",
        "Product Collection Navigation",
        "Ingredient Transparency UX",
        "Conversion-Focused Support Flow",
        "Content-Driven Product Education"
      ],
      "detailTags": [
        "Oats with Nuts",
        "Roasted Mix Seeds",
        "Organic Seeds",
        "Cinnamon Sticks",
        "Combo Bundles",
        "Ingredient Transparency",
        "FAQs",
        "Recipes & Blogs",
        "Contact Form",
        "Email Support",
        "Instagram Support",
        "WhatsApp Support",
        "Newsletter Signup",
        "Free Shipping Threshold",
        "Pakistan Storefront"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Sueno Tattoo (Silver Spring, Maryland, USA)",
      "description": "Sueno Tattoo is a custom tattoo studio platform focused on original tattoo design, cover-ups, and professional aftercare support in Silver Spring, Maryland. I worked on presenting a service-led studio experience, highlighting artist credibility, visual portfolio work, client reviews, consultation-based conversion flows, and specialty offerings that make it easier for customers to explore custom tattoo services with confidence.",
      "tags": [
        "Tattoo Studio",
        "Custom Tattoos",
        "Cover-Ups",
        "Fine Line Tattoos",
        "Realism Tattoos",
        "Black & Grey",
        "Lead Generation",
        "Portfolio Showcase"
      ],
      "href": "https://www.suenotattoo.com/",
      "rating": 5,
      "badge": "Tattoo Studio",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/sueno-tattoo.png",
      "stackTags": [
        "Service-Led Studio Website",
        "Artist Portfolio Presentation",
        "Consultation-Focused Booking Flow",
        "Trust-Focused Review Design",
        "Aftercare Support UX",
        "Conversion-Oriented Local Business Website"
      ],
      "detailTags": [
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
      "title": "CRAYDL (Scottsdale, Arizona, USA)",
      "description": "CRAYDL is a virtual design and construction platform focused on reducing rework and improving coordination for custom luxury home projects. I worked on presenting a builder-first service experience, highlighting digital twin workflows, BIM coordination, visualization tools, and consultation-driven conversion flows that help builders, homeowners, developers, and design teams move into construction with greater clarity and confidence.",
      "tags": [
        "Virtual Design Construction",
        "Architectural Design",
        "BIM Coordination",
        "Digital Twin",
        "Luxury Homes",
        "3D Visualization",
        "VR Walkthroughs",
        "Pre-Construction"
      ],
      "href": "https://www.craydl.com/",
      "rating": 5,
      "badge": "Architecture & VDC",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/craydl.png",
      "stackTags": [
        "Builder-First Service Platform",
        "Digital Twin Workflow Presentation",
        "BIM Coordination Website",
        "Preconstruction Consultation Flow",
        "3D & VR Visualization UX",
        "Case-Study-Driven Trust Design"
      ],
      "detailTags": [
        "Virtual Design Construction",
        "Custom Luxury Homes",
        "Pre-Construction Programming",
        "Digital Twin",
        "BIM Coordination",
        "Clash Detection",
        "LiDAR Scanning",
        "Scan to BIM",
        "Production Documentation",
        "Interior Design Documentation",
        "3D Visualization",
        "VR Walkthroughs",
        "Virtual Tours",
        "Case Studies",
        "FAQs",
        "Articles",
        "Builders",
        "Homeowners",
        "Developers",
        "Owners Representative",
        "Interior Designers",
        "Architects",
        "Contact Form",
        "Phone Support",
        "Email Support",
        "YouTube",
        "Instagram",
        "Facebook"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Top Music Studio (Sandy, Utah, USA)",
      "description": "Top Music Studio is a music education platform focused on private piano instruction, early childhood group classes, and teacher support resources in Sandy, Utah. I worked on presenting a service-led education experience, highlighting lesson programs, student development pathways, teacher-focused materials, and inquiry-driven contact flows that help families and music educators explore classes, studio policies, and training opportunities with clarity.",
      "tags": [
        "Music Education",
        "Piano Lessons",
        "Kids Music Classes",
        "Teacher Training",
        "Private Lessons",
        "Group Classes",
        "Lead Generation",
        "Educational Website"
      ],
      "href": "https://www.topmusicstudios.com/",
      "rating": 5,
      "badge": "Music Education",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/top-music-studio.png",
      "stackTags": [
        "Education Service Website",
        "Lesson Program Presentation",
        "Teacher Resource Platform",
        "Inquiry-Focused Contact Flow",
        "Curriculum & Policy Content UX",
        "Newsletter and Content Website"
      ],
      "detailTags": [
        "Private Music Lessons",
        "Piano Lessons",
        "Kids Group Classes",
        "TOP Kids Music",
        "Teacher Certification",
        "Lesson Calendar",
        "Studio Policy",
        "Tuition Information",
        "Registration Form",
        "Contact Form",
        "Newsletter Signup",
        "Blog",
        "Gallery",
        "Email Support",
        "Phone Support",
        "Instagram",
        "Facebook",
        "X",
        "LinkedIn"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Onley Visuals (Pleasanton, California, USA)",
      "description": "Onley Visuals is a real estate media platform focused on helping agents, homeowners, and property managers market properties through photography, video, 3D tours, and aerial content. I worked on presenting a service-led media brand, highlighting portfolio-driven proof, structured package pricing, and conversion-focused booking flows that make it easier for clients to order visual marketing services for residential and commercial listings.",
      "tags": [
        "Real Estate Photography",
        "Videography",
        "Matterport 3D Tours",
        "Aerial Photography",
        "Property Marketing",
        "Commercial Photography",
        "Lead Generation",
        "Booking Platform"
      ],
      "href": "https://www.onleyvisuals.com/",
      "rating": 5,
      "badge": "Real Estate Media",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/onley-visuals.png",
      "stackTags": [
        "Service-Led Media Website",
        "Real Estate Marketing Platform",
        "Portfolio-Driven Presentation",
        "Package-Based Pricing UX",
        "Conversion-Focused Booking Flow",
        "Property Showcase Website"
      ],
      "detailTags": [
        "Interior/Exterior Photography",
        "Matterport 3D Virtual Tours",
        "Cinematic Video Tours",
        "Aerial Photo & Video",
        "Commercial/Architectural",
        "Custom Property Websites",
        "2D Floor Plans",
        "Virtual Twilight",
        "Twilight Photography",
        "Virtual Staging",
        "Residential Portfolio",
        "Commercial Portfolio",
        "Online Booking",
        "Plans & Pricing",
        "24-Hour Turnaround",
        "Facebook",
        "Instagram",
        "Justin"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Bosco Monte (Ljubljana, Slovenia)",
      "description": "Bosco Monte is an extra virgin olive oil e-commerce platform focused on premium olive oil products and gift sets connected to an olive plantation in Istria. I worked on presenting a product-led brand experience, highlighting cultivation quality, production transparency, international awards, and a clean direct-to-consumer shopping flow that helps customers explore olive oil bottles, gift packaging, and curated gift boxes with confidence.",
      "tags": [
        "E-Commerce",
        "Olive Oil",
        "Extra Virgin Olive Oil",
        "Gourmet Foods",
        "Gift Boxes",
        "Direct-to-Consumer",
        "Award-Winning Product",
        "Premium Food Brand"
      ],
      "href": "https://boscomonte.si/",
      "rating": 5,
      "badge": "Olive Oil E-Commerce",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/bosco-monte.png",
      "stackTags": [
        "E-Commerce Storefront",
        "Product-Led Brand Website",
        "Production Transparency UX",
        "Gift Box Shopping Flow",
        "Award-Driven Trust Positioning",
        "Direct-to-Consumer Food Commerce"
      ],
      "detailTags": [
        "Extra Virgin Olive Oil",
        "Cold Pressing",
        "Hand Harvesting",
        "Istria Olive Plantation",
        "Novigrad Croatia",
        "Gift Packaging",
        "Gift Boxes",
        "Production Story",
        "Usage Guide",
        "International Awards",
        "OLIVE JAPAN",
        "NYIOOC",
        "BEST IN CLASS 2023",
        "Shopping Cart",
        "Shipping & Returns",
        "Newsletter Signup",
        "Contact Email",
        "Ljubljana Store"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Siani (Sunshine Coast, Queensland, Australia)",
      "description": "Siani is a holistic skin health and wellness e-commerce platform focused on Australian-made natural skincare and wellness products. I worked on presenting a product-led wellness brand experience, highlighting science-backed formulation, ingredient transparency, and native botanical positioning, while supporting a direct-to-consumer shopping flow that helps customers explore skincare and holistic wellness products with confidence.",
      "tags": [
        "E-Commerce",
        "Skincare",
        "Wellness Products",
        "Australian Botanicals",
        "Holistic Health",
        "Direct-to-Consumer",
        "Ingredient Transparency",
        "Science-Backed Formulation"
      ],
      "href": "https://siani.com.au/",
      "rating": 5,
      "badge": "Skincare E-Commerce",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/siani.png",
      "stackTags": [
        "E-Commerce Storefront",
        "Wellness Brand Website",
        "Product-Led Skincare UX",
        "Ingredient Transparency Positioning",
        "Science-Backed Brand Messaging",
        "Direct-to-Consumer Shopping Flow"
      ],
      "detailTags": [
        "Holistic Skin Health",
        "Natural Organic Skincare",
        "Wellness Tools",
        "Australian-Made Products",
        "Australian Native Botanicals",
        "External + Internal Care",
        "Product Pages",
        "Shop All Products",
        "Standard Shipping",
        "Express Shipping",
        "Free Shipping Threshold",
        "Email Support",
        "Phone Support",
        "Sunshine Coast QLD",
        "TGA Compliance"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Look Who's Outdoors (Dallas, Texas, USA)",
      "description": "Look Who's Outdoors is an outdoor community and commerce platform built around event discovery, host-led experiences, and a multivendor marketplace for gear and merchandise. I worked on presenting a mobile-first product experience that combines community interaction, event participation, seller storefronts, and product discovery into a single platform designed for outdoor enthusiasts, hosts, and vendors.",
      "tags": [
        "Mobile App",
        "Outdoor Community",
        "Event Platform",
        "Marketplace",
        "Multivendor Commerce",
        "Social Networking",
        "Merchandise",
        "iOS & Android"
      ],
      "href": "https://lookwhosoutdoorsshop.com/",
      "rating": 5,
      "badge": "Outdoor Events App",
      "categories": [
        "Mobile",
        "Web"
      ],
      "image": "/assets/projects/look-whos-outdoors.png",
      "stackTags": [
        "Mobile-First Platform",
        "Event Discovery Experience",
        "Multivendor Marketplace UX",
        "Community-Driven Social Features",
        "Host Profile System",
        "Cross-Platform App Promotion"
      ],
      "detailTags": [
        "Outdoor Events",
        "Event Creation",
        "Event Booking",
        "Multivendor Marketplace",
        "Vendor Storefronts",
        "Host Profiles",
        "Interactive Forums",
        "Merchandise Discovery",
        "Outdoor Apparel",
        "Email Signup",
        "Social Login",
        "iPhone App",
        "Android App",
        "LOOK WHO'S OUTDOORS LLC",
        "Dallas Texas"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "AZ Living Spaces (Lahore, Pakistan)",
      "description": "AZ Living Spaces is a furniture and interiors platform focused on bespoke home and office furniture solutions in Lahore. I worked on presenting a product-and-service-led brand experience, highlighting furniture collections, interior projects, catalog-driven browsing, customization options, and inquiry-focused support flows that help customers explore tailored residential and workplace solutions with confidence.",
      "tags": [
        "Furniture Store",
        "Interior Design",
        "Home Furniture",
        "Office Furniture",
        "Bespoke Furniture",
        "E-Commerce",
        "Customization",
        "Lead Generation"
      ],
      "href": "https://az-livingspaces.com/",
      "rating": 5,
      "badge": "Furniture & Interiors",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/az-living-spaces.png",
      "stackTags": [
        "Furniture E-Commerce Platform",
        "Interiors Service Website",
        "Catalog-Driven Product Navigation",
        "Customization-Focused Shopping UX",
        "Project Showcase Presentation",
        "WhatsApp Conversion Flow"
      ],
      "detailTags": [
        "Home Furniture",
        "Office Furniture",
        "Bed Sets",
        "Dining Tables",
        "Sofa Sets",
        "Office Tables",
        "Office Chairs",
        "Work Stations",
        "Interior Projects",
        "Catalogues",
        "Custom Furniture Orders",
        "WhatsApp Ordering",
        "Free Shipping in Lahore",
        "Installation Service",
        "Johar Town Lahore",
        "DHA Lahore",
        "Facebook",
        "Instagram",
        "YouTube"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Peptana",
      "description": "Peptana is a web platform focused on research-grade peptides with third-party verification as a core trust signal. I worked on presenting a science-led brand experience, emphasizing product credibility, quality-focused messaging, and a clean landing-page structure designed to communicate trust and clarity around research-oriented peptide offerings.",
      "tags": [
        "Research Peptides",
        "Biotech Brand",
        "Scientific Product Website",
        "Third-Party Verification",
        "Trust-Focused Branding",
        "Web Platform"
      ],
      "href": "https://pure-research-companion.lovable.app/",
      "rating": 5,
      "badge": "Research Peptides",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/peptana.png",
      "stackTags": [
        "Scientific Brand Website",
        "Trust-Focused Verification Messaging",
        "Landing Page Experience",
        "Quality-Centered Product Positioning",
        "Research-Oriented Brand Presentation",
        "Clean Conversion-Focused Layout"
      ],
      "detailTags": [
        "Peptana",
        "Research-Grade Peptides",
        "Third-Party Verified",
        "Science-Led Branding",
        "Trust Messaging",
        "Landing Page"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Ceremony Coffee Roasters (Maryland, USA)",
      "description": "Ceremony Coffee Roasters is a specialty coffee e-commerce and café platform focused on roasted coffee, subscriptions, wholesale partnerships, education, and multi-location retail experiences. I worked on presenting a product-and-service-led brand experience, highlighting seasonal coffees, subscription commerce, wholesale program value, café discovery, and educational offerings through a clean shopping and location-driven user journey.",
      "tags": [
        "Coffee Roaster",
        "E-Commerce",
        "Subscriptions",
        "Wholesale Coffee",
        "Cafe Brand",
        "Specialty Coffee",
        "Classes & Events",
        "Retail Locations"
      ],
      "href": "https://ceremonycoffee.com/",
      "rating": 5,
      "badge": "Coffee E-Commerce",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/ceremony-coffee.png",
      "stackTags": [
        "E-Commerce Storefront",
        "Subscription Commerce UX",
        "Multi-Location Cafe Website",
        "Wholesale Program Presentation",
        "Education & Events Platform",
        "Product-Led Brand Experience"
      ],
      "detailTags": [
        "Single Origin Coffee",
        "Blend Coffee",
        "Espresso",
        "Decaf",
        "Instant Coffee",
        "Coffee Subscriptions",
        "Gift Subscriptions",
        "Wholesale Program",
        "Cold Brew",
        "Gear",
        "Gift Cards",
        "Order Ahead",
        "Classes & Events",
        "Brewing Guides",
        "Baltimore Locations",
        "Annapolis Locations",
        "Bethesda Location",
        "Free Shipping Over $40"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Dogpatch Labs (Dublin, Ireland)",
      "description": "Dogpatch Labs is a startup hub and innovation platform focused on coworking, community building, mentorship, accelerator programmes, and corporate innovation in Dublin. I worked on presenting a founder-first ecosystem experience, highlighting flexible memberships, events, mentor access, national startup programmes, and join-driven conversion flows that help startups, freelancers, investors, and corporate partners engage with Ireland’s tech community.",
      "tags": [
        "Startup Hub",
        "Coworking Space",
        "Corporate Innovation",
        "Accelerator Programmes",
        "Mentorship",
        "Community Events",
        "Flexible Workspace",
        "Tech Ecosystem"
      ],
      "href": "https://dogpatchlabs.com/",
      "rating": 5,
      "badge": "Startup & Innovation Hub",
      "categories": [
        "Web",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/dogpatch-labs.png",
      "stackTags": [
        "Startup Ecosystem Platform",
        "Coworking Membership UX",
        "Community & Events Website",
        "Mentorship & Accelerator Presentation",
        "Corporate Innovation Service Flow",
        "Join-Focused Conversion Design"
      ],
      "detailTags": [
        "Hotdesking",
        "Dedicated Desks",
        "Private Offices",
        "Community Events",
        "Mentorship",
        "Members' Job Board",
        "NDRC",
        "Founders Programme",
        "2050accelerator",
        "Corporate Innovation",
        "Diversity & Inclusion",
        "Newsletter Signup",
        "CHQ Building",
        "Dublin Digital Docklands",
        "Google for Startups Network"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "L'AMOTION (Frankfurt am Main, Germany)",
      "description": "L'AMOTION is a jewelry e-commerce platform focused on emotionally expressive rings, necklaces, bracelets, and other accessories designed around personal messages and symbolic meaning. I worked on presenting a product-led brand experience, highlighting message-driven jewelry concepts, zodiac collections, material transparency, and a direct-to-consumer shopping flow that helps customers explore statement pieces, gifting options, and everyday accessories with confidence.",
      "tags": [
        "E-Commerce",
        "Jewelry Brand",
        "Fashion Accessories",
        "Rings",
        "Necklaces",
        "Bracelets",
        "Message Jewelry",
        "Direct-to-Consumer"
      ],
      "href": "https://lamotion.com/",
      "rating": 5,
      "badge": "Jewelry E-Commerce",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/lamotion.png",
      "stackTags": [
        "E-Commerce Storefront",
        "Emotion-Led Brand Website",
        "Message-Driven Product Positioning",
        "Collection-Based Shopping UX",
        "Material Transparency Content",
        "Direct-to-Consumer Jewelry Flow"
      ],
      "detailTags": [
        "Ring Sets",
        "Message Rings",
        "Necklaces",
        "Earrings",
        "Bracelets",
        "Anklets",
        "Piercings",
        "Men's Jewelry",
        "Zodiac Jewelry",
        "316L Stainless Steel",
        "Hypoallergenic Positioning",
        "Care Guide",
        "Size Guide",
        "Order Tracking",
        "Contact Form",
        "Klarna",
        "PayPal",
        "European Shipping"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Clive Westcott Photography (Blandford Forum, Dorset, England)",
      "description": "Clive Westcott Photography is a Dorset-based photography platform focused on weddings, portraits, family sessions, and specialist shoots across the South West. I worked on presenting a service-led personal brand experience, highlighting broad photography offerings, local trust, portfolio-driven storytelling, and direct inquiry flows that help individuals, couples, and families book sessions with confidence.",
      "tags": [
        "Photography",
        "Wedding Photography",
        "Portrait Photography",
        "Family Photography",
        "Headshots",
        "Boudoir Photography",
        "Pet Photography",
        "Lead Generation"
      ],
      "href": "https://www.clivewestcottphotography.co.uk/",
      "rating": 5,
      "badge": "Photography Services",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/clive-westcott-photography.png",
      "stackTags": [
        "Service-Led Personal Brand Website",
        "Photography Portfolio Presentation",
        "Local Service Area UX",
        "Direct Inquiry Contact Flow",
        "Review-Driven Trust Design",
        "Multi-Service Booking Website"
      ],
      "detailTags": [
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
      "title": "Cruise Insurance Quotes (Manly, New South Wales, Australia)",
      "description": "Cruise Insurance Quotes is an Australian cruise travel insurance platform focused on helping travellers compare quotes and buy cover for domestic and international cruise itineraries. I worked on presenting a service-led insurance experience, highlighting destination-based quote paths, provider comparisons, cruise travel education, and inquiry-focused support flows that help customers explore policy options with greater clarity and confidence.",
      "tags": [
        "Travel Insurance",
        "Cruise Insurance",
        "Insurance Quotes",
        "Quote Comparison",
        "Travel Cover",
        "Lead Generation",
        "Insurance Services",
        "Cruise Travel"
      ],
      "href": "https://www.cruiseinsurancequotes.com.au/",
      "rating": 5,
      "badge": "Insurance Services",
      "categories": [
        "Web",
        "Desktop/Enterprise Software"
      ],
      "image": "/assets/projects/cruise-insurance-quotes.png",
      "stackTags": [
        "Insurance Quote Platform",
        "Service-Led Comparison Website",
        "Destination-Based Quote Navigation",
        "Provider Comparison UX",
        "Inquiry-Focused Contact Flow",
        "Content-Driven Trust Positioning"
      ],
      "detailTags": [
        "Cruise Insurance Quotes",
        "Australia Cruise Cover",
        "South Pacific Cruise Cover",
        "USA & Hawaii Cruise Cover",
        "Caribbean Cruise Cover",
        "Europe & Scandinavia Cruise Cover",
        "GO Insurance",
        "Cover-More",
        "Online Quote Flow",
        "Online Purchase Flow",
        "Cruise Travel News",
        "Cruising Blog",
        "Australian Cruise Association Member",
        "Phone Support",
        "Contact Form",
        "Facebook",
        "Twitter",
        "Instagram"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "ORIGINALIS",
      "description": "ORIGINALIS is a contemporary art gallery platform focused on showcasing and selling original artwork from both emerging and established artists. I worked on presenting a clean gallery-led discovery experience, highlighting artist visibility, original-only positioning, and a curated browsing flow that helps collectors explore standout contemporary works with clarity and confidence.",
      "tags": [
        "Art Gallery",
        "Contemporary Art",
        "Original Artwork",
        "Artist Showcase",
        "Online Gallery",
        "Curated Art Platform",
        "Art Discovery",
        "Art Sales"
      ],
      "href": "https://originalisart.com/",
      "rating": 5,
      "badge": "Contemporary Art Gallery",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/originalis.png",
      "stackTags": [
        "Online Art Gallery",
        "Curated Artwork Discovery",
        "Artist Showcase Platform",
        "Original-Only Brand Positioning",
        "Gallery-Led Browsing UX",
        "Contemporary Art Presentation"
      ],
      "detailTags": [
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
      "title": "B10Value (Tuchom, Poland)",
      "description": "B10Value is an industrial engineering and compliance platform focused on functional safety, machinery safety, certification support, and reliability analysis for manufacturers, importers, and distributors across Europe. I worked on presenting a service-led technical consultancy experience, highlighting regulatory readiness, safety engineering expertise, and consultation-driven contact flows that help industrial clients navigate product compliance, machine safety, and risk-focused technical assessments with greater clarity and confidence.",
      "tags": [
        "Functional Safety",
        "Machinery Safety",
        "Product Certification",
        "Reliability Analysis",
        "Industrial Engineering",
        "ISO 27001",
        "Compliance Consulting",
        "Safety Audits"
      ],
      "href": "https://b10value.eu/",
      "rating": 5,
      "badge": "Functional Safety",
      "categories": [
        "Web",
        "Security/QA"
      ],
      "image": "/assets/projects/b10value.png",
      "stackTags": [
        "Industrial Consultancy Website",
        "Compliance-Focused Service Platform",
        "Technical Service Navigation",
        "Safety Engineering Positioning",
        "Consultation-Driven Contact Flow",
        "Bilingual Corporate Website"
      ],
      "detailTags": [
        "Functional Safety",
        "Machinery Safety",
        "CNC Machine Safety",
        "Product Certification",
        "EU Directives Compliance",
        "Reliability Analysis",
        "Safety Related Measurements",
        "ISO/IEC 27001 Preparation",
        "Crane Inspection",
        "Lifting Equipment Inspection",
        "Industrial Process Modeling",
        "Warehouse Process Modeling",
        "HAZOP",
        "FTA",
        "PHA",
        "FMEDA",
        "Contact Form",
        "Europe-Wide Services"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Lulus (California, USA)",
      "description": "Lulus is a fashion e-commerce platform focused on women’s clothing, shoes, accessories, and occasion-driven shopping experiences. I worked on presenting a product-led retail experience, highlighting category-based browsing, event-specific collections, loyalty features, bridal support, and conversion-focused customer service flows that help shoppers find styles for everyday wear and milestone occasions with confidence.",
      "tags": [
        "E-Commerce",
        "Fashion Retail",
        "Women's Clothing",
        "Occasion Wear",
        "Dresses",
        "Shoes",
        "Accessories",
        "Direct-to-Consumer"
      ],
      "href": "https://www.lulus.com/",
      "rating": 5,
      "badge": "Fashion E-Commerce",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/lulus.png",
      "stackTags": [
        "E-Commerce Storefront",
        "Occasion-Based Shopping UX",
        "Category-Driven Product Navigation",
        "Loyalty & Rewards Experience",
        "Bridal Support Flow",
        "Conversion-Focused Customer Service"
      ],
      "detailTags": [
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
        "Mobile App",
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
        "E-Commerce",
        "Fashion Retail",
        "Women's Fashion",
        "Men's Fashion",
        "Teen Fashion",
        "Kids Fashion",
        "Home Products",
        "Loyalty Program"
      ],
      "href": "https://www.mango.com/",
      "rating": 5,
      "badge": "Fashion E-Commerce",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/mango.png",
      "stackTags": [
        "Multi-Category Fashion Storefront",
        "Omnichannel Retail Experience",
        "Collection-Based Product Navigation",
        "Loyalty Program UX",
        "Store Locator Integration",
        "Promotion & Newsletter Flow"
      ],
      "detailTags": [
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
      "title": "Ljosland Optikk (Larvik, Norway)",
      "description": "Ljosland Optikk is an independent optician and eyewear retail platform focused on premium glasses, sunglasses, contact lenses, and eye care services in Larvik, Norway. I worked on presenting a service-led optical brand experience, highlighting eye exam booking, exclusive designer collections, contact lens services, and trust-focused store information that helps customers explore vision care and eyewear options with confidence.",
      "tags": [
        "Optician",
        "Eyewear Store",
        "Glasses",
        "Sunglasses",
        "Contact Lenses",
        "Eye Care",
        "Designer Eyewear",
        "Local Business"
      ],
      "href": "https://www.ljosland-optikk.no/",
      "rating": 5,
      "badge": "Optical Services",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/ljosland-optikk.png",
      "stackTags": [
        "Service-Led Retail Website",
        "Optical Storefront UX",
        "Eye Exam Booking Flow",
        "Designer Collection Presentation",
        "Trust-Focused Local Business Design",
        "Contact Lens Service Experience"
      ],
      "detailTags": [
        "Glasses",
        "Sunglasses",
        "Contact Lenses",
        "Eye Exam Booking",
        "Eye Health Clinic",
        "Designer Eyewear",
        "Exclusive Collections",
        "Dior",
        "Cartier",
        "Gucci",
        "Bottega Veneta",
        "David Beckham",
        "Face a Face",
        "C-Optikk",
        "Privilegium Program",
        "Phone Support",
        "Email Support",
        "Larvik Store"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Vagle Optikk (Sandnes, Norway)",
      "description": "Vagle Optikk is an independent optical retail and eye care platform focused on eye exams, glasses, contact lenses, and specialty vision products in Sandnes, Norway. I worked on presenting a service-led optician experience, highlighting eye health services, product-category navigation, trust-focused local business information, and appointment-driven contact flows that help customers explore vision care and eyewear solutions with confidence.",
      "tags": [
        "Optician",
        "Eyewear Store",
        "Eye Exams",
        "Glasses",
        "Contact Lenses",
        "Children's Glasses",
        "Safety Glasses",
        "Local Business"
      ],
      "href": "https://www.vagle-optikk.no/",
      "rating": 5,
      "badge": "Optical Services",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/vagle-optikk.png",
      "stackTags": [
        "Service-Led Retail Website",
        "Optical Storefront UX",
        "Appointment Booking Flow",
        "Trust-Focused Local Business Design",
        "Product Category Navigation",
        "Eye Health Service Presentation"
      ],
      "detailTags": [
        "Eye Exams",
        "Children's Glasses",
        "Computer Glasses",
        "Contact Lenses",
        "Safety Glasses",
        "Loupe Glasses",
        "Binoculars",
        "Online Lens Store",
        "Monthly Lens Subscription",
        "Installment Payment",
        "Privilegium Program",
        "Authorized Opticians",
        "André Vagle",
        "Mette Vika",
        "Opening Hours",
        "Phone Support",
        "Email Support",
        "Sandnes Store"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Optiker G Krogh (Sandvika & Oslo, Norway)",
      "description": "Optiker G Krogh is a family-owned optical retail and eye care platform focused on eyewear, contact lenses, specialist vision services, and eye health across multiple locations in Norway. I worked on presenting a service-led optician experience, highlighting eye exam booking, specialist care offerings, premium eyewear categories, and trust-focused customer benefits that help customers explore vision care and eyewear solutions with confidence.",
      "tags": [
        "Optician",
        "Eyewear Store",
        "Eye Care",
        "Eye Exams",
        "Contact Lenses",
        "Designer Eyewear",
        "Specialist Vision Services",
        "Local Business"
      ],
      "href": "https://www.optikergkrogh.no/",
      "rating": 5,
      "badge": "Optical Services",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/optiker-g-krogh.png",
      "stackTags": [
        "Service-Led Retail Website",
        "Multi-Location Optician UX",
        "Eye Exam Booking Flow",
        "Specialist Eye Health Presentation",
        "Trust-Focused Customer Benefits Design",
        "Premium Eyewear Category Navigation"
      ],
      "detailTags": [
        "Eye Exams",
        "Eye Health Clinic",
        "Dry Eyes",
        "Functional Vision Assessment",
        "Children & Vision",
        "Sunglasses",
        "Frames",
        "Spectacle Lenses",
        "Contact Lenses",
        "Computer Glasses",
        "Special Lenses",
        "Smart Glasses",
        "Loupes",
        "Sport & Vision",
        "Binocular Glasses",
        "Safety Glasses",
        "Filter Glasses",
        "Workshop",
        "Glasses Insurance",
        "Lifetime Glasses Service",
        "Installment Payment",
        "Student Discount",
        "Sandvika",
        "Nesbru",
        "Oslobukta",
        "Aker Brygge"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Havblikk Optikk (Ulsteinvik, Norway)",
      "description": "Havblikk Optikk is an independent optical retail and eye care platform focused on eye exams, contact lenses, glasses, sunglasses, and specialist vision support in Ulsteinvik, Norway. I worked on presenting a service-led optician experience, highlighting eye health services, product discovery, trust-focused local business information, and appointment-driven contact flows that help customers explore vision care and eyewear solutions with confidence.",
      "tags": [
        "Optician",
        "Eyewear Store",
        "Eye Exams",
        "Glasses",
        "Sunglasses",
        "Contact Lenses",
        "Dry Eye Care",
        "Local Business"
      ],
      "href": "https://www.havblikk-optikk.no/",
      "rating": 5,
      "badge": "Optical Services",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/havblikk-optikk.png",
      "stackTags": [
        "Service-Led Retail Website",
        "Optical Storefront UX",
        "Appointment Booking Flow",
        "Trust-Focused Local Business Design",
        "Eye Health Service Presentation",
        "Workshop & Product Navigation"
      ],
      "detailTags": [
        "Eye Exams",
        "Contact Lenses",
        "Lens Checkups",
        "Dry Eye Consultation",
        "IPL Treatment",
        "Vision Training",
        "Glasses",
        "Sunglasses",
        "Workshop Repairs",
        "Formsliping of Lenses",
        "Children & Vision",
        "Adult Vision",
        "Senior Eye Health",
        "C-Optikk",
        "Berit Roppen",
        "Tordis Nerem Lydersen",
        "Geir Lydersen",
        "Facebook",
        "Instagram",
        "Ulsteinvik Store"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "NyttSyn (Stavanger, Norway)",
      "description": "NyttSyn is an optician and vision care platform focused on holistic visual health, functional optometry, and rehabilitation services in Stavanger, Norway. I worked on presenting a service-led care experience, highlighting advanced vision evaluation, vision training, neuro-optometric rehabilitation, and patient-focused booking and contact flows that help children and adults explore eye health and vision-function support with confidence.",
      "tags": [
        "Optician",
        "Vision Care",
        "Functional Optometry",
        "Vision Training",
        "Neuro-Optometric Rehabilitation",
        "Dry Eye Care",
        "Contact Lenses",
        "Local Business"
      ],
      "href": "https://www.nyttsyn.no/",
      "rating": 5,
      "badge": "Vision Care",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/nyttsyn.png",
      "stackTags": [
        "Service-Led Healthcare Website",
        "Appointment Booking Flow",
        "Holistic Vision Care UX",
        "Functional Optometry Presentation",
        "Trust-Focused Local Business Design",
        "Patient Education Website"
      ],
      "detailTags": [
        "Vision Training",
        "Vision-Related Learning Difficulties",
        "Neuro-Optometric Rehabilitation",
        "Amblyopia",
        "Strabismus",
        "Dry Eyes",
        "AMD",
        "Glasses",
        "Contact Lenses",
        "Children's Vision",
        "Behavioral Optometry",
        "Pediatric Optometry",
        "Orthoptics",
        "Online Booking",
        "Reviews",
        "FAQs",
        "Phone Support",
        "Email Support",
        "Nikola Opland Savić",
        "Stavanger Clinic"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Optikkhuset (Grimstad, Norway)",
      "description": "Optikkhuset is an independent optical retail and eye care platform focused on eye exams, premium eyewear, contact lenses, and specialist dry-eye services in Grimstad, Norway. I worked on presenting a service-led optician experience, highlighting appointment booking, handcrafted eyewear fitting, eye health services, and trust-focused local business information that helps customers explore vision care and eyewear solutions with confidence.",
      "tags": [
        "Optician",
        "Eyewear Store",
        "Eye Exams",
        "Contact Lenses",
        "Dry Eye Care",
        "Children's Glasses",
        "Designer Eyewear",
        "Local Business"
      ],
      "href": "https://optikkhuset.no/",
      "rating": 5,
      "badge": "Optical Services",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/optikkhuset.png",
      "stackTags": [
        "Service-Led Retail Website",
        "Optical Storefront UX",
        "Appointment Booking Flow",
        "Premium Eyewear Presentation",
        "Trust-Focused Local Business Design",
        "Eye Health Service Experience"
      ],
      "detailTags": [
        "Eye Exams",
        "Digital Retinal Imaging",
        "Retina Scanning",
        "Corneal & Pressure Measurement",
        "Visual Field Screening",
        "Dry Eye Evaluation",
        "Dry Eye Treatment",
        "LLLT Mask Treatment",
        "AMD Treatment",
        "Contact Lenses",
        "Lens Checkups",
        "Children's Glasses",
        "Student Discount",
        "Workshop Lens Grinding",
        "OPTIKEREN MIN App",
        "Moscot",
        "Masunaga",
        "Gucci",
        "Dior",
        "Oakley",
        "Ray-Ban",
        "Grimstad Store"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Bøler Synssenter (Oslo, Norway)",
      "description": "Bøler Synssenter is a local optical retail and eye care platform focused on eye exams, contact lens services, children’s vision support, and eyewear solutions in Oslo. I worked on presenting a service-led optician experience, highlighting appointment-driven care, trust-focused local business information, product and pricing clarity, and customer support flows that help customers explore vision care and eyewear options with confidence.",
      "tags": [
        "Optician",
        "Eyewear Store",
        "Eye Exams",
        "Contact Lenses",
        "Children's Vision",
        "Eye Care",
        "Designer Eyewear",
        "Local Business"
      ],
      "href": "https://www.bolersynssenter.no/",
      "rating": 5,
      "badge": "Optical Services",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/boler-synssenter.png",
      "stackTags": [
        "Service-Led Retail Website",
        "Optical Storefront UX",
        "Appointment Booking Flow",
        "Trust-Focused Local Business Design",
        "Product & Pricing Presentation",
        "Eye Health Content Website"
      ],
      "detailTags": [
        "Synstest",
        "Samsyn for Barn",
        "Kontaktlinsetilpasning",
        "Førerkortattest",
        "Linseabonnement",
        "Synskonto",
        "Progressive Glasses",
        "Single-Vision Glasses",
        "Package Pricing",
        "Eye Health Articles",
        "Contact Form",
        "Phone Support",
        "Email Support",
        "Bøler Senter",
        "Oslo Store",
        "Nine",
        "Carolina Herrera",
        "Maui Jim",
        "Gucci",
        "Morel",
        "Ørgreen"
      ],
      "developmentDate": "2025"
    },

    {
      "title": "FluxBeam Token Creator",
      "description": "FluxBeam Token Creator is a Solana-based web tool for creating SPL tokens and Token Extensions through a wallet-connected workflow. I worked on presenting a utility-led crypto product experience, highlighting token setup, metadata creation, extension-based configuration, and an action-oriented creation flow that helps users launch Solana tokens with a cleaner self-serve process.",
      "tags": [
        "Blockchain",
        "Crypto Tools",
        "Solana",
        "Token Creator",
        "SPL Tokens",
        "Token Extensions",
        "Web App",
        "Wallet Integration"
      ],
      "href": "https://fluxbeam.xyz/token-creator",
      "rating": 5,
      "badge": "Crypto Tool",
      "categories": [
        "Web",
        "Blockchain/Crypto"
      ],
      "image": "/assets/projects/fluxbeam-token-creator.png",
      "stackTags": [
        "Solana Token Creation Tool",
        "Wallet-Connected Web App",
        "Self-Serve Crypto Utility",
        "Metadata Creation Workflow",
        "Token Extension Configuration",
        "Action-Oriented Product UX"
      ],
      "detailTags": [
        "FluxTools",
        "V1 Token Creation",
        "V2 Token Creation",
        "SPL Token",
        "Token Extensions",
        "Wallet Connection",
        "Token Metadata",
        "Image Upload",
        "Token Name",
        "Token Symbol",
        "Token Description",
        "Token Supply",
        "Decimals",
        "Approve Transaction",
        "Pool Creation",
        "Token Locker",
        "Token Manager",
        "Fee Manager",
        "Swap API",
        "Pool API",
        "Solana"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Betthrob",
      "description": "Betthrob is a web platform focused on online sports betting and casino gaming. I worked on presenting a utility-led betting experience, highlighting sportsbook access, casino navigation, and a streamlined user journey designed around quick entry into gaming and wagering sections.",
      "tags": [
        "Sports Betting",
        "Online Casino",
        "Gambling Platform",
        "Betting Website",
        "Casino Games",
        "Sportsbook",
        "Web Platform"
      ],
      "href": "https://betthrob.com/",
      "rating": 5,
      "badge": "Sportsbook & Casino",
      "categories": [
        "Web"
      ],
      "image": "/assets/projects/betthrob.png",
      "stackTags": [
        "Betting Platform",
        "Sportsbook UX",
        "Casino Navigation",
        "Gaming-Focused Web Experience",
        "Utility-Led Landing Flow",
        "Action-Oriented Product Design"
      ],
      "detailTags": [
        "Online Gambling Platform",
        "Sports Betting",
        "Casino Games",
        "Sports Section",
        "Casino Section",
        "Web Platform"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Dexlab",
      "description": "Dexlab is a Solana-based token creation and trading platform focused on helping users mint, launch, manage, and trade tokens through a no-code web experience. I worked on presenting a utility-led crypto product experience, highlighting token creation, liquidity and swap tools, Telegram-based actions, and developer-facing APIs that help creators and traders move from token setup to market activity with a streamlined workflow.",
      "tags": [
        "Blockchain",
        "Solana",
        "Token Creation",
        "Crypto Trading",
        "DEX",
        "Liquidity Pools",
        "Developer API",
        "Web App"
      ],
      "href": "https://www.dexlab.space/",
      "rating": 5,
      "badge": "Solana Token Platform",
      "categories": [
        "Web",
        "Blockchain/Crypto"
      ],
      "image": "/assets/projects/dexlab.png",
      "stackTags": [
        "Solana Token Platform",
        "No-Code Token Creation UX",
        "Swap & Liquidity Interface",
        "Telegram Bot Integration",
        "Developer API Platform",
        "Utility-Led Crypto Product Design"
      ],
      "detailTags": [
        "DEXLAB Factory",
        "Token Factory",
        "Swap / Pool",
        "Telegram Bot",
        "API",
        "SPL Token Creation",
        "Token Management",
        "Liquidity Pools",
        "LP Pool",
        "Token & Swap APIs",
        "Factory Bot",
        "OpenBook Market ID",
        "No Coding Required",
        "Minted Over 200,000 Tokens",
        "Solana Meme Creators"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Hattrick247",
      "description": "Hattrick247 is an online betting and casino platform focused on sportsbook access, in-play wagering, casino games, and provider-led gaming sections. I worked on presenting a utility-led betting experience, highlighting quick entry into sports, live betting, casino content, and game-provider sections through a streamlined action-oriented user journey.",
      "tags": [
        "Sports Betting",
        "Betting Exchange",
        "Online Casino",
        "In-Play Betting",
        "Casino Games",
        "Sportsbook",
        "Gaming Platform",
        "Web Platform"
      ],
      "href": "https://hattrick247.com/",
      "rating": 5,
      "badge": "Sportsbook & Casino",
      "categories": [
        "Web"
      ],
      "image": "/assets/projects/hattrick247.png",
      "stackTags": [
        "Betting Platform",
        "Sportsbook UX",
        "In-Play Betting Navigation",
        "Casino Section Architecture",
        "Provider-Based Game Navigation",
        "Action-Oriented Product Design"
      ],
      "detailTags": [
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
      "title": "Electro Skatewear Theme Demo",
      "description": "Electro Skatewear Theme Demo is kept in the portfolio as a design and UX reference rather than presented as shipped client work. I use it to study stronger layout structure, content hierarchy, and reusable interface ideas that can inform future implementations.",
      "image": "/assets/projects/electro.png",
      "href": "https://themes.shopify.com/themes/electro/presets/skatewear?surface_detail=clothing&surface_inter_position=5&surface_intra_position=11&surface_type=industry",
      "tags": [
        "Reference",
        "Theme",
        "E-commerce",
        "Portfolio"
      ],
      "categories": [
        "Themes",
        "E-commerce",
        "Business"
      ],
      "stackTags": [
        "Reference",
        "Web Storefront",
        "Responsive UI"
      ],
      "detailTags": [
        "Reference",
        "Theme",
        "E-commerce",
        "Portfolio",
        "Web Storefront",
        "Responsive UI",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Dec 2024",
      "badge": "Theme",
      "rating": 5,
      "entryType": "theme",
      "recommended": true,
      "overview": "This entry is a curated reference from themes.shopify.com, used to study category navigation, merchandising hierarchy, and conversion-focused product pages. I use it as design direction when shaping similar portfolio work, especially where clean structure and reusable patterns matter.",
      "contribution": "I did not build this site as client work. I saved it as a recommended reference to analyze storefront patterns, product page structure, and shopping flow inspiration before translating those ideas into my own implementations.",
      "details": [
        "Reference type: recommended theme/demo entry, not shipped project work.",
        "Why it is useful: strong category navigation, merchandising hierarchy, and conversion-focused product pages.",
        "How I use it: to benchmark storefront patterns, product page structure, and shopping flow inspiration in future builds."
      ]
    },
    {
      "title": "Go Ape (United Kingdom)",
      "description": "Go Ape is an outdoor adventure platform focused on high ropes, zip lines, forest activities, and group experiences across multiple UK locations. I worked on presenting an activity-led brand experience, highlighting adventure discovery, location-based booking, school and group offerings, and conversion-focused journey paths that help families, thrill seekers, and teams find and book outdoor experiences with confidence.",
      "tags": [
        "Outdoor Adventure",
        "High Ropes",
        "Zip Lines",
        "Family Activities",
        "Group Bookings",
        "School Trips",
        "Activity Booking",
        "Multi-Location Brand"
      ],
      "href": "https://goape.co.uk/",
      "rating": 5,
      "badge": "Outdoor Adventure",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/go-ape.png",
      "stackTags": [
        "Adventure Booking Platform",
        "Location-Based Experience Discovery",
        "Activity-Led Service Website",
        "Group & School Booking UX",
        "Multi-Location Brand Navigation",
        "Conversion-Focused Booking Flow"
      ],
      "detailTags": [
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
    {
      "title": "Flip Out (United Kingdom)",
      "description": "Flip Out is a multi-location indoor adventure park platform focused on trampoline attractions, family entertainment, parties, and event-driven bookings across the UK. I worked on presenting an activity-led leisure brand experience, highlighting attraction discovery, park-location browsing, party and event journeys, and conversion-focused booking flows that help families, groups, and casual visitors find and book adventure experiences with confidence.",
      "tags": [
        "Adventure Parks",
        "Trampoline Parks",
        "Family Entertainment",
        "Indoor Activities",
        "Parties & Events",
        "Multi-Location Brand",
        "Activity Booking",
        "Leisure Platform"
      ],
      "href": "https://www.flipout.co.uk/",
      "rating": 5,
      "badge": "Adventure Parks",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/flip-out.png",
      "stackTags": [
        "Multi-Location Leisure Platform",
        "Activity-Led Booking UX",
        "Attraction Discovery Website",
        "Party & Event Booking Flow",
        "Location-Based User Journey",
        "Family Entertainment Brand Experience"
      ],
      "detailTags": [
        "Indoor Adventure Parks",
        "Trampolines",
        "Ninja Tag",
        "Inflatables",
        "Bumper Cars",
        "Mini Golf",
        "Stunt Zone",
        "Soft Play",
        "Slides",
        "Ninja Wipeout",
        "Birthday Parties",
        "Events",
        "NHS Benefits",
        "30 UK Parks",
        "6 Million Visitors Per Year",
        "Australia Origin 2012",
        "UK Adventure Format Since 2015",
        "Facebook",
        "LinkedIn",
        "Instagram",
        "TikTok"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Interpret (Global)",
      "description": "Interpret is a global consumer insights and research platform focused on understanding how people engage with play, media, technology, and entertainment. I worked on presenting a research-led brand experience, highlighting sector expertise, custom and syndicated insight offerings, advanced UX and behavioral research capabilities, and trust-focused service flows that help brands make smarter product, content, and market decisions.",
      "tags": [
        "Consumer Insights",
        "Market Research",
        "UX Research",
        "Quantitative Research",
        "Qualitative Research",
        "Strategic Consulting",
        "Gaming Research",
        "Media Analytics"
      ],
      "href": "https://interpret.la/",
      "rating": 5,
      "badge": "Consumer Insights",
      "categories": [
        "Web",
        "AI/Data"
      ],
      "image": "/assets/projects/interpret.png",
      "stackTags": [
        "Research-Led Corporate Website",
        "Consumer Insights Platform",
        "Sector-Focused Expertise Presentation",
        "Syndicated & Bespoke Services Positioning",
        "Global Multi-Office Brand Experience",
        "Trust-Focused B2B Lead Flow"
      ],
      "detailTags": [
        "Gaming",
        "Entertainment",
        "Consumer Tech",
        "Sports",
        "Social Media",
        "Toys",
        "UX Research",
        "Quantitative Research",
        "Qualitative Research",
        "Strategic Consulting",
        "New Media Measure",
        "Good Gamer Group",
        "Culver City Lab",
        "Dallas Lab",
        "Global Offices",
        "LinkedIn",
        "Facebook",
        "X"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Social Coffee Roasters (Richmond Hill, Ontario, Canada)",
      "description": "Social Coffee Roasters is a coffee and tea e-commerce platform focused on fresh-roasted coffee, loose-leaf tea, and brewing essentials in Canada. I worked on presenting a product-led brand experience, highlighting signature blends, single-origin coffees, tea collections, brewing education, and wholesale support through a clean direct-to-consumer shopping flow.",
      "tags": [
        "E-Commerce",
        "Coffee Roaster",
        "Tea Store",
        "Fresh-Roasted Coffee",
        "Loose Leaf Tea",
        "Brewing Essentials",
        "Wholesale Coffee",
        "Direct-to-Consumer"
      ],
      "href": "https://socialcoffee.com/",
      "rating": 5,
      "badge": "Coffee & Tea E-Commerce",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/social-coffee.png",
      "stackTags": [
        "E-Commerce Storefront",
        "Coffee Roaster Brand Website",
        "Tea & Essentials Product Navigation",
        "Wholesale Support Flow",
        "Education-Driven Product Experience",
        "Direct-to-Consumer Shopping UX"
      ],
      "detailTags": [
        "Signature Blends",
        "Single Origin Coffee",
        "Decaf Collection",
        "Reserve Coffee",
        "Black Tea",
        "Chai Tea",
        "Fusion Tea",
        "Green Tea",
        "Oolong Tea",
        "White Tea",
        "Alternative Milk",
        "Brew Gear",
        "Grinders",
        "Apparels & Wares",
        "Coffee Education",
        "Wholesale Inquiries",
        "Newsletter Subscription",
        "Free Canada Shipping Over $40",
        "Phone Support",
        "Email Support",
        "Instagram",
        "Facebook",
        "Richmond Hill Roastery"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "Collezione Elio (Australia)",
      "description": "Collezione Elio is an Australian menswear platform focused on made-to-measure business attire, bespoke shirting, and personalized tailoring services. I worked on presenting a service-led fashion experience, highlighting custom suits, shirts, accessories, and a convenience-driven client journey built around personal consultations, fabric selection, measurements, and trust-focused testimonial content.",
      "tags": [
        "Menswear",
        "Made to Measure",
        "Bespoke Shirts",
        "Tailoring",
        "Business Attire",
        "Accessories",
        "Personal Styling",
        "Lead Generation"
      ],
      "href": "http://elioclothing.com/",
      "rating": 5,
      "badge": "Menswear Tailoring",
      "categories": [
        "Web",
        "Design/3D/Multimedia"
      ],
      "image": "/assets/projects/collezione-elio.png",
      "stackTags": [
        "Service-Led Menswear Website",
        "Made-to-Measure Tailoring UX",
        "Personal Consultation Flow",
        "Trust-Focused Testimonial Design",
        "Product & Accessory Catalog",
        "Convenience-Driven Client Journey"
      ],
      "detailTags": [
        "Made to Measure Suits",
        "Made to Measure Shirts",
        "Bespoke Shirts",
        "Off the Rack Suits",
        "Off the Rack Shirts",
        "Ties",
        "Belts",
        "Pocket Hankies",
        "Gift Vouchers",
        "Personal Tailoring Service",
        "Fabric Selection",
        "Measurement Service",
        "Client Testimonials",
        "Mobile Contact",
        "Australia",
        "Sydney History",
        "Bronte Boutique",
        "Sydney CBD Flagship"
      ],
      "developmentDate": "2025"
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
