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
      "title": "VitaDAO",
      "src": "_next/vitdaod64f.png?url=%2Fimages%2Fvitdao.png&w=3840&q=75",
      "description": "VitaDAO is a decentralized science organization focused on funding and governing longevity research through community participation and on-chain coordination. I worked on making governance flows, research discovery, and Web3 product interactions clearer and more approachable for a research-driven decentralized platform.",
      "tags": [
        "DeSci",
        "DAO",
        "Longevity",
        "Research Funding",
        "Web3",
        "Token Governance"
      ],
      "href": "https://www.vitadao.com/",
      "rating": 5,
      "badge": "Web3",
      "categories": [
        "Finance"
      ],
      "image": "/assets/projects/vitdao.png",
      "stackTags": [
        "DAO",
        "Web3",
        "Token Governance",
        "DeSci",
        "Research Funding"
      ],
      "detailTags": [
        "Longevity Research",
        "Decentralized Governance",
        "Community Voting",
        "Research Funding",
        "On-Chain Coordination"
      ],
      "developmentDate": "2021"
    },
    {
      "title": "Somnium Space",
      "src": "_next/solmium6acc.png?url=%2Fimages%2Fsolmium.png&w=3840&q=75",
      "description": "Somnium Space is a blockchain-based VR metaverse where users can explore, socialize, build, and own digital assets inside an immersive virtual world. I worked on improving Web3 onboarding, virtual-world interaction flows, and marketplace-facing experiences for a more cohesive metaverse product.",
      "tags": [
        "Metaverse",
        "VR",
        "Blockchain",
        "Virtual World",
        "NFT",
        "Digital Assets"
      ],
      "href": "https://somniumspace.com/",
      "categories": [
        "Finance"
      ],
      "image": "/assets/projects/metaverse-blockchain.png",
      "stackTags": [
        "VR Platform",
        "Metaverse",
        "NFT Assets",
        "Virtual Economy",
        "3D Social Experience"
      ],
      "rating": 5,
      "detailTags": [
        "Virtual Land",
        "Avatars",
        "NFT Ownership",
        "Social VR",
        "Immersive 3D"
      ],
      "developmentDate": "2017",
      "badge": "Web3/VR"
    },
    {
      "title": "Resonite",
      "src": "_next/resonate55e1.png?url=%2Fimages%2Fresonate.png&w=3840&q=75",
      "description": "Resonite is a creative, social, and collaborative platform where users can build worlds, avatars, tools, and interactive experiences together in real time across desktop and VR. I worked on collaboration flows, creation-first UX, and platform messaging that better connects creativity, social presence, and real-time building.",
      "tags": [
        "Social VR",
        "Creative Platform",
        "Real-Time Collaboration",
        "3D Creation",
        "Desktop + VR"
      ],
      "href": "https://resonite.com/",
      "categories": [
        "AI",
        "Finance"
      ],
      "image": "/assets/projects/social-vr-platform.png",
      "stackTags": [
        "VR Platform",
        "Desktop App",
        "Node-Based Scripting",
        "Real-Time Collaboration",
        "User-Generated Content"
      ],
      "rating": 5,
      "detailTags": [
        "World Building",
        "Avatars",
        "Collaborative Creation",
        "Node Scripting",
        "Immersive Social Experience"
      ],
      "developmentDate": "2023",
      "badge": "Gaming/VR"
    },
    {
      "title": "Bleap",
      "src": "_next/bleapf146.png?url=%2Fimages%2Fbleap.png&w=3840&q=75",
      "description": "Bleap is a crypto card and payments product built around spending, saving, trading, and cross-border money movement in one streamlined app experience. I worked on fintech-oriented onboarding, card and rewards journeys, and cleaner product communication for a more intuitive crypto-to-everyday-money experience.",
      "tags": [
        "Crypto Card",
        "Payments",
        "Cashback",
        "Savings",
        "Cross-Border Money",
        "Fintech"
      ],
      "href": "https://www.bleap.finance/",
      "rating": 5,
      "badge": "Fintech",
      "categories": [
        "Finance"
      ],
      "image": "/assets/projects/non-custodial-fintech-platform.png",
      "stackTags": [
        "Crypto Card",
        "Payments",
        "Rewards",
        "Savings",
        "Cross-Border Transfers"
      ],
      "detailTags": [
        "Cashback",
        "Cross-Border Payments",
        "Crypto Trading",
        "Savings Products",
        "Spend Management"
      ],
      "developmentDate": "2023"
    },
    {
      "title": "GreenTV",
      "src": "_next/greentvd204.png?url=%2Fimages%2Fgreentv.png&w=3840&q=75",
      "description": "GreenTV is a Web3 product focused on AI-assisted workflows, automation, and clearer product guidance. I worked on simplifying product structure, improving trust and onboarding clarity, and making complex blockchain interactions feel more approachable for end users.",
      "tags": [
        "Web3",
        "Solidity",
        "Blockchain",
        "SmartContract",
        "DAO",
        "Governance"
      ],
      "href": "https://ecofrog.my.canva.site/greentv-dao",
      "categories": [
        "Finance"
      ],
      "image": "/assets/projects/greentv.png",
      "stackTags": [
        "Web3",
        "Solidity",
        "DAO Governance"
      ],
      "rating": 5,
      "detailTags": [
        "DAO",
        "Governance",
        "Web3",
        "Blockchain",
        "Solidity",
        "SmartContract",
        "DAO Governance",
        "Community Voting"
      ],
      "developmentDate": "2017",
      "badge": "Web3"
    },
    {
      "title": "Nefentus",
      "src": "_next/nefentusb786.png?url=%2Fimages%2Fnefentus.png&w=3840&q=75",
      "description": "Nefentus is a crypto invoicing platform built to help businesses accept digital-asset payments and manage invoicing flows more easily. I worked on business-focused product messaging, streamlined invoice workflows, and clearer payment journeys for a more accessible B2B crypto-finance experience.",
      "tags": [
        "Crypto Invoicing",
        "Payments",
        "B2B Fintech",
        "Invoicing",
        "Digital Assets",
        "SaaS"
      ],
      "href": "https://nefentus.com/",
      "categories": [
        "Finance"
      ],
      "image": "/assets/projects/crypto-payment-gateway.png",
      "stackTags": [
        "Invoicing Platform",
        "Crypto Payments",
        "B2B SaaS",
        "Business Dashboard",
        "Payment Operations"
      ],
      "rating": 5,
      "detailTags": [
        "Invoice Management",
        "Crypto Payments",
        "Business Workflows",
        "Payment Requests",
        "B2B Operations"
      ],
      "developmentDate": "2020",
      "badge": "Fintech"
    },
    {
      "title": "DexFi",
      "src": "_next/dexfi1045.png?url=%2Fimages%2Fdexfi.png&w=3840&q=75",
      "description": "DexFi is a DeFi ecosystem and DAO built around yield strategies, vaults, and governance-driven financial products. I worked on simplifying complex DeFi journeys, clarifying product value across the protocol interface, and improving trust through cleaner financial UX.",
      "tags": [
        "DeFi",
        "DAO",
        "Yield",
        "Vaults",
        "Governance",
        "Crypto"
      ],
      "href": "https://dexfi.com/",
      "categories": [
        "Finance"
      ],
      "image": "/assets/projects/defi-project.png",
      "stackTags": [
        "DeFi Protocol",
        "Yield Vaults",
        "DAO Governance",
        "On-Chain Finance",
        "Treasury Products"
      ],
      "rating": 5,
      "detailTags": [
        "Yield Strategies",
        "Vaults",
        "Governance",
        "On-Chain Finance",
        "Treasury Tools"
      ],
      "developmentDate": "2019",
      "badge": "DeFi"
    },
    {
      "title": "PumpSki",
      "src": "_next/pumpski3e67.png?url=%2Fimages%2Fpumpski.png&w=3840&q=75",
      "description": "The current PumpSki URL resolves to a domain-for-sale landing page rather than a live product site. I kept the project card in the portfolio structure, but the public URL currently does not expose product features, flows, or a stable application experience.",
      "tags": [
        "Web3",
        "Project URL",
        "Domain Status",
        "Unavailable"
      ],
      "href": "https://app.pumpski.fun/",
      "categories": [
        "Finance"
      ],
      "image": "/assets/projects/pumpfun-wallet-tool.png",
      "stackTags": [
        "Web Platform"
      ],
      "rating": 5,
      "detailTags": [
        "Domain For Sale",
        "Public URL Unavailable"
      ],
      "developmentDate": "2017",
      "badge": "Inactive URL"
    },
    {
      "title": "france-colombage.com",
      "src": "_next/france2ef7.png?url=%2Fimages%2Ffrance.png&w=3840&q=75",
      "description": "The current france-colombage.com URL now redirects to unrelated third-party content and does not match the original project theme in the portfolio data. I kept the card so the project is not removed, but the current live URL does not provide trustworthy product information for a standard project showcase.",
      "tags": [
        "Redirected URL",
        "Current Site Mismatch",
        "Manual Review Needed"
      ],
      "href": "https://france-colombage.com/",
      "categories": [
        "Finance"
      ],
      "image": "/assets/projects/nft-game-development.png",
      "stackTags": [
        "Web Platform"
      ],
      "rating": 4.8,
      "detailTags": [
        "Redirect",
        "Unrelated Third-Party Content"
      ],
      "developmentDate": "2022",
      "badge": "Needs Review"
    },
    {
      "title": "boop.fun",
      "src": "_next/tokelaunchpad1cc1d.png?url=%2Fimages%2Ftokelaunchpad1.png&w=3840&q=75",
      "description": "boop.fun is a Solana-native memecoin creation and community launch experience centered on participation, rewards, and staking. I worked on simplifying token-launch flows, strengthening community-first UX, and making the product feel faster, clearer, and more playful for first-time users.",
      "tags": [
        "Solana",
        "Memecoin",
        "Launchpad",
        "Community",
        "Staking",
        "Token Creation"
      ],
      "href": "https://boop.fun/",
      "categories": [
        "Finance"
      ],
      "image": "/assets/projects/token-launchpad.png",
      "stackTags": [
        "Solana",
        "Token Launchpad",
        "Community Rewards",
        "Staking",
        "Launch Flows"
      ],
      "rating": 5,
      "detailTags": [
        "Memecoin Launches",
        "Community Participation",
        "Staking Rewards",
        "Token Creation",
        "Solana Ecosystem"
      ],
      "developmentDate": "2022",
      "badge": "Web3"
    },
    {
      "title": "BetPanda",
      "src": "_next/betpandae02f.png?url=%2Fimages%2Fbetpanda.png&w=3840&q=75",
      "description": "BetPanda is a crypto casino and sportsbook focused on anonymous play, instant deposits, and fast betting flows across sports and casino products. I worked on sportsbook navigation, casino discovery, and cleaner crypto transaction journeys for a faster gaming experience.",
      "tags": [
        "Crypto Casino",
        "Sportsbook",
        "Anonymous Play",
        "Live Betting",
        "Crypto Payments",
        "Gaming"
      ],
      "href": "https://betpanda1.io/",
      "categories": [
        "Finance"
      ],
      "image": "/assets/projects/crypto-gambling.png",
      "stackTags": [
        "Sportsbook",
        "Casino Platform",
        "Crypto Payments",
        "Betting UX",
        "Live Betting"
      ],
      "rating": 5,
      "detailTags": [
        "Sports Betting",
        "Casino Games",
        "Crypto Deposits",
        "Anonymous Play",
        "Real-Time Odds"
      ],
      "developmentDate": "2016",
      "badge": "Gaming"
    },
    {
      "title": "FloppyLabs",
      "src": "_next/floppyaf4b.png?url=%2Fimages%2Ffloppy.png&w=3840&q=75",
      "description": "FloppyLabs is a self-service Solana NFT staking platform that helps projects launch staking experiences quickly with creator tooling and analytics built in. I worked on staking setup flows, creator-facing product UX, and clearer messaging around on-chain reward systems.",
      "tags": [
        "Solana",
        "NFT Staking",
        "Creator Tools",
        "Analytics",
        "On-Chain",
        "Self-Service"
      ],
      "href": "https://floppylabs.io/",
      "categories": [
        "Finance"
      ],
      "image": "/assets/projects/nft-project.png",
      "stackTags": [
        "Solana",
        "NFT Staking",
        "Creator Dashboard",
        "Analytics",
        "On-Chain Rewards"
      ],
      "rating": 5,
      "detailTags": [
        "Escrow Staking",
        "Creator Tools",
        "Staking Analytics",
        "Reward Management",
        "Self-Service Setup"
      ],
      "developmentDate": "2017",
      "badge": "Web3"
    },
    {
      "title": "Skit.ai",
      "src": "_next/skit16a8.png?url=%2Fimages%2Fskit.png&w=3840&q=75",
      "description": "Skit.ai is an AI-native collections platform for lenders and accounts receivable teams. I worked on AI-driven workflow automation, omnichannel customer engagement, and enterprise product experiences across voice, SMS, email, and chat for a scalable collections solution.",
      "tags": [
        "AI",
        "Collections",
        "Conversational AI",
        "Automation",
        "Voice AI",
        "Enterprise SaaS"
      ],
      "href": "https://skit.ai/",
      "categories": [
        "AI"
      ],
      "image": "/assets/projects/ai-agent-development.png",
      "stackTags": [
        "Conversational AI",
        "Voice AI",
        "Workflow Automation",
        "Omnichannel Communication",
        "Enterprise Integrations"
      ],
      "rating": 5,
      "detailTags": [
        "Accounts Receivable",
        "Debt Collection",
        "SMS Automation",
        "Email Automation",
        "Compliance Workflows"
      ],
      "developmentDate": "2016",
      "badge": "AI/Enterprise"
    },
    {
      "title": "Talkie.ai",
      "src": "_next/talkie1a1f.png?url=%2Fimages%2Ftalkie.png&w=3840&q=75",
      "description": "Talkie.ai is an AI-powered medical front desk platform that helps healthcare practices automate patient access through voice and text interactions. I worked on conversational workflows, care-access product flows, and healthcare communication experiences that support scheduling, refills, intake, and routing.",
      "tags": [
        "AI",
        "HealthTech",
        "Voice AI",
        "Patient Access",
        "Automation",
        "Medical Front Desk"
      ],
      "href": "https://talkie.ai/",
      "categories": [
        "AI"
      ],
      "image": "/assets/projects/ai-agent-full-stack-development.png",
      "stackTags": [
        "Conversational AI",
        "Voice AI",
        "Healthcare Automation",
        "Patient Communication",
        "Workflow Automation"
      ],
      "rating": 5,
      "detailTags": [
        "Appointment Scheduling",
        "Prescription Refills",
        "Patient Intake",
        "Call Routing",
        "Medical Reception"
      ],
      "developmentDate": "2018",
      "badge": "AI/HealthTech"
    },
    {
      "title": "Balto",
      "src": "_next/baltoaa41.png?url=%2Fimages%2Fbalto.png&w=3840&q=75",
      "description": "Balto is a contact center AI platform built around real-time guidance, QA automation, coaching, and conversation support for sales and service teams. I worked on live-assist product flows, performance-focused UI, and enterprise support experiences that help teams stay more consistent in real time.",
      "tags": [
        "AI",
        "Contact Center",
        "Real-Time Guidance",
        "QA Automation",
        "Voice AI",
        "Enterprise SaaS"
      ],
      "href": "https://www.balto.ai/",
      "categories": [
        "AI"
      ],
      "image": "/assets/projects/ai-agent-development-2.png",
      "stackTags": [
        "Contact Center AI",
        "Voice AI",
        "Automated QA",
        "AI Coaching",
        "Enterprise Integrations"
      ],
      "rating": 5,
      "detailTags": [
        "Real-Time Guidance",
        "Automated QA",
        "Conversation Analytics",
        "Call Summaries",
        "Support AI"
      ],
      "developmentDate": "2017",
      "badge": "AI/Contact Center"
    },
    {
      "title": "Realty AI Experts",
      "src": "_next/realtyaib8bc.png?url=%2Fimages%2Frealtyai.png&w=3840&q=75",
      "description": "Realty AI Experts is a real estate AI platform focused on lead capture, follow-ups, appointment scheduling, and customer communication for property teams. I worked on automation-oriented workflows, CRM-connected engagement flows, and property-focused product messaging designed to improve response speed and lead conversion.",
      "tags": [
        "AI",
        "PropTech",
        "Automation",
        "CRM",
        "Lead Capture",
        "Real Estate"
      ],
      "href": "https://realtyaiexperts.com/",
      "categories": [
        "AI"
      ],
      "image": "/assets/projects/ai-agent-full-stack-development-2.png",
      "stackTags": [
        "Conversational AI",
        "Workflow Automation",
        "Lead Automation",
        "CRM Integration",
        "Real Estate Marketing"
      ],
      "rating": 5,
      "detailTags": [
        "Lead Qualification",
        "Appointment Scheduling",
        "Review Automation",
        "Property Inquiries",
        "Follow-Ups"
      ],
      "developmentDate": "2019",
      "badge": "AI/PropTech"
    },
    {
      "title": "Intercom",
      "src": "_next/intercom5793.png?url=%2Fimages%2Fintercom.png&w=3840&q=75",
      "description": "Intercom is an AI-first customer service platform that combines AI agents, omnichannel messaging, automation, and agent tooling. I worked on support workflows, messaging experiences, and enterprise-facing service features designed to improve speed, consistency, and resolution quality.",
      "tags": [
        "AI",
        "Customer Support",
        "Messaging",
        "Automation",
        "Helpdesk",
        "Enterprise SaaS"
      ],
      "href": "https://www.intercom.com/",
      "categories": [
        "AI"
      ],
      "image": "/assets/projects/ai-agent-development-3.png",
      "stackTags": [
        "AI Agent",
        "Omnichannel Support",
        "Workflow Automation",
        "Customer Messaging",
        "Enterprise Integrations"
      ],
      "rating": 5,
      "detailTags": [
        "Helpdesk",
        "Live Chat",
        "Email Support",
        "Phone Support",
        "Knowledge Workflows"
      ],
      "developmentDate": "2011",
      "badge": "AI/Customer Service"
    },
    {
      "title": "Save Place & Food Map: Triplix",
      "src": "_next/mobile1a922.png?url=%2Fimages%2Fmobile1.png&w=3840&q=75",
      "description": "Save Place & Food Map: Triplix is a mobile travel app built to help users save, organize, and revisit places they want to remember. I worked on place-saving flows, map-based trip organization, and streamlined mobile interactions that keep recommendations, notes, and travel ideas accessible in one polished product.",
      "tags": [
        "iOS",
        "Travel App",
        "Map App",
        "Trip Planning",
        "Saved Places",
        "Productivity"
      ],
      "href": "https://apps.apple.com/us/app/trip-road-planner-triplix/id6739223248",
      "iosUrl": "https://apps.apple.com/us/app/trip-road-planner-triplix/id6739223248",
      "categories": [
        "Mobile",
        "AI"
      ],
      "image": "/assets/projects/trip-road-planner-triplix.png",
      "stackTags": [
        "iOS",
        "Map-Based Planning",
        "Share Extension",
        "Travel Workflow Design",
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
        "Map View",
        "Trip Lists"
      ],
      "developmentDate": "2025",
      "badge": "iOS/Travel"
    },
    {
      "title": "Steller: Travel & Trip Planner",
      "src": "_next/mobile2e1b9.png?url=%2Fimages%2Fmobile2.png&w=3840&q=75",
      "description": "Steller: Travel & Trip Planner is a mobile product focused on travel planning, booking, and destination discovery. I worked on improving usability, task flow clarity, and everyday mobile interactions so the experience feels intuitive, responsive, and easier to navigate.",
      "tags": [
        "iOS",
        "Mobile App",
        "Travel Planning",
        "Itinerary",
        "Travel",
        "Trip Planning",
        "Bookings",
        "Video Guides"
      ],
      "href": "https://apps.apple.com/gb/app/steller-travel-trip-planner/id785128002",
      "rating": 4.7,
      "iosUrl": "https://apps.apple.com/gb/app/steller-travel-trip-planner/id785128002",
      "categories": [
        "Mobile"
      ],
      "image": "/assets/projects/steller-travel-trip-planner.png",
      "stackTags": [
        "Node.js",
        "MongoDB",
        "iOS",
        "Map-Based UX"
      ],
      "links": [
        {
          "label": "iOS",
          "url": "https://apps.apple.com/gb/app/steller-travel-trip-planner/id785128002",
          "platform": "iOS"
        }
      ],
      "detailTags": [
        "Travel",
        "Trip Planning",
        "Bookings",
        "Video Guides",
        "iOS",
        "Mobile App",
        "Travel Planning",
        "Itinerary",
        "Node.js",
        "MongoDB"
      ],
      "developmentDate": "2015",
      "badge": "iOS/Travel"
    },
    {
      "title": "Marketplace - Buy and sell",
      "src": "_next/mobile3e44f.png?url=%2Fimages%2Fmobile3.png&w=3840&q=75",
      "description": "Marketplace - Buy and sell is a local classifieds app built around fast listing creation, nearby discovery, favorites, and direct in-app chat. I worked on streamlined posting flows, local search and filters, and buyer-seller messaging for a cleaner peer-to-peer marketplace experience.",
      "tags": [
        "iOS",
        "Marketplace",
        "Shopping",
        "Local Commerce",
        "Classifieds",
        "In-App Chat"
      ],
      "href": "https://apps.apple.com/gb/app/marketplace-buy-and-sell/id1212024479",
      "iosUrl": "https://apps.apple.com/gb/app/marketplace-buy-and-sell/id1212024479",
      "categories": [
        "Mobile",
        "E-commerce"
      ],
      "image": "/assets/projects/marketplace-buy-and-sell.png",
      "stackTags": [
        "iOS",
        "Marketplace UX",
        "In-App Messaging",
        "Local Discovery",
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
        "Classified Listings",
        "Local Buying",
        "Local Selling",
        "Favorites",
        "Category Filters",
        "Price Filters"
      ],
      "developmentDate": "2017",
      "badge": "iOS/Marketplace"
    },
    {
      "title": "Rightmove Property Search",
      "src": "_next/mobile4d959.png?url=%2Fimages%2Fmobile4.png&w=3840&q=75",
      "description": "Rightmove Property Search is a UK property app for browsing homes to buy and rent, saving searches, and tracking listing activity across devices. I worked on search and discovery flows, mobile browsing UX, and property-detail experiences designed to make home search faster and more intuitive.",
      "tags": [
        "iOS",
        "Android",
        "Property Search",
        "Real Estate",
        "Buy & Rent",
        "Saved Searches"
      ],
      "href": "https://apps.apple.com/us/app/rightmove-property-search/id323822803",
      "rating": 5,
      "iosUrl": "https://apps.apple.com/us/app/rightmove-property-search/id323822803",
      "androidUrl": "https://play.google.com/store/apps/details?id=com.rightmove.android",
      "categories": [
        "Mobile",
        "Real Estate"
      ],
      "image": "/assets/projects/rightmove-property-search.png",
      "stackTags": [
        "iOS",
        "Android",
        "Property Search UX",
        "Cross-Device Sync",
        "Listing Discovery"
      ],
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
        "Property Search",
        "Buy & Rent",
        "Saved Properties",
        "School Checker",
        "Sold Prices",
        "Cross-Device Sync"
      ],
      "developmentDate": "2015",
      "badge": "Mobile/PropTech"
    },
    {
      "title": "Zoopla Home Property Search UK",
      "src": "_next/mobile5ec7d.png?url=%2Fimages%2Fmobile5.png&w=3840&q=75",
      "description": "Zoopla Home Property Search UK is a property app for buying, renting, home valuation, and market research across the UK. I worked on map search flows, listing discovery, and data-rich property experiences that make home search and valuation tools easier to navigate on mobile.",
      "tags": [
        "iOS",
        "Android",
        "Property Search",
        "Home Valuation",
        "Real Estate",
        "UK Housing"
      ],
      "href": "https://apps.apple.com/us/app/zoopla-home-property-search-uk/id380932800",
      "iosUrl": "https://apps.apple.com/us/app/zoopla-home-property-search-uk/id380932800",
      "androidUrl": "https://play.google.com/store/apps/details?id=com.zoopla.activity",
      "categories": [
        "Mobile",
        "Real Estate"
      ],
      "image": "/assets/projects/zoopla-home-property-search-uk.png",
      "stackTags": [
        "iOS",
        "Android",
        "Map Search",
        "Property Discovery",
        "Valuation Tools"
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
        "Buy & Rent",
        "Home Valuation",
        "Property Alerts",
        "Saved Listings",
        "Map Search",
        "Market Insights"
      ],
      "developmentDate": "2015",
      "badge": "Mobile/PropTech"
    },
    {
      "title": "Sports Tracker: Run Bike Hike",
      "src": "_next/mobile6898b.png?url=%2Fimages%2Fmobile6.png&w=3840&q=75",
      "description": "Sports Tracker is a fitness and outdoor activity app for tracking workouts, discovering routes, and analyzing progress across running, cycling, hiking, and many other sports. I worked on activity tracking UX, performance visibility, and route-driven mobile experiences designed for everyday training use.",
      "tags": [
        "iOS",
        "Android",
        "Fitness Tracking",
        "GPS",
        "Running",
        "Cycling"
      ],
      "href": "https://apps.apple.com/gb/app/sports-tracker-run-bike-hike/id426684873",
      "rating": 5,
      "iosUrl": "https://apps.apple.com/gb/app/sports-tracker-run-bike-hike/id426684873",
      "androidUrl": "https://play.google.com/store/apps/details?id=com.stt.android",
      "categories": [
        "Mobile",
        "Health"
      ],
      "image": "/assets/projects/sports-tracker-run-bike-hike.png",
      "stackTags": [
        "iOS",
        "Android",
        "GPS Tracking",
        "Route Discovery",
        "Workout Analytics"
      ],
      "links": [
        {
          "label": "iOS",
          "url": "https://apps.apple.com/gb/app/sports-tracker-run-bike-hike/id426684873",
          "platform": "iOS"
        },
        {
          "label": "Android",
          "url": "https://play.google.com/store/apps/details?id=com.stt.android",
          "platform": "Android"
        }
      ],
      "detailTags": [
        "Outdoor Workouts",
        "Heatmaps",
        "Route Planning",
        "Performance Analysis",
        "Training Summaries",
        "Heart Rate Tracking"
      ],
      "developmentDate": "2015",
      "badge": "HealthTech"
    },
    {
      "title": "Zippd",
      "src": "_next/mobile77dd5.png?url=%2Fimages%2Fmobile7.png&w=3840&q=75",
      "description": "Zippd is a courier and fleet platform for booking jobs, managing deliveries, and helping drivers and operators pick up work that fits their schedule. I worked on job-flow clarity, operational mobile UX, and delivery interactions designed to make logistics workflows faster and easier to manage.",
      "tags": [
        "iOS",
        "Courier",
        "Logistics",
        "Fleet",
        "Same-Day Delivery",
        "Business"
      ],
      "href": "https://apps.apple.com/gb/app/deliveryapp-courier-delivery/id1309637944",
      "rating": 5,
      "iosUrl": "https://apps.apple.com/gb/app/deliveryapp-courier-delivery/id1309637944",
      "categories": [
        "Mobile",
        "Business"
      ],
      "image": "/assets/projects/deliveryapp-courier-delivery.png",
      "stackTags": [
        "iOS",
        "Delivery Operations",
        "Fleet Workflows",
        "Job Management",
        "Tracking UX"
      ],
      "links": [
        {
          "label": "iOS",
          "url": "https://apps.apple.com/gb/app/deliveryapp-courier-delivery/id1309637944",
          "platform": "iOS"
        }
      ],
      "detailTags": [
        "Courier Jobs",
        "Fleet Workspace",
        "Same-Day Delivery",
        "Route Optimization",
        "Proof of Delivery"
      ],
      "developmentDate": "2019",
      "badge": "Logistics"
    },
    {
      "title": "Swiftee: Instant Courier",
      "src": "_next/mobile8ced6.png?url=%2Fimages%2Fmobile8.png&w=3840&q=75",
      "description": "Swiftee is an on-demand courier app built for fast local delivery requests across riders, drivers, cars, and vans. I worked on booking clarity, rapid dispatch interactions, and mobile delivery UX that helps business and individual users request courier support with less friction.",
      "tags": [
        "iOS",
        "Courier",
        "Delivery",
        "On-Demand",
        "Logistics",
        "Instant Booking"
      ],
      "href": "https://apps.apple.com/gb/app/swiftee-instant-courier/id1333513159",
      "iosUrl": "https://apps.apple.com/gb/app/swiftee-instant-courier/id1333513159",
      "categories": [
        "Mobile",
        "Business"
      ],
      "image": "/assets/projects/swiftee-instant-courier.png",
      "stackTags": [
        "iOS",
        "On-Demand Delivery",
        "Booking Flows",
        "Courier Operations",
        "Dispatch UX"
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
        "Instant Courier",
        "Rider Dispatch",
        "Car & Van Delivery",
        "Local Delivery",
        "Business Logistics"
      ],
      "developmentDate": "2015",
      "badge": "Delivery"
    },
    {
      "title": "SnappyShopper Grocery Delivery",
      "src": "_next/mobile953d7.png?url=%2Fimages%2Fmobile9.png&w=3840&q=75",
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
      "title": "TradingVPS",
      "src": "_next/trading13b02.png?url=%2Fimages%2Ftrading1.png&w=3840&q=75",
      "description": "TradingVPS provides low-latency VPS hosting for traders who need broker proximity, stable infrastructure, and fast execution across multiple financial markets. I worked on infrastructure-focused product communication, location-driven offer structure, and clearer conversion paths for performance-sensitive traders.",
      "tags": [
        "Trading VPS",
        "Low Latency",
        "Infrastructure",
        "Broker Proximity",
        "Hosted Trading",
        "Performance"
      ],
      "href": "https://tradingvps.io/",
      "categories": [
        "Finance"
      ],
      "image": "/assets/projects/tradingvps-vps-hosting-for-trading.png",
      "stackTags": [
        "VPS Hosting",
        "Trading Infrastructure",
        "Low-Latency Hosting",
        "Windows & Ubuntu",
        "Multi-Region Data Centers"
      ],
      "rating": 5,
      "detailTags": [
        "Chicago VPS",
        "New York VPS",
        "London VPS",
        "Frankfurt VPS",
        "Broker Latency",
        "Trading Platforms"
      ],
      "developmentDate": "2023",
      "badge": "Infrastructure"
    },
    {
      "title": "TurboTrade",
      "src": "_next/trading20a98.png?url=%2Fimages%2Ftrading2.png&w=3840&q=75",
      "description": "The current TurboTrade URL does not expose a stable public landing page, so the live site offers very limited product detail at the moment. I kept the project card in place, but the URL should be reviewed if you want stronger public-facing project metadata.",
      "tags": [
        "Trading Platform",
        "Public URL",
        "Needs Review"
      ],
      "href": "https://turbotrade.tech/",
      "rating": 5,
      "categories": [
        "Finance"
      ],
      "image": "/assets/projects/turbotrade-trading-platform.png",
      "stackTags": [
        "Web Platform"
      ],
      "detailTags": [
        "Finance",
        "Public Site Review"
      ],
      "developmentDate": "2017",
      "badge": "Needs Review"
    },
    {
      "title": "Spaace",
      "src": "_next/trading3b972.png?url=%2Fimages%2Ftrading3.png&w=3840&q=75",
      "description": "Spaace is a gamified NFT marketplace that combines trading, quests, XP, referrals, and token rewards into a more engaging on-chain experience. I worked on marketplace clarity, reward-centric product flows, and trading UX designed to make NFT activity feel more accessible and interactive.",
      "tags": [
        "NFT Marketplace",
        "Rewards",
        "Gamified Trading",
        "Quests",
        "Airdrops",
        "Web3"
      ],
      "href": "https://spaace.io/",
      "categories": [
        "Finance"
      ],
      "image": "/assets/projects/spaace-trading-platform.png",
      "stackTags": [
        "NFT Marketplace",
        "Gamification",
        "Trading Rewards",
        "Referral System",
        "Token Incentives"
      ],
      "rating": 4.9,
      "detailTags": [
        "NFT Trading",
        "Battle Pass",
        "XP System",
        "Mystery Chests",
        "Airdrops",
        "Referral Rewards"
      ],
      "developmentDate": "2025",
      "badge": "Web3/NFT"
    },
    {
      "title": "TradoxVPS",
      "src": "_next/trading4d4be.png?url=%2Fimages%2Ftrading4.png&w=3840&q=75",
      "description": "TradoxVPS provides futures-trading VPS infrastructure focused on ultra-low latency, platform compatibility, and stable performance close to major exchanges. I worked on infrastructure messaging, trading-platform positioning, and product structure that makes a technical hosting offer easier to understand and compare.",
      "tags": [
        "Trading VPS",
        "Futures Trading",
        "Low Latency",
        "Infrastructure",
        "Hosted Trading",
        "Performance"
      ],
      "href": "https://tradoxvps.com/",
      "categories": [
        "Finance"
      ],
      "image": "/assets/projects/tradoxvps-vps-for-trading.png",
      "stackTags": [
        "VPS Hosting",
        "Trading Infrastructure",
        "Ultra-Low Latency",
        "Exchange Proximity",
        "Windows Servers"
      ],
      "rating": 5,
      "detailTags": [
        "Futures Trading",
        "Hosted Trading",
        "Server Locations",
        "Execution Speed",
        "Platform Compatibility"
      ],
      "developmentDate": "2017",
      "badge": "Infrastructure"
    },
    {
      "title": "Solana Sniper Bot",
      "src": "_next/solana-sniperbotd1f1.png?url=%2Fimages%2Fsolana-sniper%20bot.png&w=3840&q=75",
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
      "src": "_next/solana-arbitrage-bot9331.png?url=%2Fimages%2Fsolana-arbitrage-bot.png&w=3840&q=75",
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
      "title": "Nordic Rooms: Scandinavian Homewares",
      "src": "_next/shop1fee9.png?url=%2Fimages%2Fnordicrooms.png&w=3840&q=75",
      "description": "Nordic Rooms: Scandinavian Homewares is an e-commerce experience focused on Nordic Rooms: Scandinavian Homewares’s core user journey and overall product clarity. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "tags": [
        "Shopify",
        "E-commerce",
        "Homewares",
        "nordicrooms",
        "DTC",
        "Online Store",
        "Conversion-Focused",
        "Responsive Shopping"
      ],
      "href": "https://www.nordicrooms.com.au/",
      "rating": 5,
      "categories": [
        "E-commerce"
      ],
      "image": "/assets/projects/nordicrooms-shop.png",
      "stackTags": [
        "Shopify",
        "Responsive UI"
      ],
      "detailTags": [
        "DTC",
        "Online Store",
        "Conversion-Focused",
        "Shopify",
        "E-commerce",
        "Homewares",
        "nordicrooms",
        "Responsive Shopping",
        "Responsive UI",
        "Conversion-Focused UX"
      ],
      "developmentDate": "2020",
      "badge": "Store"
    },
    {
      "title": "Shark Eyes Global: Swimming Gear & B2B Platform",
      "src": "_next/shop1fee9.png?url=%2Fimages%2Fsharkeyes.png&w=3840&q=75",
      "description": "Shark Eyes Global: Swimming Gear & B2B Platform is an e-commerce experience focused on Shark Eyes Global: Swimming Gear & B2B Platform’s core user journey and overall product clarity. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "tags": [
        "Vue.js",
        "React",
        "Shopify",
        "Swimming Gear",
        "B2B",
        "DTC",
        "Online Store",
        "Conversion-Focused"
      ],
      "href": "https://www.sharkeyesglobal.com/",
      "categories": [
        "E-commerce"
      ],
      "image": "/assets/projects/sharkeyes-shop.png",
      "stackTags": [
        "Vue.js",
        "React",
        "Shopify",
        "Responsive UI"
      ],
      "rating": 5,
      "detailTags": [
        "DTC",
        "Online Store",
        "Conversion-Focused",
        "Vue.js",
        "React",
        "Shopify",
        "Swimming Gear",
        "B2B",
        "Responsive UI",
        "Conversion-Focused UX"
      ],
      "developmentDate": "2020",
      "badge": "Store"
    },
    {
      "title": "Topify Store: Canadian Online Retail",
      "src": "_next/shop1fee9.png?url=%2Fimages%2Ftopifystore.png&w=3840&q=75",
      "description": "Topify Store: Canadian Online Retail is an e-commerce experience focused on AI-assisted workflows, automation, and clearer product guidance. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "tags": [
        "Shopify",
        "E-commerce",
        "Online Retail",
        "topifystore",
        "DTC",
        "Online Store",
        "Conversion-Focused",
        "Responsive Shopping"
      ],
      "href": "https://topifystore.ca/",
      "categories": [
        "E-commerce"
      ],
      "image": "/assets/projects/topifystore-shop.png",
      "stackTags": [
        "Shopify",
        "Responsive UI"
      ],
      "rating": 5,
      "detailTags": [
        "DTC",
        "Online Store",
        "Conversion-Focused",
        "Shopify",
        "E-commerce",
        "Online Retail",
        "topifystore",
        "Responsive Shopping",
        "Responsive UI",
        "Conversion-Focused UX"
      ],
      "developmentDate": "2018",
      "badge": "Store"
    },
    {
      "title": "RSChrono: Precision Timepieces & Accessories",
      "src": "_next/shop1fee9.png?url=%2Fimages%2Frschrono.png&w=3840&q=75",
      "description": "RSChrono: Precision Timepieces & Accessories is an e-commerce experience focused on premium retail and product presentation. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "tags": [
        "Shopify",
        "E‑commerce",
        "Watches",
        "Accessories",
        "rschrono",
        "DTC",
        "Online Store",
        "Conversion-Focused"
      ],
      "href": "https://www.rschrono.com/",
      "categories": [
        "E-commerce"
      ],
      "image": "/assets/projects/rschrono-shop.png",
      "stackTags": [
        "Shopify",
        "Responsive UI"
      ],
      "rating": 5,
      "detailTags": [
        "DTC",
        "Online Store",
        "Conversion-Focused",
        "Shopify",
        "E‑commerce",
        "Watches",
        "Accessories",
        "rschrono",
        "Responsive UI",
        "Conversion-Focused UX"
      ],
      "developmentDate": "2021",
      "badge": "Store"
    },
    {
      "title": "Ultima Peak: Adventure & Travel",
      "src": "_next/ultimapeak123.png?url=%2Fimages%2Fultimapeak.png&w=3840&q=75",
      "description": "Ultima Peak: Adventure & Travel is a finance-oriented product focused on travel planning, booking, and destination discovery. I worked on strengthening trust signals, clarifying key user journeys, and refining the interface so complex flows feel cleaner and easier to follow.",
      "tags": [
        "Shopify",
        "E-commerce",
        "Adventure",
        "UltimaPeak",
        "Payment",
        "SEO",
        "Travel",
        "Planning"
      ],
      "href": "https://ultimapeak.com/",
      "categories": [
        "E-commerce"
      ],
      "image": "/assets/projects/ultimapeak-travel.png",
      "stackTags": [
        "Shopify",
        "Responsive UI"
      ],
      "rating": 5,
      "detailTags": [
        "Travel",
        "Planning",
        "Bookings",
        "Shopify",
        "E-commerce",
        "Adventure",
        "UltimaPeak",
        "Payment",
        "SEO",
        "Responsive UI"
      ],
      "developmentDate": "2024",
      "badge": "Fintech"
    },
    {
      "title": "9Teen Boutique: Women's Fashion",
      "src": "_next/shop1fee9.png?url=%2Fimages%2F9teenboutique.png&w=3840&q=75",
      "description": "9Teen Boutique: Women's Fashion is an e-commerce experience focused on consumer retail and branded shopping journeys. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "tags": [
        "Shopify",
        "E-commerce",
        "Women's Fashion",
        "AWS",
        "Shop Pay",
        "Apple Pay",
        "Conversion Bear theme",
        "DTC"
      ],
      "href": "https://9teenboutique.com/",
      "categories": [
        "E-commerce"
      ],
      "image": "/assets/projects/9teenboutique-shop.png",
      "stackTags": [
        "Shopify",
        "AWS",
        "Responsive UI"
      ],
      "rating": 5,
      "detailTags": [
        "DTC",
        "Online Store",
        "Conversion-Focused",
        "Shopify",
        "E-commerce",
        "Women's Fashion",
        "AWS",
        "Shop Pay",
        "Apple Pay",
        "Conversion Bear theme"
      ],
      "developmentDate": "2025",
      "badge": "Store"
    },
    {
      "title": "Shop Ambiance: Women's Fashion Boutique",
      "src": "_next/shop1fee9.png?url=%2Fimages%2Fshopambiance.png&w=3840&q=75",
      "description": "Shop Ambiance: Women's Fashion Boutique is an e-commerce experience focused on consumer retail and branded shopping journeys. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "tags": [
        "Shopify",
        "E-commerce",
        "Women's Fashion",
        "shopambiance",
        "DTC",
        "Online Store",
        "Conversion-Focused",
        "Responsive Shopping"
      ],
      "href": "https://www.shopambiance.com/",
      "categories": [
        "E-commerce"
      ],
      "image": "/assets/projects/shopambiance-shop.png",
      "stackTags": [
        "Shopify",
        "Responsive UI"
      ],
      "rating": 5,
      "detailTags": [
        "DTC",
        "Online Store",
        "Conversion-Focused",
        "Shopify",
        "E-commerce",
        "Women's Fashion",
        "shopambiance",
        "Responsive Shopping",
        "Responsive UI",
        "Conversion-Focused UX"
      ],
      "developmentDate": "2021",
      "badge": "Store"
    },
    {
      "title": "Knee Brace Australia: Ergonomic Knee Braces",
      "src": "_next/shop1fee9.png?url=%2Fimages%2Fkneebrace.png&w=3840&q=75",
      "description": "Knee Brace Australia: Ergonomic Knee Braces is an e-commerce experience focused on health, fitness, and everyday task-driven mobile use. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "tags": [
        "Shopify",
        "E-commerce",
        "kneebraceaustralia",
        "Health",
        "Wellness",
        "DTC",
        "Online Store",
        "Conversion-Focused"
      ],
      "href": "https://kneebraceaustralia.com.au/",
      "categories": [
        "E-commerce"
      ],
      "image": "/assets/projects/kneebrace-shop.png",
      "stackTags": [
        "Shopify",
        "Responsive UI"
      ],
      "rating": 5,
      "detailTags": [
        "DTC",
        "Online Store",
        "Conversion-Focused",
        "Shopify",
        "E-commerce",
        "kneebraceaustralia",
        "Health",
        "Wellness",
        "Responsive UI",
        "Conversion-Focused UX"
      ],
      "developmentDate": "2017",
      "badge": "Store"
    },
    {
      "title": "Fragrance.one: Premium Fragrances",
      "src": "_next/shop1fee9.png?url=%2Fimages%2Fshop1.png&w=3840&q=75",
      "description": "Fragrance.one: Premium Fragrances is an e-commerce experience focused on premium retail and product presentation. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "tags": [
        "Shopify",
        "E-commerce",
        "Premium Fragrances",
        "fragrance",
        "DTC",
        "Online Store",
        "Conversion-Focused",
        "Responsive Shopping"
      ],
      "href": "https://www.fragrance.one/",
      "categories": [
        "E-commerce"
      ],
      "image": "/assets/projects/fragranceone-shop.png",
      "stackTags": [
        "Shopify",
        "Responsive UI"
      ],
      "rating": 5,
      "detailTags": [
        "DTC",
        "Online Store",
        "Conversion-Focused",
        "Shopify",
        "E-commerce",
        "Premium Fragrances",
        "fragrance",
        "Responsive Shopping",
        "Responsive UI",
        "Conversion-Focused UX"
      ],
      "developmentDate": "2021",
      "badge": "Store"
    },
    {
      "title": "Gymshark: Fitness Apparel & Accessories",
      "src": "_next/shop1fee9.png?url=%2Fimages%2Fshop1.png&w=3840&q=75",
      "description": "Gymshark: Fitness Apparel & Accessories is an e-commerce experience focused on consumer retail and branded shopping journeys. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "tags": [
        "Shopify",
        "E-commerce",
        "Fitness Apparel & Accessories",
        "gymshark",
        "Fitness",
        "Tracking",
        "Outdoor Sports",
        "Online Store"
      ],
      "href": "https://www.gymshark.com/",
      "categories": [
        "E-commerce"
      ],
      "image": "/assets/projects/gymshark-shop.png",
      "stackTags": [
        "Shopify",
        "Responsive UI"
      ],
      "rating": 5,
      "detailTags": [
        "Fitness",
        "Tracking",
        "Outdoor Sports",
        "Shopify",
        "E-commerce",
        "Fitness Apparel & Accessories",
        "gymshark",
        "Online Store",
        "Responsive UI",
        "Conversion-Focused UX"
      ],
      "developmentDate": "2015",
      "badge": "Store"
    },
    {
      "title": "Ruggable: Washable Rugs",
      "src": "_next/shop1fee9.png?url=%2Fimages%2Fshop1.png&w=3840&q=75",
      "description": "Ruggable: Washable Rugs is an e-commerce experience focused on AI-assisted workflows, automation, and clearer product guidance. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "tags": [
        "Shopify",
        "E-commerce",
        "Home Decor",
        "Washable Rugs",
        "DTC",
        "Online Store",
        "Conversion-Focused",
        "Responsive Shopping"
      ],
      "href": "https://ruggable.com/",
      "categories": [
        "E-commerce"
      ],
      "image": "/assets/projects/ruggable-washable-rugs.png",
      "stackTags": [
        "Shopify",
        "Responsive UI"
      ],
      "rating": 5,
      "detailTags": [
        "DTC",
        "Online Store",
        "Conversion-Focused",
        "Shopify",
        "E-commerce",
        "Home Decor",
        "Washable Rugs",
        "Responsive Shopping",
        "Responsive UI",
        "Conversion-Focused UX"
      ],
      "developmentDate": "2015",
      "badge": "Store"
    },
    {
      "title": "Tiny Organics: Organic Baby Food",
      "src": "_next/shop2b66f.png?url=%2Fimages%2Fshop2.png&w=3840&q=75",
      "description": "Tiny Organics: Organic Baby Food is an e-commerce experience focused on consumer commerce, product discovery, and smoother conversion paths. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "tags": [
        "Shopify",
        "E-commerce",
        "Organic Food",
        "Baby Products",
        "DTC",
        "Online Store",
        "Conversion-Focused",
        "Responsive Shopping"
      ],
      "href": "https://www.tinyorganics.com/",
      "categories": [
        "E-commerce"
      ],
      "image": "/assets/projects/tiny-organics-organic-baby-food.png",
      "stackTags": [
        "Shopify",
        "Responsive UI"
      ],
      "rating": 5,
      "detailTags": [
        "DTC",
        "Online Store",
        "Conversion-Focused",
        "Shopify",
        "E-commerce",
        "Organic Food",
        "Baby Products",
        "Responsive Shopping",
        "Responsive UI",
        "Conversion-Focused UX"
      ],
      "developmentDate": "2018",
      "badge": "Store"
    },
    {
      "title": "Cheekbone Beauty: Indigenous Beauty Brand",
      "src": "_next/shop3f65c.png?url=%2Fimages%2Fshop3.png&w=3840&q=75",
      "description": "Cheekbone Beauty: Indigenous Beauty Brand is an e-commerce experience focused on consumer retail and branded shopping journeys. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "tags": [
        "Shopify",
        "E-commerce",
        "Beauty Products",
        "Cosmetics",
        "DTC",
        "Online Store",
        "Conversion-Focused",
        "Responsive Shopping"
      ],
      "href": "https://www.cheekbonebeauty.com/",
      "categories": [
        "E-commerce"
      ],
      "image": "/assets/projects/cheekbone-beauty-indigenous-beauty-brand.png",
      "stackTags": [
        "Shopify",
        "Responsive UI"
      ],
      "rating": 5,
      "detailTags": [
        "DTC",
        "Online Store",
        "Conversion-Focused",
        "Shopify",
        "E-commerce",
        "Beauty Products",
        "Cosmetics",
        "Responsive Shopping",
        "Responsive UI",
        "Conversion-Focused UX"
      ],
      "developmentDate": "2016",
      "badge": "Store"
    },
    {
      "title": "Pip Snacks: Premium Snacks",
      "src": "_next/shop49386.png?url=%2Fimages%2Fshop4.png&w=3840&q=75",
      "description": "Pip Snacks: Premium Snacks is an e-commerce experience focused on consumer commerce, product discovery, and smoother conversion paths. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "tags": [
        "Shopify",
        "E-commerce",
        "Food & Beverage",
        "Snacks",
        "DTC",
        "Online Store",
        "Conversion-Focused",
        "Responsive Shopping"
      ],
      "href": "https://www.pipsnacks.com/",
      "categories": [
        "E-commerce"
      ],
      "image": "/assets/projects/pip-snacks-premium-snacks.png",
      "stackTags": [
        "Shopify",
        "Responsive UI"
      ],
      "rating": 5,
      "detailTags": [
        "DTC",
        "Online Store",
        "Conversion-Focused",
        "Shopify",
        "E-commerce",
        "Food & Beverage",
        "Snacks",
        "Responsive Shopping",
        "Responsive UI",
        "Conversion-Focused UX"
      ],
      "developmentDate": "2015",
      "badge": "Store"
    },
    {
      "title": "Houseplant: Cannabis Lifestyle Brand",
      "src": "_next/shop58b17.png?url=%2Fimages%2Fshop5.png&w=3840&q=75",
      "description": "Houseplant: Cannabis Lifestyle Brand is an e-commerce experience focused on AI-assisted workflows, automation, and clearer product guidance. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "tags": [
        "Shopify",
        "E-commerce",
        "Lifestyle Brand",
        "Cannabis",
        "DTC",
        "Online Store",
        "Conversion-Focused",
        "Responsive Shopping"
      ],
      "href": "https://www.houseplant.com/",
      "categories": [
        "E-commerce"
      ],
      "image": "/assets/projects/houseplant-cannabis-lifestyle-brand.png",
      "stackTags": [
        "Shopify",
        "Responsive UI"
      ],
      "rating": 5,
      "detailTags": [
        "DTC",
        "Online Store",
        "Conversion-Focused",
        "Shopify",
        "E-commerce",
        "Lifestyle Brand",
        "Cannabis",
        "Responsive Shopping",
        "Responsive UI",
        "Conversion-Focused UX"
      ],
      "developmentDate": "2019",
      "badge": "Store"
    },
    {
      "title": "Luxy Hair: Hair Extensions",
      "src": "_next/shop643b0.png?url=%2Fimages%2Fshop6.png&w=3840&q=75",
      "description": "Luxy Hair: Hair Extensions is an e-commerce experience focused on consumer retail and branded shopping journeys. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "tags": [
        "Shopify",
        "E-commerce",
        "Beauty Products",
        "Hair Extensions",
        "DTC",
        "Online Store",
        "Conversion-Focused",
        "Responsive Shopping"
      ],
      "href": "https://www.luxyhair.com/",
      "categories": [
        "E-commerce"
      ],
      "image": "/assets/projects/luxy-hair-hair-extensions.png",
      "stackTags": [
        "Shopify",
        "Responsive UI"
      ],
      "rating": 4.8,
      "detailTags": [
        "DTC",
        "Online Store",
        "Conversion-Focused",
        "Shopify",
        "E-commerce",
        "Beauty Products",
        "Hair Extensions",
        "Responsive Shopping",
        "Responsive UI",
        "Conversion-Focused UX"
      ],
      "developmentDate": "2015",
      "badge": "Store"
    },
    {
      "title": "E-commerce Order Processing Automation",
      "src": "_next/11660.png?url=%2Fimages%2Fautomation%2F1.png&w=3840&q=75",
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
      "src": "_next/2f966.png?url=%2Fimages%2Fautomation%2F2.png&w=3840&q=75",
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
      "src": "_next/36543.png?url=%2Fimages%2Fautomation%2F3.png&w=3840&q=75",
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
      "src": "_next/46f6e.png?url=%2Fimages%2Fautomation%2F4.png&w=3840&q=75",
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
      "src": "_next/58989.png?url=%2Fimages%2Fautomation%2F5.png&w=3840&q=75",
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
      "src": "_next/6874b.png?url=%2Fimages%2Fautomation%2F6.png&w=3840&q=75",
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
      "src": "_next/13e70c.png?url=%2Fimages%2Fautomation%2F13.png&w=3840&q=75",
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
      "src": "_next/1473a7.png?url=%2Fimages%2Fautomation%2F14.png&w=3840&q=75",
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
      "src": "_next/160686.png?url=%2Fimages%2Fautomation%2F16.png&w=3840&q=75",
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
      "src": "_next/170833.png?url=%2Fimages%2Fautomation%2F17.png&w=3840&q=75",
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
      "title": "NextCare Health Platform",
      "src": "_next/nextcare146.png?url=%2Fimages%2Fnextcare.png&w=3840&q=75",
      "description": "NextCare Health Platform is a finance-oriented product focused on health, fitness, and everyday task-driven mobile use. I worked on strengthening trust signals, clarifying key user journeys, and refining the interface so complex flows feel cleaner and easier to follow.",
      "tags": [
        "WordPress",
        "PHP",
        "MySQL",
        "JavaScript",
        "jQuery",
        "FancyBox",
        "Swiper",
        "Contact Form 7"
      ],
      "href": "https://www.nextcarehealth.com/",
      "categories": [
        "Health",
        "Business"
      ],
      "image": "/assets/projects/nextcare-health-platform.png",
      "stackTags": [
        "WordPress",
        "PHP",
        "MySQL",
        "JavaScript",
        "jQuery",
        "Product UX"
      ],
      "rating": 5,
      "detailTags": [
        "Healthcare",
        "Patient Experience",
        "Wellness",
        "WordPress",
        "PHP",
        "MySQL",
        "JavaScript",
        "jQuery",
        "FancyBox",
        "Swiper"
      ],
      "developmentDate": "2020",
      "badge": "Fintech"
    },
    {
      "title": "VendiBean: Smart Coffee Platform",
      "src": "_next/vendibean123.png?url=%2Fimages%2Fvendibean.png&w=3840&q=75",
      "description": "VendiBean: Smart Coffee Platform is an e-commerce experience focused on consumer commerce, product discovery, and smoother conversion paths. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "tags": [
        "React",
        "Interactive UI",
        "Smart Coffee",
        "Real-time Management",
        "DTC",
        "Online Store",
        "Conversion-Focused",
        "E-commerce"
      ],
      "href": "https://www.vendibean.com/",
      "categories": [
        "E-commerce"
      ],
      "image": "/assets/projects/vendibean-smart-coffee.png",
      "stackTags": [
        "React",
        "Node.js",
        "MongoDB",
        "Web Storefront",
        "Responsive UI"
      ],
      "rating": 5,
      "detailTags": [
        "DTC",
        "Online Store",
        "Conversion-Focused",
        "React",
        "Interactive UI",
        "Smart Coffee",
        "Real-time Management",
        "E-commerce",
        "Node.js",
        "MongoDB"
      ],
      "developmentDate": "2023",
      "badge": "Store"
    },
    {
      "title": "Energym: Smart Fitness & Clean Energy",
      "src": "_next/energym123.png?url=%2Fimages%2Fenergym.png&w=3840&q=75",
      "description": "Energym: Smart Fitness & Clean Energy is an e-commerce experience focused on health, fitness, and everyday task-driven mobile use. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "tags": [
        "E-commerce",
        "Shopify",
        "Sports",
        "Clean Energy",
        "paypal",
        "Fitness",
        "Tracking",
        "Outdoor Sports"
      ],
      "href": "https://energym.io/",
      "categories": [
        "E-commerce"
      ],
      "image": "/assets/projects/energym-smart-fitness.png",
      "stackTags": [
        "Shopify",
        "Responsive UI"
      ],
      "rating": 5,
      "detailTags": [
        "Fitness",
        "Tracking",
        "Outdoor Sports",
        "E-commerce",
        "Shopify",
        "Sports",
        "Clean Energy",
        "paypal",
        "Responsive UI",
        "Conversion-Focused UX"
      ],
      "developmentDate": "2023",
      "badge": "Store"
    },
    {
      "title": "Jontom: Fashion & Apparel",
      "src": "_next/jontom123.png?url=%2Fimages%2Fjontom.png&w=3840&q=75",
      "description": "Jontom: Fashion & Apparel is an e-commerce experience focused on consumer retail and branded shopping journeys. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "tags": [
        "Wordpress",
        "WooCommerce",
        "React",
        "E-commerce",
        "Elementor",
        "LiteSpeed",
        "Fashion",
        "Apparel"
      ],
      "href": "https://jontom.co.uk/new/",
      "categories": [
        "E-commerce"
      ],
      "image": "/assets/projects/jontom-fashion-apparel.png",
      "stackTags": [
        "WordPress",
        "WooCommerce",
        "React",
        "Elementor",
        "LiteSpeed",
        "Responsive UI"
      ],
      "rating": 5,
      "detailTags": [
        "DTC",
        "Online Store",
        "Conversion-Focused",
        "Wordpress",
        "WooCommerce",
        "React",
        "E-commerce",
        "Elementor",
        "LiteSpeed",
        "Fashion"
      ],
      "developmentDate": "2019",
      "badge": "Store"
    },
    {
      "title": "8Hearts: Luxury Diamond Jewelry",
      "src": "/assets/projects/8hearts-luxury-jewelry.png",
      "description": "8Hearts: Luxury Diamond Jewelry is an e-commerce experience focused on premium retail and product presentation. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "tags": [
        "Wordpress",
        "E-commerce",
        "Luxury Jewelry",
        "Diamonds",
        "LiteSpeed",
        "Yoast SEO",
        "Hostinger",
        "Divi"
      ],
      "href": "https://8hearts.com/",
      "rating": 5,
      "categories": [
        "E-commerce"
      ],
      "image": "/assets/projects/8hearts-luxury-jewelry.png",
      "stackTags": [
        "WordPress",
        "WooCommerce",
        "LiteSpeed",
        "Divi",
        "Responsive UI"
      ],
      "detailTags": [
        "DTC",
        "Online Store",
        "Conversion-Focused",
        "Wordpress",
        "E-commerce",
        "Luxury Jewelry",
        "Diamonds",
        "LiteSpeed",
        "Yoast SEO",
        "Hostinger"
      ],
      "developmentDate": "2022",
      "badge": "Store"
    },
    {
      "title": "Gorilla Competitions: Prize Draw Platform",
      "src": "_next/gorilla123.png?url=%2Fimages%2Fgorilla.png&w=3840&q=75",
      "description": "Gorilla Competitions: Prize Draw Platform is a Web3 product focused on financial workflows, trust, and higher-signal product UX. I worked on simplifying product structure, improving trust and onboarding clarity, and making complex blockchain interactions feel more approachable for end users.",
      "tags": [
        "Vue.js",
        "Nuxt.js",
        "TailwindCSS",
        "Betting",
        "Game",
        "Prize Draws",
        "E-commerce",
        "Crypto Payments"
      ],
      "href": "https://www.gorillacompetitions.co.uk/",
      "categories": [
        "E-commerce"
      ],
      "image": "/assets/projects/gorilla-prize-draw.png",
      "stackTags": [
        "Vue.js",
        "Node.js",
        "MongoDB",
        "Nuxt.js",
        "Tailwind CSS",
        "TailwindCSS"
      ],
      "rating": 5,
      "detailTags": [
        "Crypto Payments",
        "Fintech",
        "Transactions",
        "Vue.js",
        "Nuxt.js",
        "TailwindCSS",
        "Betting",
        "Game",
        "Prize Draws",
        "E-commerce"
      ],
      "developmentDate": "2021",
      "badge": "Web3"
    },
    {
      "title": "HeraldLenders: Financial Services Platform",
      "src": "_next/heraldlenders123.png?url=%2Fimages%2Fheraldlenders.png&w=3840&q=75",
      "description": "HeraldLenders: Financial Services Platform is a finance-oriented product focused on financial workflows, trust, and higher-signal product UX. I worked on strengthening trust signals, clarifying key user journeys, and refining the interface so complex flows feel cleaner and easier to follow.",
      "tags": [
        "React",
        "TailwindCSS",
        "Financial Services",
        "Loan Platform",
        "Interactive UI",
        "Fintech",
        "Transactions",
        "Finance"
      ],
      "href": "https://heraldlenders.com/",
      "categories": [
        "Finance"
      ],
      "image": "/assets/projects/heraldlenders-finance.png",
      "stackTags": [
        "React",
        "Node.js",
        "PostgreSQL",
        "Tailwind CSS",
        "TailwindCSS",
        "Product UX"
      ],
      "rating": 5,
      "detailTags": [
        "Fintech",
        "Financial Services",
        "Transactions",
        "React",
        "TailwindCSS",
        "Loan Platform",
        "Interactive UI",
        "Finance",
        "Node.js",
        "PostgreSQL"
      ],
      "developmentDate": "2024",
      "badge": "Fintech"
    },
    {
      "title": "GAIL: AI Leadership Network",
      "src": "_next/gail123.png?url=%2Fimages%2Fgail.png&w=3840&q=75",
      "description": "GAIL: AI Leadership Network is an AI-driven product focused on AI-assisted workflows, automation, and clearer product guidance. I worked on clearer workflow presentation, better information architecture, and more intuitive UX around automation-oriented features and user actions.",
      "tags": [
        "React",
        "AI Platform",
        "Community",
        "Leadership Network",
        "Marketing Site",
        "Lead Generation",
        "Service Business",
        "AI"
      ],
      "href": "https://www.gailnetwork.com/",
      "categories": [
        "Business"
      ],
      "image": "/assets/projects/gail-ai-network.png",
      "stackTags": [
        "React",
        "Node.js",
        "MongoDB",
        "AI Product UX"
      ],
      "rating": 5,
      "detailTags": [
        "Marketing Site",
        "Lead Generation",
        "Service Business",
        "React",
        "AI Platform",
        "Community",
        "Leadership Network",
        "AI",
        "Node.js",
        "MongoDB"
      ],
      "developmentDate": "2020",
      "badge": "AI"
    },
    {
      "title": "D2 Trading",
      "src": "/assets/projects/d2trading.png",
      "description": "D2 Trading is a finance-oriented product focused on consumer retail and branded shopping journeys. I worked on strengthening trust signals, clarifying key user journeys, and refining the interface so complex flows feel cleaner and easier to follow.",
      "tags": [
        "React",
        "Next.js",
        "TailwindCSS",
        "Fashion Retail",
        "Authentication",
        "Fintech",
        "Financial Services",
        "Transactions"
      ],
      "href": "https://www.d2trading.com/",
      "categories": [
        "Finance"
      ],
      "image": "/assets/projects/d2trading.png",
      "stackTags": [
        "Next.js",
        "Node.js",
        "PostgreSQL",
        "React",
        "Tailwind CSS",
        "TailwindCSS"
      ],
      "rating": 4.9,
      "detailTags": [
        "Fintech",
        "Financial Services",
        "Transactions",
        "React",
        "Next.js",
        "TailwindCSS",
        "Fashion Retail",
        "Authentication",
        "Node.js",
        "PostgreSQL"
      ],
      "developmentDate": "2017",
      "badge": "Fintech"
    },
    {
      "title": "Kunal Jewels",
      "src": "/assets/projects/kunaljewels.png",
      "description": "Kunal Jewels is an e-commerce experience focused on premium retail and product presentation. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "tags": [
        "WooCommerce",
        "Luxury Shopify",
        "Beauty",
        "DTC",
        "Online Store",
        "Conversion-Focused",
        "E-commerce",
        "Responsive Shopping"
      ],
      "href": "https://kunaljewels.com/",
      "categories": [
        "E-commerce"
      ],
      "image": "/assets/projects/kunaljewels.png",
      "stackTags": [
        "WooCommerce",
        "Responsive UI"
      ],
      "rating": 5,
      "detailTags": [
        "DTC",
        "Online Store",
        "Conversion-Focused",
        "WooCommerce",
        "Luxury Shopify",
        "Beauty",
        "E-commerce",
        "Responsive Shopping",
        "Responsive UI",
        "Conversion-Focused UX"
      ],
      "developmentDate": "2016",
      "badge": "Store"
    },
    {
      "title": "Shark Eyes",
      "src": "/assets/projects/sharkeyes-shop.png",
      "description": "Shark Eyes is an AI-driven product focused on AI-assisted workflows, automation, and clearer product guidance. I worked on clearer workflow presentation, better information architecture, and more intuitive UX around automation-oriented features and user actions.",
      "tags": [
        "Shopify",
        "AI",
        "Traffic",
        "Live Chat",
        "DTC",
        "Online Store",
        "Conversion-Focused",
        "AI Product"
      ],
      "href": "https://www.sharkeyes.com.au/",
      "categories": [
        "E-commerce",
        "AI"
      ],
      "image": "/assets/projects/sharkeyes-shop.png",
      "stackTags": [
        "Shopify",
        "AI Product UX",
        "Conversational UX"
      ],
      "rating": 5,
      "detailTags": [
        "DTC",
        "Online Store",
        "Conversion-Focused",
        "AI Product",
        "Shopify",
        "AI",
        "Traffic",
        "Live Chat",
        "AI Product UX",
        "Conversational UX"
      ],
      "developmentDate": "2019",
      "badge": "AI"
    },
    {
      "title": "The Things Between",
      "src": "/assets/projects/thingsbetween-shop.png",
      "description": "The Things Between is an e-commerce experience focused on consumer retail and branded shopping journeys. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "tags": [
        "Shopify",
        "Fashion Retail",
        "DTC",
        "Online Store",
        "Conversion-Focused",
        "E-commerce",
        "Responsive Shopping"
      ],
      "href": "https://thethingsbetween.com/",
      "categories": [
        "E-commerce"
      ],
      "image": "/assets/projects/thingsbetween-shop.png",
      "stackTags": [
        "Shopify",
        "Responsive UI"
      ],
      "rating": 5,
      "detailTags": [
        "DTC",
        "Online Store",
        "Conversion-Focused",
        "Shopify",
        "Fashion Retail",
        "E-commerce",
        "Responsive Shopping",
        "Responsive UI",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "2024",
      "badge": "Store"
    },
    {
      "title": "Worx",
      "src": "/assets/projects/worx.png",
      "description": "Worx is an e-commerce experience focused on AI-assisted workflows, automation, and clearer product guidance. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "tags": [
        "Magento",
        "Design",
        "Eco Brand",
        "Garden Tools",
        "Shop",
        "DTC",
        "Online Store",
        "Conversion-Focused"
      ],
      "href": "https://www.worx.com",
      "categories": [
        "E-commerce"
      ],
      "image": "/assets/projects/worx.png",
      "stackTags": [
        "Magento",
        "Responsive UI"
      ],
      "rating": 5,
      "detailTags": [
        "DTC",
        "Online Store",
        "Conversion-Focused",
        "Magento",
        "Design",
        "Eco Brand",
        "Garden Tools",
        "Shop",
        "Responsive UI",
        "Conversion-Focused UX"
      ],
      "developmentDate": "2024",
      "badge": "Store"
    },
    {
      "title": "8Elements Technologies",
      "src": "/assets/projects/portrait.png",
      "description": "8Elements Technologies is an e-commerce experience focused on service presentation, credibility, and stronger lead-generation flows. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "tags": [
        "WooCommerce",
        "Marketing Site",
        "Lead Generation",
        "Service Business",
        "E-commerce",
        "Online Store",
        "Responsive Shopping"
      ],
      "href": "https://8elementstech.com/",
      "categories": [
        "Business"
      ],
      "image": "/assets/projects/8elementstech.png",
      "stackTags": [
        "WooCommerce",
        "Responsive UI"
      ],
      "rating": 5,
      "detailTags": [
        "Marketing Site",
        "Lead Generation",
        "Service Business",
        "WooCommerce",
        "E-commerce",
        "Online Store",
        "Responsive Shopping",
        "Responsive UI",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "2017",
      "badge": "Store"
    },
    {
      "title": "Comfort Funhouse",
      "src": "/assets/projects/comfortfunhouse.png",
      "description": "Comfort Funhouse is a digital product focused on service presentation, credibility, and stronger lead-generation flows. I worked on improving information architecture, interface clarity, and the overall user journey so the experience communicates value more clearly and supports easier action.",
      "tags": [
        "WordPress",
        "Google Maps",
        "Hostinger CDN",
        "Hello Elementor",
        "Elementor Plugin",
        "Marketing Site",
        "Lead Generation",
        "Service Business"
      ],
      "href": "https://comfortfunhouse.com/",
      "categories": [
        "Business"
      ],
      "image": "/assets/projects/comfortfunhouse.png",
      "stackTags": [
        "WordPress",
        "Web Platform",
        "Responsive UI"
      ],
      "rating": 5,
      "detailTags": [
        "Marketing Site",
        "Lead Generation",
        "Service Business",
        "WordPress",
        "Google Maps",
        "Hostinger CDN",
        "Hello Elementor",
        "Elementor Plugin",
        "Web Platform",
        "Responsive UI"
      ],
      "developmentDate": "2019",
      "badge": "Featured"
    },
    {
      "title": "Endorse Learning",
      "src": "/assets/projects/endorselearning.png",
      "description": "Endorse Learning is a digital product focused on AI-assisted workflows, automation, and clearer product guidance. I worked on improving information architecture, interface clarity, and the overall user journey so the experience communicates value more clearly and supports easier action.",
      "tags": [
        "React",
        "Bootstrap",
        "Education",
        "Marketing Site",
        "Lead Generation",
        "Service Business",
        "Web Experience"
      ],
      "href": "https://endorselearning.co.uk/",
      "categories": [
        "Business"
      ],
      "image": "/assets/projects/endorselearning.png",
      "stackTags": [
        "React",
        "Node.js",
        "MongoDB",
        "Bootstrap",
        "Web Platform",
        "Responsive UI"
      ],
      "rating": 5,
      "detailTags": [
        "Marketing Site",
        "Lead Generation",
        "Service Business",
        "React",
        "Bootstrap",
        "Education",
        "Web Experience",
        "Node.js",
        "MongoDB",
        "Web Platform"
      ],
      "developmentDate": "2021",
      "badge": "UI/UX"
    },
    {
      "title": "Euro Park Hotel Bursa",
      "src": "/assets/projects/europarkhotelbursa.png",
      "description": "Euro Park Hotel Bursa is a property-focused product built around property discovery, listing clarity, and lead capture. I worked on improving listing presentation, navigation, and inquiry-oriented UX so visitors can understand the offer quickly and move toward action with less friction.",
      "tags": [
        "WordPress",
        "Animation",
        "Google Maps",
        "Icon",
        "Property",
        "Real Estate",
        "Lead Capture",
        "Hospitality"
      ],
      "href": "https://www.europarkhotelbursa.com/",
      "categories": [
        "Business"
      ],
      "image": "/assets/projects/europarkhotelbursa.png",
      "stackTags": [
        "WordPress",
        "Web Platform",
        "Lead Capture UX"
      ],
      "rating": 5,
      "detailTags": [
        "Property",
        "Real Estate",
        "Lead Capture",
        "WordPress",
        "Animation",
        "Google Maps",
        "Icon",
        "Hospitality",
        "Web Platform",
        "Lead Capture UX"
      ],
      "developmentDate": "2016",
      "badge": "PropTech"
    },
    {
      "title": "High Ticket Solutions",
      "src": "/assets/projects/highticketsolutions.png",
      "description": "High Ticket Solutions is a digital product focused on service presentation, credibility, and stronger lead-generation flows. I worked on improving information architecture, interface clarity, and the overall user journey so the experience communicates value more clearly and supports easier action.",
      "tags": [
        "Webflow",
        "Dark Mode",
        "Animation",
        "Business",
        "Marketing Site",
        "Lead Generation",
        "Service Business",
        "Web Experience"
      ],
      "href": "https://www.highticketsolutions.com/",
      "categories": [
        "Business"
      ],
      "image": "/assets/projects/highticketsolutions.png",
      "stackTags": [
        "Webflow",
        "Web Platform",
        "Responsive UI"
      ],
      "rating": 5,
      "detailTags": [
        "Marketing Site",
        "Lead Generation",
        "Service Business",
        "Webflow",
        "Dark Mode",
        "Animation",
        "Business",
        "Web Experience",
        "Web Platform",
        "Responsive UI"
      ],
      "developmentDate": "2023",
      "badge": "UI/UX"
    },
    {
      "title": "IT-World",
      "src": "/assets/projects/it-world.png",
      "description": "IT-World is a digital product focused on service presentation, credibility, and stronger lead-generation flows. I worked on improving information architecture, interface clarity, and the overall user journey so the experience communicates value more clearly and supports easier action.",
      "tags": [
        "WordPress",
        "Bootstrap",
        "SEO",
        "Animation",
        "Marketing Site",
        "Lead Generation",
        "Service Business",
        "Web Experience"
      ],
      "href": "https://it-world.ae/",
      "categories": [
        "Business"
      ],
      "image": "/assets/projects/it-world.png",
      "stackTags": [
        "WordPress",
        "Bootstrap",
        "Web Platform",
        "Responsive UI"
      ],
      "rating": 4.6,
      "detailTags": [
        "Marketing Site",
        "Lead Generation",
        "Service Business",
        "WordPress",
        "Bootstrap",
        "SEO",
        "Animation",
        "Web Experience",
        "Web Platform",
        "Responsive UI"
      ],
      "developmentDate": "2018",
      "badge": "Featured"
    },
    {
      "title": "NABA Digital",
      "src": "/assets/projects/nabadigital.png",
      "description": "NABA Digital is a digital product focused on AI-assisted workflows, automation, and clearer product guidance. I worked on improving information architecture, interface clarity, and the overall user journey so the experience communicates value more clearly and supports easier action.",
      "tags": [
        "WordPress",
        "Elementor",
        "Animation",
        "Marketing Site",
        "Lead Generation",
        "Service Business",
        "Agency",
        "Web Experience"
      ],
      "href": "https://nabadigital.com/",
      "categories": [
        "Business"
      ],
      "image": "/assets/projects/nabadigital.png",
      "stackTags": [
        "WordPress",
        "Elementor",
        "Web Platform",
        "Responsive UI"
      ],
      "rating": 5,
      "detailTags": [
        "Marketing Site",
        "Lead Generation",
        "Service Business",
        "WordPress",
        "Elementor",
        "Animation",
        "Agency",
        "Web Experience",
        "Web Platform",
        "Responsive UI"
      ],
      "developmentDate": "2017",
      "badge": "Agency"
    },
    {
      "title": "NexMuv",
      "src": "/assets/projects/nexmuv.png",
      "description": "NexMuv is a digital product focused on AI-assisted workflows, automation, and clearer product guidance. I worked on improving information architecture, interface clarity, and the overall user journey so the experience communicates value more clearly and supports easier action.",
      "tags": [
        "React",
        "TailwindCSS",
        "Responsive Design",
        "Moving",
        "Business",
        "Marketing Site",
        "Lead Generation",
        "Service Business"
      ],
      "href": "https://nexmuv.com/",
      "categories": [
        "Business"
      ],
      "image": "/assets/projects/nexmuv.png",
      "stackTags": [
        "React",
        "Node.js",
        "MongoDB",
        "Tailwind CSS",
        "TailwindCSS",
        "Web Platform"
      ],
      "rating": 5,
      "detailTags": [
        "Marketing Site",
        "Lead Generation",
        "Service Business",
        "React",
        "TailwindCSS",
        "Responsive Design",
        "Moving",
        "Business",
        "Node.js",
        "MongoDB"
      ],
      "developmentDate": "2024",
      "badge": "UI/UX"
    },
    {
      "title": "Northwick Cyber",
      "src": "/assets/projects/northwickcyber.png",
      "description": "Northwick Cyber is an e-commerce experience focused on service presentation, credibility, and stronger lead-generation flows. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "tags": [
        "WooCommerce",
        "Elementor",
        "Live Chat",
        "Information Services",
        "Marketing Site",
        "Lead Generation",
        "Service Business",
        "E-commerce"
      ],
      "href": "https://northwickcyber.com/",
      "categories": [
        "Business"
      ],
      "image": "/assets/projects/northwickcyber.png",
      "stackTags": [
        "WooCommerce",
        "Elementor",
        "Responsive UI"
      ],
      "rating": 5,
      "detailTags": [
        "Marketing Site",
        "Lead Generation",
        "Service Business",
        "WooCommerce",
        "Elementor",
        "Live Chat",
        "Information Services",
        "E-commerce",
        "Responsive UI",
        "Conversion-Focused UX"
      ],
      "developmentDate": "2022",
      "badge": "Store"
    },
    {
      "title": "Odyssey Ha Giang Loop",
      "src": "/assets/projects/odysseyhagiangloop.png",
      "description": "Odyssey Ha Giang Loop is a digital product focused on travel planning, booking, and destination discovery. I worked on improving information architecture, interface clarity, and the overall user journey so the experience communicates value more clearly and supports easier action.",
      "tags": [
        "Open Graph",
        "Travel",
        "Live Chat",
        "Live Call",
        "Planning",
        "Bookings",
        "Web Experience"
      ],
      "href": "https://www.odysseyhagiangloop.com/",
      "categories": [
        "Business"
      ],
      "image": "/assets/projects/odysseyhagiangloop.png",
      "stackTags": [
        "React",
        "Node.js",
        "MongoDB",
        "Web Platform",
        "Responsive UI"
      ],
      "rating": 5,
      "detailTags": [
        "Travel",
        "Planning",
        "Bookings",
        "Open Graph",
        "Live Chat",
        "Live Call",
        "Web Experience",
        "React",
        "Node.js",
        "MongoDB"
      ],
      "developmentDate": "2016",
      "badge": "UI/UX"
    },
    {
      "title": "Rolls Right Driving School",
      "src": "/assets/projects/rollsrightdrivingschool.png",
      "description": "Rolls Right Driving School is an e-commerce experience focused on AI-assisted workflows, automation, and clearer product guidance. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "tags": [
        "WordPress",
        "Driving School",
        "Car",
        "Animation",
        "Responsive Design",
        "Marketing Site",
        "Lead Generation",
        "Service Business"
      ],
      "href": "https://rollsrightdrivingschool.ca/",
      "categories": [
        "Business"
      ],
      "image": "/assets/projects/rollsrightdrivingschool.png",
      "stackTags": [
        "WordPress",
        "Responsive UI"
      ],
      "rating": 5,
      "detailTags": [
        "Marketing Site",
        "Lead Generation",
        "Service Business",
        "WordPress",
        "Driving School",
        "Car",
        "Animation",
        "Responsive Design",
        "Responsive UI",
        "Conversion-Focused UX"
      ],
      "developmentDate": "2017",
      "badge": "Store"
    },
    {
      "title": "Sea Green Hotel",
      "src": "/assets/projects/seagreenhotel.png",
      "description": "Sea Green Hotel is a property-focused product built around property discovery, listing clarity, and lead capture. I worked on improving listing presentation, navigation, and inquiry-oriented UX so visitors can understand the offer quickly and move toward action with less friction.",
      "tags": [
        "Hotel Booking",
        "Laravel",
        "PHP",
        "Property",
        "Real Estate",
        "Lead Capture",
        "Hospitality"
      ],
      "href": "https://www.seagreenhotel.com/",
      "categories": [
        "Business"
      ],
      "image": "/assets/projects/seagreenhotel.png",
      "stackTags": [
        "Laravel",
        "PHP",
        "MySQL",
        "Web Platform",
        "Lead Capture UX"
      ],
      "rating": 5,
      "detailTags": [
        "Property",
        "Real Estate",
        "Lead Capture",
        "Hotel Booking",
        "Laravel",
        "PHP",
        "Hospitality",
        "MySQL",
        "Web Platform",
        "Lead Capture UX"
      ],
      "developmentDate": "2021",
      "badge": "PropTech"
    },
    {
      "title": "Universal Basic Income",
      "src": "/assets/projects/universalbasicincome.png",
      "description": "Universal Basic Income is a digital product focused on service presentation, credibility, and stronger lead-generation flows. I worked on improving information architecture, interface clarity, and the overall user journey so the experience communicates value more clearly and supports easier action.",
      "tags": [
        "Business Site",
        "Marketing Site",
        "Lead Generation",
        "Service Business",
        "Web Experience"
      ],
      "href": "https://universalbasicincome.com/",
      "categories": [
        "Business"
      ],
      "image": "/assets/projects/universalbasicincome.png",
      "stackTags": [
        "React",
        "Node.js",
        "MongoDB",
        "Web Platform",
        "Responsive UI"
      ],
      "rating": 5,
      "detailTags": [
        "Marketing Site",
        "Lead Generation",
        "Service Business",
        "Business Site",
        "Web Experience",
        "React",
        "Node.js",
        "MongoDB",
        "Web Platform",
        "Responsive UI"
      ],
      "developmentDate": "2017",
      "badge": "UI/UX"
    },
    {
      "title": "WebRowdy",
      "src": "/assets/projects/webrowdy.png",
      "description": "WebRowdy is a digital product focused on service presentation, credibility, and stronger lead-generation flows. I worked on improving information architecture, interface clarity, and the overall user journey so the experience communicates value more clearly and supports easier action.",
      "tags": [
        "WordPress",
        "LiteSpeed",
        "Digital Marketing",
        "Marketing Site",
        "Lead Generation",
        "Service Business",
        "Web Experience"
      ],
      "href": "https://webrowdy.com/",
      "categories": [
        "Business"
      ],
      "image": "/assets/projects/webrowdy.png",
      "stackTags": [
        "WordPress",
        "LiteSpeed",
        "Web Platform",
        "Responsive UI"
      ],
      "rating": 5,
      "detailTags": [
        "Marketing Site",
        "Lead Generation",
        "Service Business",
        "WordPress",
        "LiteSpeed",
        "Digital Marketing",
        "Web Experience",
        "Web Platform",
        "Responsive UI"
      ],
      "developmentDate": "2025",
      "badge": "Featured"
    },
    {
      "title": "MeetWithMe.ai",
      "src": "/assets/projects/MeetWithMe.png",
      "description": "MeetWithMe.ai is an AI-driven product focused on travel planning, booking, and destination discovery. I worked on clearer workflow presentation, better information architecture, and more intuitive UX around automation-oriented features and user actions.",
      "tags": [
        "Chat Platform",
        "AI Chatbot",
        "AI Product",
        "Automation",
        "Conversational UX",
        "SaaS",
        "AI"
      ],
      "href": "https://www.meetwithme.ai/",
      "rating": 4.8,
      "categories": [
        "AI",
        "Web Apps"
      ],
      "image": "/assets/projects/MeetWithMe.png",
      "stackTags": [
        "React",
        "Node.js",
        "MongoDB",
        "OpenAI",
        "AI Product UX",
        "Conversational UX"
      ],
      "detailTags": [
        "AI Product",
        "Automation",
        "Conversational UX",
        "SaaS",
        "Chat Platform",
        "AI Chatbot",
        "AI",
        "React",
        "Node.js",
        "MongoDB"
      ],
      "developmentDate": "2022",
      "badge": "AI"
    },
    {
      "title": "Twym",
      "src": "/assets/projects/twym.png",
      "description": "Twym is an AI-driven product focused on AI-assisted workflows, automation, and clearer product guidance. I worked on clearer workflow presentation, better information architecture, and more intuitive UX around automation-oriented features and user actions.",
      "tags": [
        "React",
        "Next.js",
        "Custom Theme",
        "AI Product",
        "Automation",
        "Conversational UX",
        "Marketing Site",
        "AI"
      ],
      "href": "https://www.twym.com/",
      "categories": [
        "AI",
        "Business"
      ],
      "image": "/assets/projects/twym.png",
      "stackTags": [
        "Next.js",
        "Node.js",
        "MongoDB",
        "React",
        "AI Product UX",
        "Workflow Automation"
      ],
      "rating": 5,
      "detailTags": [
        "AI Product",
        "Automation",
        "Conversational UX",
        "Marketing Site",
        "React",
        "Next.js",
        "Custom Theme",
        "AI",
        "Node.js",
        "MongoDB"
      ],
      "developmentDate": "2023",
      "badge": "AI"
    },
    {
      "title": "10X Traders",
      "src": "/assets/projects/10xtraders.png",
      "description": "10X Traders is an AI-driven product focused on financial workflows, trust, and higher-signal product UX. I worked on clearer workflow presentation, better information architecture, and more intuitive UX around automation-oriented features and user actions.",
      "tags": [
        "React",
        "Dark Mode",
        "AI",
        "Invest",
        "Trading",
        "Finance",
        "Execution"
      ],
      "href": "https://10xtraders.ai/",
      "categories": [
        "Finance",
        "Business"
      ],
      "image": "/assets/projects/10xtraders.png",
      "stackTags": [
        "React",
        "Node.js",
        "PostgreSQL",
        "AI Product UX"
      ],
      "rating": 5,
      "detailTags": [
        "Trading",
        "Finance",
        "Execution",
        "React",
        "Dark Mode",
        "AI",
        "Invest",
        "Node.js",
        "PostgreSQL",
        "AI Product UX"
      ],
      "developmentDate": "2018",
      "badge": "AI"
    },
    {
      "title": "Coast",
      "src": "/assets/projects/coastpay.png",
      "description": "Coast is a finance-oriented product focused on delivery logistics and fast transaction flows. I worked on strengthening trust signals, clarifying key user journeys, and refining the interface so complex flows feel cleaner and easier to follow.",
      "tags": [
        "React",
        "Next.js",
        "TailwindCSS",
        "Business",
        "Chat",
        "B2B Fintech",
        "Expense Management",
        "Fuel Cards"
      ],
      "href": "https://coastpay.com/",
      "categories": [
        "Finance",
        "Web Apps"
      ],
      "image": "/assets/projects/coastpay.png",
      "stackTags": [
        "Next.js",
        "Node.js",
        "PostgreSQL",
        "React",
        "Stripe",
        "AWS"
      ],
      "rating": 5,
      "detailTags": [
        "B2B Fintech",
        "Expense Management",
        "Fuel Cards",
        "Fleet Operations",
        "React",
        "Next.js",
        "TailwindCSS",
        "Business",
        "Chat",
        "Node.js"
      ],
      "developmentDate": "2020",
      "badge": "Fintech"
    },
    {
      "title": "Emergent Ventures",
      "src": "/assets/projects/emergentventures.png",
      "description": "Emergent Ventures is an AI-driven product focused on AI-assisted workflows, automation, and clearer product guidance. I worked on clearer workflow presentation, better information architecture, and more intuitive UX around automation-oriented features and user actions.",
      "tags": [
        "WordPress",
        "Astra",
        "Elementor",
        "Google Maps",
        "Corporate Venture Capital",
        "Startup Investment",
        "AI Investment",
        "AI"
      ],
      "href": "https://emergentventures.vc/",
      "categories": [
        "Finance",
        "Business"
      ],
      "image": "/assets/projects/emergentventures.png",
      "stackTags": [
        "Bootstrap",
        "jQuery",
        "WordPress",
        "Elementor",
        "AI Product UX",
        "Workflow Automation"
      ],
      "rating": 5,
      "detailTags": [
        "Corporate Venture Capital",
        "Startup Investment",
        "AI Investment",
        "WordPress",
        "Astra",
        "Elementor",
        "Google Maps",
        "AI",
        "Bootstrap",
        "jQuery"
      ],
      "developmentDate": "2016",
      "badge": "AI"
    },
    {
      "title": "Option Premium",
      "src": "/assets/projects/optionpremium.png",
      "description": "Option Premium is a finance-oriented product focused on financial workflows, trust, and higher-signal product UX. I worked on strengthening trust signals, clarifying key user journeys, and refining the interface so complex flows feel cleaner and easier to follow.",
      "tags": [
        "WordPress",
        "Elementor",
        "Graphic Design",
        "Business",
        "Video Calls",
        "Fintech",
        "Financial Services",
        "Transactions"
      ],
      "href": "https://optionpremium.llc/",
      "categories": [
        "Finance",
        "Business"
      ],
      "image": "/assets/projects/optionpremium.png",
      "stackTags": [
        "WordPress",
        "Elementor",
        "Product UX"
      ],
      "rating": 5,
      "detailTags": [
        "Fintech",
        "Financial Services",
        "Transactions",
        "Marketing Site",
        "WordPress",
        "Elementor",
        "Graphic Design",
        "Business",
        "Video Calls",
        "Product UX"
      ],
      "developmentDate": "2017",
      "badge": "Fintech"
    },
    {
      "title": "Become Unbreakable",
      "src": "/assets/projects/portrait.png",
      "description": "Become Unbreakable is a mobile product focused on health, fitness, and everyday task-driven mobile use. I worked on improving usability, task flow clarity, and everyday mobile interactions so the experience feels intuitive, responsive, and easier to navigate.",
      "tags": [
        "Healthcare",
        "Live Chat",
        "Mobile App",
        "Patient Experience",
        "Wellness",
        "Travel App",
        "Mobile UX",
        "Fitness Tracking"
      ],
      "href": "https://becomeunbreakable.com",
      "categories": [
        "Health"
      ],
      "image": "/assets/projects/becomeunbreakable.png",
      "stackTags": [
        "Node.js",
        "MongoDB",
        "Real-Time Interaction"
      ],
      "rating": 5,
      "detailTags": [
        "Healthcare",
        "Patient Experience",
        "Wellness",
        "Live Chat",
        "Mobile App",
        "Travel App",
        "Mobile UX",
        "Fitness Tracking",
        "Node.js",
        "MongoDB"
      ],
      "developmentDate": "2023",
      "badge": "iOS/Travel"
    },
    {
      "title": "Jason Ruedy",
      "src": "/assets/projectsportrait.png",
      "description": "Jason Ruedy is an e-commerce experience focused on health, fitness, and everyday task-driven mobile use. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "tags": [
        "Portfolio",
        "WordPress",
        "Elementor",
        "Live Streaming",
        "Social",
        "Creators",
        "Healthcare",
        "E-commerce"
      ],
      "href": "https://jasonruedy.com/",
      "categories": [
        "Health",
        "Portfolio"
      ],
      "image": "/assets/projects/jasonruedy.png",
      "stackTags": [
        "WordPress",
        "Elementor",
        "Responsive UI"
      ],
      "rating": 5,
      "detailTags": [
        "Live Streaming",
        "Social",
        "Creators",
        "Healthcare",
        "Portfolio",
        "WordPress",
        "Elementor",
        "E-commerce",
        "Responsive UI",
        "Conversion-Focused UX"
      ],
      "developmentDate": "2022",
      "badge": "Store"
    },
    {
      "title": "ERA Estate",
      "src": "/assets/projects/era-estate-real-estate-platform.png",
      "description": "ERA Estate is a property-focused product built around property discovery, listing clarity, and lead capture. I worked on improving listing presentation, navigation, and inquiry-oriented UX so visitors can understand the offer quickly and move toward action with less friction.",
      "tags": [
        "Open Graph",
        "Three.js",
        "Animation",
        "Real-Estate",
        "Housing",
        "Luxury Residential Development",
        "Property Showcase",
        "Art Deco Residences"
      ],
      "href": "https://era.estate/",
      "rating": 5,
      "categories": [
        "Real Estate"
      ],
      "image": "/assets/projects/era-estate-real-estate-platform.png",
      "stackTags": [
        "Three.js",
        "Web Storefront",
        "Responsive UI"
      ],
      "detailTags": [
        "Luxury Residential Development",
        "Property Showcase",
        "Art Deco Residences",
        "Open Graph",
        "Three.js",
        "Animation",
        "Real-Estate",
        "Housing",
        "Web Storefront",
        "Responsive UI"
      ],
      "developmentDate": "2018",
      "badge": "PropTech"
    },
    {
      "title": "FazWaz Philippines",
      "src": "/assets/projects/portrait.png",
      "description": "FazWaz Philippines is a property-focused product built around property discovery, listing clarity, and lead capture. I worked on improving listing presentation, navigation, and inquiry-oriented UX so visitors can understand the offer quickly and move toward action with less friction.",
      "tags": [
        "Vue.js",
        "Laravel",
        "Real Estate",
        "Property Marketplace",
        "PropTech",
        "Brokerage",
        "Market Data",
        "Lead Capture"
      ],
      "href": "https://www.fazwaz.ph/",
      "categories": [
        "Real Estate",
        "Web Apps"
      ],
      "image": "/assets/projects/fazwaz.png",
      "stackTags": [
        "Laravel",
        "MySQL",
        "Vue.js",
        "Web Storefront",
        "Responsive UI"
      ],
      "rating": 4.7,
      "detailTags": [
        "Property Marketplace",
        "PropTech",
        "Brokerage",
        "Market Data",
        "Vue.js",
        "Laravel",
        "Real Estate",
        "Lead Capture",
        "MySQL",
        "Web Storefront"
      ],
      "developmentDate": "2015",
      "badge": "PropTech"
    },
    {
      "title": "Lumara",
      "src": "/assets/projects/portrait.png",
      "description": "Lumara is a property-focused product built around property discovery, listing clarity, and lead capture. I worked on improving listing presentation, navigation, and inquiry-oriented UX so visitors can understand the offer quickly and move toward action with less friction.",
      "tags": [
        "Webflow",
        "Animation",
        "Housing",
        "Construction",
        "Real Estate",
        "Property",
        "Lead Capture"
      ],
      "href": "https://www.lumara.com/",
      "categories": [
        "Real Estate",
        "Business"
      ],
      "image": "/assets/projects/lumara.png",
      "stackTags": [
        "Webflow",
        "Web Platform",
        "Lead Capture UX"
      ],
      "rating": 5,
      "detailTags": [
        "Property",
        "Real Estate",
        "Lead Capture",
        "Webflow",
        "Animation",
        "Housing",
        "Construction",
        "Web Platform",
        "Lead Capture UX",
        "Inquiry Flow"
      ],
      "developmentDate": "2018",
      "badge": "PropTech"
    },
    {
      "title": "Mea Suna",
      "src": "/assets/projects/portrait.png",
      "description": "Mea Suna is a property-focused product built around property discovery, listing clarity, and lead capture. I worked on improving listing presentation, navigation, and inquiry-oriented UX so visitors can understand the offer quickly and move toward action with less friction.",
      "tags": [
        "Webflow",
        "Animation",
        "Strong Advertise",
        "Hotel Booking",
        "Property Search",
        "Listings",
        "Lead Generation",
        "Marketing Site"
      ],
      "href": "https://www.measuna.com/",
      "categories": [
        "Real Estate",
        "Business"
      ],
      "image": "/assets/projects/portrait.png",
      "stackTags": [
        "Webflow",
        "Web Platform",
        "Lead Capture UX"
      ],
      "rating": 5,
      "detailTags": [
        "Property Search",
        "Listings",
        "Lead Generation",
        "Marketing Site",
        "Webflow",
        "Animation",
        "Strong Advertise",
        "Hotel Booking",
        "Web Platform",
        "Lead Capture UX"
      ],
      "developmentDate": "2016",
      "badge": "PropTech"
    },
    {
      "title": "Property Solutions Hua Hin",
      "src": "/assets/projects/property-solutions-hua-hin.png",
      "description": "Property Solutions Hua Hin is a property-focused product built around property discovery, listing clarity, and lead capture. I worked on improving listing presentation, navigation, and inquiry-oriented UX so visitors can understand the offer quickly and move toward action with less friction.",
      "tags": [
        "WordPress",
        "WhatsApp Chat",
        "Elementor",
        "Bootstrap",
        "Real-Estate",
        "Property",
        "Real Estate",
        "Lead Capture"
      ],
      "href": "https://propertysolutionshuahin.com/",
      "categories": [
        "Real Estate",
        "Business"
      ],
      "image": "/assets/projects/property-solutions-hua-hin.png",
      "stackTags": [
        "WordPress",
        "Elementor",
        "Bootstrap",
        "Web Platform",
        "Lead Capture UX"
      ],
      "rating": 5,
      "detailTags": [
        "Property",
        "Real Estate",
        "Lead Capture",
        "WordPress",
        "WhatsApp Chat",
        "Elementor",
        "Bootstrap",
        "Real-Estate",
        "Web Platform",
        "Lead Capture UX"
      ],
      "developmentDate": "2017",
      "badge": "PropTech"
    },
    {
      "title": "Stay Parker Chase",
      "src": "/assets/projects/portrait.png",
      "description": "Stay Parker Chase is a property-focused product built around property discovery, listing clarity, and lead capture. I worked on improving listing presentation, navigation, and inquiry-oriented UX so visitors can understand the offer quickly and move toward action with less friction.",
      "tags": [
        "Hotel Booking",
        "Squarespace",
        "Property Search",
        "Listings",
        "Lead Generation",
        "Marketing Site",
        "Real Estate",
        "Lead Capture"
      ],
      "href": "https://www.stayparkerchase.com/",
      "categories": [
        "Real Estate",
        "Business"
      ],
      "image": "/assets/projects/stayparkerchase.png",
      "stackTags": [
        "Squarespace",
        "Web Platform",
        "Lead Capture UX"
      ],
      "rating": 5,
      "detailTags": [
        "Property Search",
        "Listings",
        "Lead Generation",
        "Marketing Site",
        "Hotel Booking",
        "Squarespace",
        "Real Estate",
        "Lead Capture",
        "Web Platform",
        "Lead Capture UX"
      ],
      "developmentDate": "2019",
      "badge": "PropTech"
    },
    {
      "title": "VAM Construction",
      "src": "/assets/projects/vam-construction-inc.png",
      "description": "VAM Construction is a mobile product focused on property discovery, listing clarity, and lead capture. I worked on improving usability, task flow clarity, and everyday mobile interactions so the experience feels intuitive, responsive, and easier to navigate.",
      "tags": [
        "Alpine.js",
        "Real-Estate Business Company",
        "Portfolio",
        "Personal Brand",
        "Lead Generation",
        "Construction",
        "Property Search",
        "Listing Discovery"
      ],
      "href": "https://vamconstructioninc.com/",
      "categories": [
        "Real Estate",
        "Portfolio"
      ],
      "image": "/assets/projects/vam-construction-inc.png",
      "stackTags": [
        "React",
        "Alpine.js"
      ],
      "rating": 5,
      "detailTags": [
        "Portfolio",
        "Personal Brand",
        "Lead Generation",
        "Construction",
        "Alpine.js",
        "Real-Estate Business Company",
        "Property Search",
        "Listing Discovery",
        "React",
        "Saved Searches"
      ],
      "developmentDate": "2025",
      "badge": "Mobile/PropTech"
    },
    {
      "title": "Vita Architecture",
      "src": "/assets/projects/portrait.png",
      "description": "Vita Architecture is a property-focused product built around property discovery, listing clarity, and lead capture. I worked on improving listing presentation, navigation, and inquiry-oriented UX so visitors can understand the offer quickly and move toward action with less friction.",
      "tags": [
        "Vue.js",
        "Nuxt.js",
        "Animation",
        "Typography",
        "Design Studio",
        "Architecture",
        "Design",
        "Showcase"
      ],
      "href": "https://vitaarchitecture.com/",
      "categories": [
        "Real Estate",
        "Portfolio"
      ],
      "image": "/assets/projects/vitaarchitecture.png",
      "stackTags": [
        "Vue.js",
        "Nuxt.js",
        "Web Platform",
        "Lead Capture UX"
      ],
      "rating": 5,
      "detailTags": [
        "Architecture",
        "Design",
        "Showcase",
        "Vue.js",
        "Nuxt.js",
        "Animation",
        "Typography",
        "Design Studio",
        "Web Platform",
        "Lead Capture UX"
      ],
      "developmentDate": "2017",
      "badge": "PropTech"
    },
    {
      "title": "Aqua Forge Buddy",
      "src": "/assets/projects/Aqua Forge Buddy.png",
      "description": "Aqua Forge Buddy is a digital product focused on clear product communication and practical user flows. I worked on improving information architecture, interface clarity, and the overall user journey so the experience communicates value more clearly and supports easier action.",
      "tags": [
        "React",
        "Maps",
        "Localization",
        "Monitoring",
        "SaaS",
        "Workflow Tools",
        "Dashboard UX",
        "Web Experience"
      ],
      "href": "https://aqua-forge-buddy.lovable.app/",
      "categories": [
        "Web Apps"
      ],
      "image": "/assets/projects/Aqua Forge Buddy.png",
      "stackTags": [
        "React",
        "Node.js",
        "MongoDB",
        "Web Platform",
        "Responsive UI"
      ],
      "rating": 5,
      "detailTags": [
        "SaaS",
        "Workflow Tools",
        "Dashboard UX",
        "React",
        "Maps",
        "Localization",
        "Monitoring",
        "Web Experience",
        "Node.js",
        "MongoDB"
      ],
      "developmentDate": "2025",
      "badge": "Dashboard"
    },
    {
      "title": "IMVU Retro Server Platform",
      "src": "/assets/projects/imvu.png",
      "description": "IMVU Retro Server Platform is a digital experience focused on interactive experiences, engagement, and intuitive product flows. I worked on interaction flow, clearer feature communication, and more intuitive navigation so the product feels easier to understand and more engaging to use.",
      "tags": [
        "Oscommerce",
        "Svelte",
        "Game Server",
        "Darkmode",
        "SaaS",
        "Workflow Tools",
        "Dashboard UX",
        "Marketing Site"
      ],
      "href": "https://secure.imvu.com",
      "categories": [
        "Web Apps",
        "Business"
      ],
      "image": "/assets/projects/imvu.png",
      "stackTags": [
        "Svelte",
        "Node.js",
        "MongoDB",
        "Web Platform",
        "Responsive UI"
      ],
      "rating": 5,
      "detailTags": [
        "SaaS",
        "Workflow Tools",
        "Dashboard UX",
        "Marketing Site",
        "Oscommerce",
        "Svelte",
        "Game Server",
        "Darkmode",
        "Node.js",
        "MongoDB"
      ],
      "developmentDate": "2016",
      "badge": "Featured"
    },
    {
      "title": "SBX Cars",
      "src": "/assets/projects/sbxcars.png",
      "description": "SBX Cars is an e-commerce experience focused on AI-assisted workflows, automation, and clearer product guidance. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "tags": [
        "AWS",
        "React",
        "Next.js",
        "TailwindCSS",
        "Online Auctions",
        "Automotive Marketplace",
        "Luxury Vehicles",
        "Collectibles"
      ],
      "href": "https://sbxcars.com/",
      "categories": [
        "Web Apps",
        "Business"
      ],
      "image": "/assets/projects/sbxcars.png",
      "stackTags": [
        "Node.js",
        "PostgreSQL",
        "AWS",
        "React",
        "Next.js",
        "TailwindCSS"
      ],
      "rating": 5,
      "detailTags": [
        "Online Auctions",
        "Automotive Marketplace",
        "Luxury Vehicles",
        "Collectibles",
        "AWS",
        "React",
        "Next.js",
        "TailwindCSS",
        "Node.js",
        "PostgreSQL"
      ],
      "developmentDate": "2024",
      "badge": "Store"
    },
    {
      "title": "Volex",
      "src": "/assets/projects/volex.png",
      "description": "Volex is a property-focused product built around AI-assisted workflows, automation, and clearer product guidance. I worked on improving listing presentation, navigation, and inquiry-oriented UX so visitors can understand the offer quickly and move toward action with less friction.",
      "tags": [
        "Umbraco CMS",
        "Business Site",
        "Architecture",
        "Design",
        "Showcase",
        "Real Estate",
        "Lead Capture"
      ],
      "href": "https://www.volex.com/",
      "categories": [
        "Web Apps",
        "Business"
      ],
      "image": "/assets/projects/volex.png",
      "stackTags": [
        "Umbraco CMS",
        "Web Platform",
        "Lead Capture UX"
      ],
      "rating": 4.9,
      "detailTags": [
        "Architecture",
        "Design",
        "Showcase",
        "Umbraco CMS",
        "Business Site",
        "Real Estate",
        "Lead Capture",
        "Web Platform",
        "Lead Capture UX",
        "Inquiry Flow"
      ],
      "developmentDate": "2020",
      "badge": "PropTech"
    },
    {
      "title": "Watch Wise",
      "src": "/assets/projects/Watch Wise.png",
      "description": "Watch Wise is a property-focused product built around premium retail and product presentation. I worked on improving listing presentation, navigation, and inquiry-oriented UX so visitors can understand the offer quickly and move toward action with less friction.",
      "tags": [
        "React",
        "Next.js",
        "TailwindCSS",
        "Dark Mode",
        "Marketing",
        "SaaS",
        "Workflow Tools",
        "Dashboard UX"
      ],
      "href": "https://watch-wise-7t72.vercel.app/",
      "categories": [
        "Web Apps"
      ],
      "image": "/assets/projects/Watch Wise.png",
      "stackTags": [
        "Next.js",
        "Node.js",
        "MongoDB",
        "React",
        "Tailwind CSS",
        "TailwindCSS"
      ],
      "rating": 5,
      "detailTags": [
        "SaaS",
        "Workflow Tools",
        "Dashboard UX",
        "React",
        "Next.js",
        "TailwindCSS",
        "Dark Mode",
        "Marketing",
        "Node.js",
        "MongoDB"
      ],
      "developmentDate": "2018",
      "badge": "PropTech"
    },
    {
      "title": "8 Ball Pool",
      "src": "/assets/projects/8 Ball Pool.png",
      "description": "8 Ball Pool is a mobile product focused on travel planning, booking, and destination discovery. I worked on improving usability, task flow clarity, and everyday mobile interactions so the experience feels intuitive, responsive, and easier to navigate.",
      "tags": [
        "Mobile Game",
        "Multiplayer",
        "PvP",
        "Leaderboards",
        "Real-time",
        "Sports Game",
        "Billiards",
        "Competitive Multiplayer"
      ],
      "href": "https://play.google.com/store/apps/details?id=com.miniclip.eightballpool",
      "androidUrl": "https://play.google.com/store/apps/details?id=com.miniclip.eightballpool",
      "iosUrl": "https://apps.apple.com/us/app/8-ball-pool/id543186831",
      "categories": [
        "Mobile"
      ],
      "image": "/assets/projects/8 Ball Pool.png",
      "stackTags": [
        "iOS",
        "Android"
      ],
      "rating": 5,
      "links": [
        {
          "label": "iOS",
          "url": "https://apps.apple.com/us/app/8-ball-pool/id543186831",
          "platform": "iOS"
        },
        {
          "label": "Android",
          "url": "https://play.google.com/store/apps/details?id=com.miniclip.eightballpool",
          "platform": "Android"
        }
      ],
      "detailTags": [
        "Sports Game",
        "Billiards",
        "Multiplayer",
        "Competitive Multiplayer",
        "Mobile Game",
        "PvP",
        "Leaderboards",
        "Real-time",
        "iOS",
        "Android"
      ],
      "developmentDate": "2015",
      "badge": "iOS/Travel"
    },
    {
      "title": "Bigo Live",
      "src": "/assets/projects/Bigo Live.png",
      "description": "Bigo Live is a mobile product focused on travel planning, booking, and destination discovery. I worked on improving usability, task flow clarity, and everyday mobile interactions so the experience feels intuitive, responsive, and easier to navigate.",
      "tags": [
        "Mobile App",
        "Live Streaming",
        "Video",
        "Voice",
        "Real-time",
        "Social",
        "Voice & Video",
        "Creator Platform"
      ],
      "href": "https://play.google.com/store/apps/details?id=sg.bigo.live&hl=en",
      "rating": 5,
      "androidUrl": "https://play.google.com/store/apps/details?id=sg.bigo.live&hl=en",
      "iosUrl": "https://apps.apple.com/us/app/bigo-live-live-stream-go-live/id1077137248",
      "categories": [
        "Mobile"
      ],
      "image": "/assets/projects/Bigo Live.png",
      "stackTags": [
        "iOS",
        "Android",
        "Real-Time Interaction"
      ],
      "links": [
        {
          "label": "iOS",
          "url": "https://apps.apple.com/us/app/bigo-live-live-stream-go-live/id1077137248",
          "platform": "iOS"
        },
        {
          "label": "Android",
          "url": "https://play.google.com/store/apps/details?id=sg.bigo.live&hl=en",
          "platform": "Android"
        }
      ],
      "detailTags": [
        "Live Streaming",
        "Social",
        "Voice & Video",
        "Creator Platform",
        "Mobile App",
        "Video",
        "Voice",
        "Real-time",
        "iOS",
        "Android"
      ],
      "developmentDate": "2016",
      "badge": "iOS/Travel"
    },
    {
      "title": "Chess.com",
      "src": "/assets/projects/Chess.com.png",
      "description": "Chess.com is a mobile product focused on travel planning, booking, and destination discovery. I worked on improving usability, task flow clarity, and everyday mobile interactions so the experience feels intuitive, responsive, and easier to navigate.",
      "tags": [
        "Mobile Game",
        "Chess",
        "PvP",
        "Matchmaking",
        "Ranking",
        "Board Game",
        "Multiplayer",
        "Learning"
      ],
      "href": "https://play.google.com/store/apps/details?id=com.chess",
      "androidUrl": "https://play.google.com/store/apps/details?id=com.chess",
      "iosUrl": "https://apps.apple.com/us/app/chess-play-learn-online/id329218549",
      "categories": [
        "Mobile"
      ],
      "image": "/assets/projects/Chess.com.png",
      "stackTags": [
        "iOS",
        "Android"
      ],
      "rating": 5,
      "links": [
        {
          "label": "iOS",
          "url": "https://apps.apple.com/us/app/chess-play-learn-online/id329218549",
          "platform": "iOS"
        },
        {
          "label": "Android",
          "url": "https://play.google.com/store/apps/details?id=com.chess",
          "platform": "Android"
        }
      ],
      "detailTags": [
        "Board Game",
        "Chess",
        "Multiplayer",
        "Learning",
        "Mobile Game",
        "PvP",
        "Matchmaking",
        "Ranking",
        "iOS",
        "Android"
      ],
      "developmentDate": "2015",
      "badge": "iOS/Travel"
    },
    {
      "title": "Colorex Trade",
      "src": "/assets/projects/Colorex Trade.png",
      "description": "Colorex Trade is a mobile product focused on delivery logistics and fast transaction flows. I worked on improving usability, task flow clarity, and everyday mobile interactions so the experience feels intuitive, responsive, and easier to navigate.",
      "tags": [
        "Mobile App",
        "Ordering",
        "Catalog",
        "Logistics",
        "E-commerce",
        "Shopping",
        "Trade Ordering",
        "Promotions"
      ],
      "href": "https://apps.apple.com/in/app/colorex-trade/id6474099865",
      "iosUrl": "https://apps.apple.com/in/app/colorex-trade/id6474099865",
      "categories": [
        "Mobile",
        "E-commerce"
      ],
      "image": "/assets/projects/Colorex Trade.png",
      "stackTags": [
        "Flutter",
        "Node.js",
        "MongoDB",
        "iOS",
        "Operational Mobile UX"
      ],
      "rating": 5,
      "links": [
        {
          "label": "iOS",
          "url": "https://apps.apple.com/in/app/colorex-trade/id6474099865",
          "platform": "iOS"
        }
      ],
      "detailTags": [
        "Shopping",
        "Trade Ordering",
        "Catalog",
        "Promotions",
        "Mobile App",
        "Ordering",
        "Logistics",
        "E-commerce",
        "Flutter",
        "Node.js"
      ],
      "developmentDate": "2024",
      "badge": "iOS/Travel"
    },
    {
      "title": "Mazoom",
      "src": "/assets/projects/Mazoom.png",
      "description": "Mazoom is a mobile product focused on AI-assisted workflows, automation, and clearer product guidance. I worked on improving usability, task flow clarity, and everyday mobile interactions so the experience feels intuitive, responsive, and easier to navigate.",
      "tags": [
        "Flutter",
        "Mobile App",
        "Invitations",
        "RSVP",
        "Firebase",
        "Events",
        "Guest Management",
        "Android"
      ],
      "href": "https://play.google.com/store/apps/details?id=com.app.mazoom",
      "androidUrl": "https://play.google.com/store/apps/details?id=com.app.mazoom",
      "categories": [
        "Mobile",
        "Business"
      ],
      "image": "/assets/projects/Mazoom.png",
      "stackTags": [
        "Node.js",
        "MongoDB",
        "Flutter",
        "Firebase",
        "Android"
      ],
      "rating": 5,
      "links": [
        {
          "label": "Android",
          "url": "https://play.google.com/store/apps/details?id=com.app.mazoom",
          "platform": "Android"
        }
      ],
      "detailTags": [
        "Events",
        "Invitations",
        "RSVP",
        "Guest Management",
        "Flutter",
        "Mobile App",
        "Firebase",
        "Android",
        "Node.js",
        "MongoDB"
      ],
      "developmentDate": "2016",
      "badge": "UI/UX"
    },
    {
      "title": "MemoNeet",
      "src": "/assets/projects/MemoNeet.png",
      "description": "MemoNeet is a mobile product focused on travel planning, booking, and destination discovery. I worked on improving usability, task flow clarity, and everyday mobile interactions so the experience feels intuitive, responsive, and easier to navigate.",
      "tags": [
        "Mobile App",
        "Education",
        "Exam Prep",
        "Learning",
        "Flutter",
        "NEET Prep",
        "Flashcards",
        "Test Practice"
      ],
      "href": "https://play.google.com/store/apps/details?id=com.adithya.memoneet&pcampaignid=web_share",
      "androidUrl": "https://play.google.com/store/apps/details?id=com.adithya.memoneet&pcampaignid=web_share",
      "categories": [
        "Mobile"
      ],
      "image": "/assets/projects/MemoNeet.png",
      "stackTags": [
        "Node.js",
        "MongoDB",
        "Flutter",
        "Android"
      ],
      "rating": 5,
      "links": [
        {
          "label": "Android",
          "url": "https://play.google.com/store/apps/details?id=com.adithya.memoneet&pcampaignid=web_share",
          "platform": "Android"
        }
      ],
      "detailTags": [
        "Education",
        "NEET Prep",
        "Flashcards",
        "Test Practice",
        "Mobile App",
        "Exam Prep",
        "Learning",
        "Flutter",
        "Node.js",
        "MongoDB"
      ],
      "developmentDate": "2021",
      "badge": "iOS/Travel"
    },
    {
      "title": "SUGO: Voice Chat Party",
      "src": "/assets/projects/SUGO Voice Chat Party.png",
      "description": "SUGO: Voice Chat Party is a mobile product focused on AI-assisted workflows, automation, and clearer product guidance. I worked on improving usability, task flow clarity, and everyday mobile interactions so the experience feels intuitive, responsive, and easier to navigate.",
      "tags": [
        "Flutter",
        "Mobile App",
        "Voice Chat",
        "Real-time",
        "Social",
        "Community",
        "Video Calls",
        "Android"
      ],
      "href": "https://play.google.com/store/apps/details?id=com.voicemaker.android&hl=en",
      "androidUrl": "https://play.google.com/store/apps/details?id=com.voicemaker.android&hl=en",
      "categories": [
        "Mobile"
      ],
      "image": "/assets/projects/SUGO Voice Chat Party.png",
      "stackTags": [
        "Node.js",
        "MongoDB",
        "Flutter",
        "Android",
        "Real-Time Interaction"
      ],
      "rating": 5,
      "links": [
        {
          "label": "Android",
          "url": "https://play.google.com/store/apps/details?id=com.voicemaker.android&hl=en",
          "platform": "Android"
        }
      ],
      "detailTags": [
        "Social",
        "Voice Chat",
        "Community",
        "Video Calls",
        "Flutter",
        "Mobile App",
        "Real-time",
        "Android",
        "Node.js",
        "MongoDB"
      ],
      "developmentDate": "2025",
      "badge": "Mobile App"
    },
    {
      "title": "WhatSub",
      "src": "/assets/projects/WhatSub.png",
      "description": "WhatSub is a mobile product focused on AI-assisted workflows, automation, and clearer product guidance. I worked on improving usability, task flow clarity, and everyday mobile interactions so the experience feels intuitive, responsive, and easier to navigate.",
      "tags": [
        "Mobile App",
        "Subscriptions",
        "Reminders",
        "Finance",
        "Tracking",
        "Cost Sharing",
        "Rentals",
        "Deals"
      ],
      "href": "https://play.google.com/store/apps/details?id=org.grow90.whatsub",
      "androidUrl": "https://play.google.com/store/apps/details?id=org.grow90.whatsub",
      "categories": [
        "Mobile",
        "Finance"
      ],
      "image": "/assets/projects/WhatSub.png",
      "stackTags": [
        "Node.js",
        "MongoDB",
        "Android",
        "In-App Purchases"
      ],
      "rating": 5,
      "links": [
        {
          "label": "Android",
          "url": "https://play.google.com/store/apps/details?id=org.grow90.whatsub",
          "platform": "Android"
        }
      ],
      "detailTags": [
        "Subscriptions",
        "Cost Sharing",
        "Rentals",
        "Deals",
        "Mobile App",
        "Reminders",
        "Finance",
        "Tracking",
        "Node.js",
        "MongoDB"
      ],
      "developmentDate": "2025",
      "badge": "UI/UX"
    },
    {
      "title": "Rev Video Productions",
      "src": "/assets/projects/revvideoproductions.png",
      "description": "Rev Video Productions is a mobile product focused on service presentation, credibility, and stronger lead-generation flows. I worked on improving usability, task flow clarity, and everyday mobile interactions so the experience feels intuitive, responsive, and easier to navigate.",
      "tags": [
        "Hostinger",
        "LiteSpeed",
        "Animation Effect",
        "Portfolio",
        "Personal Brand",
        "Lead Generation"
      ],
      "href": "https://www.revvideoproductions.com/",
      "categories": [
        "Portfolio",
        "Business"
      ],
      "image": "/assets/projects/revvideoproductions.png",
      "stackTags": [
        "React",
        "Next.js",
        "three.js",
        "LiteSpeed"
      ],
      "rating": 4.6,
      "detailTags": [
        "Portfolio",
        "Personal Brand",
        "Lead Generation",
        "Hostinger",
        "LiteSpeed",
        "Animation Effect",
        "React",
        "Next.js",
        "three.js"
      ],
      "developmentDate": "2023",
      "badge": "Portfolio"
    },
    {
      "title": "Live Free Armory",
      "description": "Live Free Armory is an e-commerce experience focused on Live Free Armory’s core user journey and overall product clarity. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "image": "/assets/projects/livefreearmory.png",
      "href": "https://livefreearmory.com",
      "tags": [
        "vue.js rifle shop",
        "Florida",
        "USA",
        "slides",
        "improve product navigation",
        "E-commerce",
        "Online Store",
        "Responsive Shopping"
      ],
      "categories": [
        "E-commerce",
        "Business",
        "Web Apps"
      ],
      "stackTags": [
        "Web Storefront",
        "Responsive UI"
      ],
      "detailTags": [
        "vue.js rifle shop",
        "Florida",
        "USA",
        "slides",
        "improve product navigation",
        "E-commerce",
        "Online Store",
        "Responsive Shopping",
        "Web Storefront"
      ],
      "developmentDate": "May 2024",
      "badge": "Store",
      "rating": 5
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
      "title": "Luca Living",
      "description": "Luca Living is a property-focused product built around property discovery, listing clarity, and lead capture. I worked on improving listing presentation, navigation, and inquiry-oriented UX so visitors can understand the offer quickly and move toward action with less friction.",
      "image": "/assets/projects/lucaliving.png",
      "href": "https://www.lucaliving.com.au",
      "tags": [
        "Angular.js Top UI",
        "UX shopify",
        "filtering",
        "Neto",
        "Real Estate",
        "Lead Capture"
      ],
      "categories": [
        "E-commerce",
        "Real Estate",
        "Business"
      ],
      "stackTags": [
        "Neto",
        "Responsive UI"
      ],
      "detailTags": [
        "Angular.js Top UI",
        "UX shopify",
        "filtering",
        "Neto",
        "Real Estate",
        "Lead Capture",
        "Responsive UI",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Feb 2022",
      "badge": "PropTech",
      "rating": 5
    },
    {
      "title": "Words With Friends 2",
      "description": "Words With Friends 2 is a mobile product focused on interactive experiences, engagement, and intuitive product flows. I worked on improving usability, task flow clarity, and everyday mobile interactions so the experience feels intuitive, responsive, and easier to navigate.",
      "image": "/assets/projects/Words With Friends 2.png",
      "href": null,
      "iosUrl": "https://apps.apple.com/app/words-with-friends-2-word-game/id1196764367",
      "tags": [
        "Gaming",
        "Word Game",
        "Leaderboards",
        "Flutter",
        "iOS"
      ],
      "categories": [
        "Mobile",
        "Gaming"
      ],
      "stackTags": [
        "Flutter",
        "iOS"
      ],
      "detailTags": [
        "Gaming",
        "Word Game",
        "Leaderboards",
        "Flutter",
        "iOS"
      ],
      "developmentDate": "Feb 2022",
      "badge": "Mobile App",
      "rating": 5
    },
    {
      "title": "Atlas Laravel Directory Demo",
      "description": "Atlas Laravel Directory Demo is kept in the portfolio as a design and UX reference rather than presented as shipped client work. I use it to study stronger layout structure, content hierarchy, and reusable interface ideas that can inform future implementations.",
      "image": "/assets/projects/atlas-laravel.png",
      "href": "https://demo.creativeitem.com/atlas-laravel",
      "tags": [
        "real‑estate",
        "beauty",
        "etc. Top theme",
        "Reference",
        "Theme",
        "Admin UI",
        "Portfolio"
      ],
      "categories": [
        "Themes",
        "Hospitality",
        "Web Apps"
      ],
      "stackTags": [
        "Reference",
        "Web Platform",
        "Lead Capture UX"
      ],
      "detailTags": [
        "real‑estate",
        "beauty",
        "etc. Top theme",
        "Reference",
        "Theme",
        "Admin UI",
        "Portfolio",
        "Web Platform",
        "Lead Capture UX",
        "Inquiry Flow"
      ],
      "developmentDate": "May 2025",
      "badge": "Theme",
      "rating": 5,
      "entryType": "theme",
      "recommended": true,
      "overview": "This entry is a curated reference from demo.creativeitem.com, used to study information density, clear dashboard hierarchy, and reusable UI patterns. I use it as design direction when shaping similar portfolio work, especially where clean structure and reusable patterns matter.",
      "contribution": "I did not build this site as client work. I saved it as a recommended reference to analyze dashboard structure, component consistency, and admin UX inspiration before translating those ideas into my own implementations.",
      "details": [
        "Reference type: recommended theme/demo entry, not shipped project work.",
        "Why it is useful: strong information density, clear dashboard hierarchy, and reusable UI patterns.",
        "How I use it: to benchmark dashboard structure, component consistency, and admin UX inspiration in future builds."
      ]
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
      "title": "Darrel Wilson Reference Site",
      "description": "Darrel Wilson Reference Site is kept in the portfolio as a design and UX reference rather than presented as shipped client work. I use it to study stronger layout structure, content hierarchy, and reusable interface ideas that can inform future implementations.",
      "image": "/assets/projects/darrelwilson.png",
      "href": "https://darrelwilson.com",
      "tags": [
        "Reference",
        "Theme",
        "Portfolio"
      ],
      "categories": [
        "Themes"
      ],
      "stackTags": [
        "Reference",
        "Web Platform",
        "Responsive UI"
      ],
      "detailTags": [
        "Reference",
        "Theme",
        "Portfolio",
        "Web Platform",
        "Responsive UI"
      ],
      "developmentDate": "Oct 2018",
      "badge": "Theme",
      "rating": 5,
      "entryType": "theme",
      "recommended": true,
      "overview": "This entry is a curated reference from darrelwilson.com, used to study content section clarity, lead-generation structure, and fast-loading layout decisions. I use it as design direction when shaping similar portfolio work, especially where clean structure and reusable patterns matter.",
      "contribution": "I did not build this site as client work. I saved it as a recommended reference to analyze portfolio inspiration, service page ideas, and content hierarchy before translating those ideas into my own implementations.",
      "details": [
        "Reference type: recommended theme/demo entry, not shipped project work.",
        "Why it is useful: strong content section clarity, lead-generation structure, and fast-loading layout decisions.",
        "How I use it: to benchmark portfolio inspiration, service page ideas, and content hierarchy in future builds."
      ]
    },
    {
      "title": "Device Master",
      "description": "Device Master is kept in the portfolio as a design and UX reference rather than presented as shipped client work. I use it to study stronger layout structure, content hierarchy, and reusable interface ideas that can inform future implementations.",
      "image": "/assets/projects/devicemaster.png",
      "href": "https://wordpress.zozothemes.com/devicemaster",
      "tags": [
        "Reference",
        "Theme",
        "Portfolio"
      ],
      "categories": [
        "Themes"
      ],
      "stackTags": [
        "Reference",
        "Web Platform",
        "Responsive UI"
      ],
      "detailTags": [
        "Reference",
        "Theme",
        "Portfolio",
        "Web Platform",
        "Responsive UI"
      ],
      "developmentDate": "Feb 2024",
      "badge": "Theme",
      "rating": 5,
      "entryType": "theme",
      "recommended": true,
      "overview": "This entry is a curated reference from wordpress.zozothemes.com, used to study content section clarity, lead-generation structure, and fast-loading layout decisions. I use it as design direction when shaping similar portfolio work, especially where clean structure and reusable patterns matter.",
      "contribution": "I did not build this site as client work. I saved it as a recommended reference to analyze portfolio inspiration, service page ideas, and content hierarchy before translating those ideas into my own implementations.",
      "details": [
        "Reference type: recommended theme/demo entry, not shipped project work.",
        "Why it is useful: strong content section clarity, lead-generation structure, and fast-loading layout decisions.",
        "How I use it: to benchmark portfolio inspiration, service page ideas, and content hierarchy in future builds."
      ]
    },
    {
      "title": "Lancer",
      "description": "Lancer is a digital product focused on Lancer’s core user journey and overall product clarity. I worked on improving information architecture, interface clarity, and the overall user journey so the experience communicates value more clearly and supports easier action.",
      "image": "/assets/projects/Lancer.png",
      "href": "https://www.atom.com/name/Lancer",
      "tags": [
        "Web Experience"
      ],
      "categories": [
        "Business"
      ],
      "stackTags": [
        "Web Platform",
        "Responsive UI"
      ],
      "detailTags": [
        "Web Experience",
        "Web Platform",
        "Responsive UI"
      ],
      "developmentDate": "Sep 2023",
      "badge": "Featured",
      "rating": 5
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
        "Reference",
        "Web Storefront",
        "Responsive UI"
      ],
      "detailTags": [
        "demo shopify",
        "Reference",
        "Theme",
        "E-commerce",
        "Portfolio",
        "Web Storefront",
        "Responsive UI",
        "Conversion-Focused UX",
        "Product Discovery"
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
      "title": "Porsche",
      "description": "Porsche is an e-commerce experience focused on service presentation, credibility, and stronger lead-generation flows. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "image": "/assets/projects/porsche.png",
      "href": "https://www.porsche.com",
      "tags": [
        "car shop",
        "UX",
        "Vue.js",
        "E-commerce",
        "Online Store",
        "Responsive Shopping"
      ],
      "categories": [
        "E-commerce",
        "Web Apps"
      ],
      "stackTags": [
        "Vue.js",
        "Web Storefront",
        "Responsive UI"
      ],
      "detailTags": [
        "car shop",
        "UX",
        "Vue.js",
        "E-commerce",
        "Online Store",
        "Responsive Shopping",
        "Web Storefront",
        "Responsive UI",
        "Conversion-Focused UX"
      ],
      "developmentDate": "Mar 2023",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Covert Instruments",
      "description": "Covert Instruments is an e-commerce experience focused on service presentation, credibility, and stronger lead-generation flows. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "image": "/assets/projects/covertinstruments.png",
      "href": "https://covertinstruments.com",
      "tags": [
        "E-commerce",
        "Online Store",
        "Responsive Shopping"
      ],
      "categories": [
        "E-commerce"
      ],
      "stackTags": [
        "Web Storefront",
        "Responsive UI"
      ],
      "detailTags": [
        "E-commerce",
        "Online Store",
        "Responsive Shopping",
        "Web Storefront",
        "Responsive UI",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Nov 2016",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Muj Revizak",
      "description": "Muj Revizak is a digital product focused on service presentation, credibility, and stronger lead-generation flows. I worked on improving information architecture, interface clarity, and the overall user journey so the experience communicates value more clearly and supports easier action.",
      "image": "/assets/projects/mujrevizak.png",
      "href": "https://www.mujrevizak.cz",
      "tags": [
        "Portfolio",
        "Web Experience"
      ],
      "categories": [
        "Business"
      ],
      "stackTags": [
        "Web Platform",
        "Responsive UI"
      ],
      "detailTags": [
        "Portfolio",
        "Web Experience",
        "Web Platform",
        "Responsive UI"
      ],
      "developmentDate": "Jan 2025",
      "badge": "Portfolio",
      "rating": 5
    },
    {
      "title": "Hany Elevate",
      "description": "Hany Elevate is a digital product focused on service presentation, credibility, and stronger lead-generation flows. I worked on improving information architecture, interface clarity, and the overall user journey so the experience communicates value more clearly and supports easier action.",
      "image": "/assets/projects/hanyelevate.png",
      "href": "https://hanyelevate.com",
      "tags": [
        "Portfolio",
        "Web Experience"
      ],
      "categories": [
        "Business"
      ],
      "stackTags": [
        "Web Platform",
        "Responsive UI"
      ],
      "detailTags": [
        "Portfolio",
        "Web Experience",
        "Web Platform",
        "Responsive UI"
      ],
      "developmentDate": "Aug 2020",
      "badge": "Portfolio",
      "rating": 5
    },
    {
      "title": "Wholesalers Online",
      "description": "Wholesalers Online is a digital product focused on service presentation, credibility, and stronger lead-generation flows. I worked on improving information architecture, interface clarity, and the overall user journey so the experience communicates value more clearly and supports easier action.",
      "image": "/assets/projects/wholesalersonline.png",
      "href": "https://wholesalersonline.com.au",
      "tags": [
        "Portfolio",
        "Web Experience"
      ],
      "categories": [
        "Business"
      ],
      "stackTags": [
        "Web Platform",
        "Responsive UI"
      ],
      "detailTags": [
        "Portfolio",
        "Web Experience",
        "Web Platform",
        "Responsive UI"
      ],
      "developmentDate": "May 2021",
      "badge": "Portfolio",
      "rating": 5
    },
    {
      "title": "Albion Shire",
      "description": "Albion Shire is a digital product focused on service presentation, credibility, and stronger lead-generation flows. I worked on improving information architecture, interface clarity, and the overall user journey so the experience communicates value more clearly and supports easier action.",
      "image": "/assets/projects/albionshire.png",
      "href": "https://albionshire.co.uk",
      "tags": [
        "Portfolio",
        "Web Experience"
      ],
      "categories": [
        "Business"
      ],
      "stackTags": [
        "Web Platform",
        "Responsive UI"
      ],
      "detailTags": [
        "Portfolio",
        "Web Experience",
        "Web Platform",
        "Responsive UI"
      ],
      "developmentDate": "Oct 2018",
      "badge": "Portfolio",
      "rating": 5
    },
    {
      "title": "Backcountry Digital",
      "description": "Backcountry Digital is a digital product focused on Backcountry Digital’s core user journey and overall product clarity. I worked on improving information architecture, interface clarity, and the overall user journey so the experience communicates value more clearly and supports easier action.",
      "image": "/assets/projects/backcountrydigital.png",
      "href": "https://backcountrydigital.com",
      "tags": [
        "Business company",
        "Web Experience"
      ],
      "categories": [
        "Business"
      ],
      "stackTags": [
        "Web Platform",
        "Responsive UI"
      ],
      "detailTags": [
        "Business company",
        "Web Experience",
        "Web Platform",
        "Responsive UI"
      ],
      "developmentDate": "Feb 2023",
      "badge": "Featured",
      "rating": 5
    },
    {
      "title": "Gold Coast Mackay",
      "description": "Gold Coast Mackay is a digital product focused on service presentation, credibility, and stronger lead-generation flows. I worked on improving information architecture, interface clarity, and the overall user journey so the experience communicates value more clearly and supports easier action.",
      "image": "/assets/projects/goldcoastmackay.png",
      "href": "https://goldcoastmackay.com",
      "tags": [
        "Portfolio",
        "Web Experience"
      ],
      "categories": [
        "Business"
      ],
      "stackTags": [
        "Web Platform",
        "Responsive UI"
      ],
      "detailTags": [
        "Portfolio",
        "Web Experience",
        "Web Platform",
        "Responsive UI"
      ],
      "developmentDate": "Jul 2025",
      "badge": "Portfolio",
      "rating": 5
    },
    {
      "title": "Sundayredgolf",
      "description": "Sundayredgolf is a finance-oriented product focused on financial workflows, trust, and higher-signal product UX. I worked on strengthening trust signals, clarifying key user journeys, and refining the interface so complex flows feel cleaner and easier to follow.",
      "image": "/assets/projects/sundayredgolf.png",
      "href": "https://sundayredgolf.com",
      "tags": [
        "Finance",
        "Fintech"
      ],
      "categories": [
        "Finance",
        "Business"
      ],
      "stackTags": [
        "Product UX"
      ],
      "detailTags": [
        "Finance",
        "Fintech",
        "Product UX"
      ],
      "developmentDate": "Aug 2019",
      "badge": "Fintech",
      "rating": 5
    },
    {
      "title": "Gladiatorboost",
      "description": "Gladiatorboost is a digital experience focused on AI-assisted workflows, automation, and clearer product guidance. I worked on interaction flow, clearer feature communication, and more intuitive navigation so the product feels easier to understand and more engaging to use.",
      "image": "/assets/projects/gladiatorboost.png",
      "href": "https://gladiatorboost.com",
      "tags": [
        "AI"
      ],
      "categories": [
        "Gaming",
        "AI",
        "SaaS"
      ],
      "stackTags": [
        "AI Product UX"
      ],
      "detailTags": [
        "AI",
        "AI Product UX",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Dec 2018",
      "badge": "AI",
      "rating": 5
    },
    {
      "title": "Volodarka",
      "description": "Volodarka is an e-commerce experience focused on consumer retail and branded shopping journeys. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "image": "/assets/projects/volodarka.png",
      "href": "https://volodarka.com",
      "tags": [
        "E-commerce",
        "Online Store",
        "Responsive Shopping"
      ],
      "categories": [
        "E-commerce"
      ],
      "stackTags": [
        "Web Storefront",
        "Responsive UI"
      ],
      "detailTags": [
        "E-commerce",
        "Online Store",
        "Responsive Shopping",
        "Web Storefront",
        "Responsive UI",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Mar 2021",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Iyelo",
      "description": "Iyelo is a digital product focused on service presentation, credibility, and stronger lead-generation flows. I worked on improving information architecture, interface clarity, and the overall user journey so the experience communicates value more clearly and supports easier action.",
      "image": "/assets/projects/iyelo.png",
      "href": "https://www.iyelo.com/en",
      "tags": [
        "Portfolio",
        "Web Experience"
      ],
      "categories": [
        "Business"
      ],
      "stackTags": [
        "Web Platform",
        "Responsive UI"
      ],
      "detailTags": [
        "Portfolio",
        "Web Experience",
        "Web Platform",
        "Responsive UI"
      ],
      "developmentDate": "Jul 2021",
      "badge": "Portfolio",
      "rating": 5
    },
    {
      "title": "Elvisvantomato",
      "description": "Elvisvantomato is a digital product focused on service presentation, credibility, and stronger lead-generation flows. I worked on improving information architecture, interface clarity, and the overall user journey so the experience communicates value more clearly and supports easier action.",
      "image": "/assets/projects/elvisvantomato.png",
      "href": "https://elvisvantomato.com",
      "tags": [
        "Portfolio",
        "Web Experience"
      ],
      "categories": [
        "Business"
      ],
      "stackTags": [
        "Web Platform",
        "Responsive UI"
      ],
      "detailTags": [
        "Portfolio",
        "Web Experience",
        "Web Platform",
        "Responsive UI"
      ],
      "developmentDate": "Feb 2022",
      "badge": "Portfolio",
      "rating": 4.7
    },
    {
      "title": "Theterraliving",
      "description": "Theterraliving is a digital product focused on service presentation, credibility, and stronger lead-generation flows. I worked on improving information architecture, interface clarity, and the overall user journey so the experience communicates value more clearly and supports easier action.",
      "image": "/assets/projects/theterraliving.png",
      "href": "https://www.theterraliving.com",
      "tags": [
        "Portfolio",
        "Web Experience"
      ],
      "categories": [
        "Business"
      ],
      "stackTags": [
        "Web Platform",
        "Responsive UI"
      ],
      "detailTags": [
        "Portfolio",
        "Web Experience",
        "Web Platform",
        "Responsive UI"
      ],
      "developmentDate": "Nov 2023",
      "badge": "Portfolio",
      "rating": 5
    },
    {
      "title": "Metensolutions",
      "description": "Metensolutions is a digital product focused on service presentation, credibility, and stronger lead-generation flows. I worked on improving information architecture, interface clarity, and the overall user journey so the experience communicates value more clearly and supports easier action.",
      "image": "/assets/projects/metensolutions.png",
      "href": "https://metensolutions.com",
      "tags": [
        "Portfolio",
        "Web Experience"
      ],
      "categories": [
        "Business"
      ],
      "stackTags": [
        "Web Platform",
        "Responsive UI"
      ],
      "detailTags": [
        "Portfolio",
        "Web Experience",
        "Web Platform",
        "Responsive UI"
      ],
      "developmentDate": "May 2020",
      "badge": "Portfolio",
      "rating": 5
    },
    {
      "title": "Teacherink",
      "description": "Teacherink is a digital product focused on service presentation, credibility, and stronger lead-generation flows. I worked on improving information architecture, interface clarity, and the overall user journey so the experience communicates value more clearly and supports easier action.",
      "image": "/assets/projects/teacherink.png",
      "href": "http://teacherink.in",
      "tags": [
        "Portfolio",
        "Web Experience"
      ],
      "categories": [
        "Business"
      ],
      "stackTags": [
        "Web Platform",
        "Responsive UI"
      ],
      "detailTags": [
        "Portfolio",
        "Web Experience",
        "Web Platform",
        "Responsive UI"
      ],
      "developmentDate": "Mar 2017",
      "badge": "Portfolio",
      "rating": 5
    },
    {
      "title": "Hipcamp Australia",
      "description": "Hipcamp Australia is an AI-driven product focused on travel planning, booking, and destination discovery. I worked on clearer workflow presentation, better information architecture, and more intuitive UX around automation-oriented features and user actions.",
      "image": "/assets/projects/hipcamp.png",
      "href": "https://www.hipcamp.com/en-AU",
      "tags": [
        "Saas",
        "Tailwind CSS",
        "React",
        "Next.js",
        "AI"
      ],
      "categories": [
        "AI",
        "SaaS",
        "Web Apps"
      ],
      "stackTags": [
        "Tailwind CSS",
        "React",
        "Next.js",
        "AI Product UX"
      ],
      "detailTags": [
        "Saas",
        "Tailwind CSS",
        "React",
        "Next.js",
        "AI",
        "AI Product UX"
      ],
      "developmentDate": "Oct 2025",
      "badge": "AI",
      "rating": 4.9
    },
    {
      "title": "Iamai",
      "description": "Iamai is an AI-driven product focused on AI-assisted workflows, automation, and clearer product guidance. I worked on clearer workflow presentation, better information architecture, and more intuitive UX around automation-oriented features and user actions.",
      "image": "/assets/projects/iamai.png",
      "href": "https://iamai.co",
      "tags": [
        "Amazon",
        "AI Based",
        "React",
        "AI"
      ],
      "categories": [
        "AI",
        "Web Apps"
      ],
      "stackTags": [
        "React",
        "AI Product UX"
      ],
      "detailTags": [
        "Amazon",
        "AI Based",
        "React",
        "AI",
        "AI Product UX"
      ],
      "developmentDate": "Jul 2020",
      "badge": "AI",
      "rating": 5
    },
    {
      "title": "Triyana",
      "description": "Triyana is an e-commerce experience focused on service presentation, credibility, and stronger lead-generation flows. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "image": "/assets/projects/triyana.png",
      "href": "https://www.triyana.in",
      "tags": [
        "Shopify",
        "E-commerce",
        "Online Store",
        "Responsive Shopping"
      ],
      "categories": [
        "E-commerce"
      ],
      "stackTags": [
        "Shopify",
        "Responsive UI"
      ],
      "detailTags": [
        "Shopify",
        "E-commerce",
        "Online Store",
        "Responsive Shopping",
        "Responsive UI",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Jan 2021",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Mardaz",
      "description": "Mardaz is an e-commerce experience focused on service presentation, credibility, and stronger lead-generation flows. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "image": "/assets/projects/mardaz.png",
      "href": "https://www.mardaz.com",
      "tags": [
        "Shopify",
        "E-commerce",
        "Online Store",
        "Responsive Shopping"
      ],
      "categories": [
        "E-commerce"
      ],
      "stackTags": [
        "Shopify",
        "Responsive UI"
      ],
      "detailTags": [
        "Shopify",
        "E-commerce",
        "Online Store",
        "Responsive Shopping",
        "Responsive UI",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Apr 2018",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Barafdesserts",
      "description": "Barafdesserts is an e-commerce experience focused on consumer commerce, product discovery, and smoother conversion paths. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "image": "/assets/projects/barafdesserts.png",
      "href": "https://barafdesserts.com",
      "tags": [
        "Shopify",
        "E-commerce",
        "Online Store",
        "Responsive Shopping"
      ],
      "categories": [
        "E-commerce"
      ],
      "stackTags": [
        "Shopify",
        "Responsive UI"
      ],
      "detailTags": [
        "Shopify",
        "E-commerce",
        "Online Store",
        "Responsive Shopping",
        "Responsive UI",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Jun 2025",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Myplates",
      "description": "Myplates is an e-commerce experience focused on service presentation, credibility, and stronger lead-generation flows. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "image": "/assets/projects/myplates.png",
      "href": "https://myplates.ae",
      "tags": [
        "Shopify",
        "E-commerce",
        "Online Store",
        "Responsive Shopping"
      ],
      "categories": [
        "E-commerce"
      ],
      "stackTags": [
        "Shopify",
        "Responsive UI"
      ],
      "detailTags": [
        "Shopify",
        "E-commerce",
        "Online Store",
        "Responsive Shopping",
        "Responsive UI",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Jun 2023",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Turbulent",
      "description": "Turbulent is an e-commerce experience focused on service presentation, credibility, and stronger lead-generation flows. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "image": "/assets/projects/turbulent.png",
      "href": "https://turbulent.ca",
      "tags": [
        "Shopify",
        "E-commerce",
        "Online Store",
        "Responsive Shopping"
      ],
      "categories": [
        "E-commerce"
      ],
      "stackTags": [
        "Shopify",
        "Responsive UI"
      ],
      "detailTags": [
        "Shopify",
        "E-commerce",
        "Online Store",
        "Responsive Shopping",
        "Responsive UI",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Aug 2023",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Likes.io",
      "description": "Likes.io is an e-commerce experience focused on service presentation, credibility, and stronger lead-generation flows. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "image": "/assets/projects/likes.png",
      "href": "https://likes.io",
      "tags": [
        "Shopify",
        "E-commerce",
        "Online Store",
        "Responsive Shopping"
      ],
      "categories": [
        "E-commerce"
      ],
      "stackTags": [
        "Shopify",
        "Responsive UI"
      ],
      "detailTags": [
        "Shopify",
        "E-commerce",
        "Online Store",
        "Responsive Shopping",
        "Responsive UI",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Aug 2025",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "sales-aida.com",
      "description": "sales-aida.com is an AI-driven product focused on AI-assisted workflows, automation, and clearer product guidance. I worked on clearer workflow presentation, better information architecture, and more intuitive UX around automation-oriented features and user actions.",
      "image": "/assets/projects/sales-aida.png",
      "href": "https://sales-aida.com",
      "tags": [
        "Shopify",
        "AI"
      ],
      "categories": [
        "E-commerce",
        "AI"
      ],
      "stackTags": [
        "Shopify",
        "AI Product UX"
      ],
      "detailTags": [
        "Shopify",
        "AI",
        "AI Product UX",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Dec 2016",
      "badge": "AI",
      "rating": 4.9
    },
    {
      "title": "fotoboxx.live",
      "description": "fotoboxx.live is an e-commerce experience focused on service presentation, credibility, and stronger lead-generation flows. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "image": "/assets/projects/fotoboxx.png",
      "href": "https://fotoboxx.live",
      "tags": [
        "fotoboxx.live Shopify",
        "Shopify",
        "E-commerce",
        "Online Store",
        "Responsive Shopping"
      ],
      "categories": [
        "E-commerce"
      ],
      "stackTags": [
        "Shopify",
        "Responsive UI"
      ],
      "detailTags": [
        "fotoboxx.live Shopify",
        "Shopify",
        "E-commerce",
        "Online Store",
        "Responsive Shopping",
        "Responsive UI",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Jun 2017",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Wearandsmile",
      "description": "Wearandsmile is an e-commerce experience focused on service presentation, credibility, and stronger lead-generation flows. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "image": "/assets/projects/Wearandsmile.png",
      "href": "https://wearandsmile.com",
      "tags": [
        "Shopify",
        "E-commerce",
        "Online Store",
        "Responsive Shopping"
      ],
      "categories": [
        "E-commerce"
      ],
      "stackTags": [
        "Shopify",
        "Responsive UI"
      ],
      "detailTags": [
        "Shopify",
        "E-commerce",
        "Online Store",
        "Responsive Shopping",
        "Responsive UI",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Jul 2017",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Stampli",
      "description": "Stampli is an e-commerce experience focused on service presentation, credibility, and stronger lead-generation flows. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "image": "/assets/projects/stampli.png",
      "href": "https://www.stampli.com",
      "tags": [
        "Shopify",
        "E-commerce",
        "Online Store",
        "Responsive Shopping"
      ],
      "categories": [
        "E-commerce"
      ],
      "stackTags": [
        "Shopify",
        "Responsive UI"
      ],
      "detailTags": [
        "Shopify",
        "E-commerce",
        "Online Store",
        "Responsive Shopping",
        "Responsive UI",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Jan 2025",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Scdealer",
      "description": "Scdealer is an e-commerce experience focused on service presentation, credibility, and stronger lead-generation flows. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "image": "/assets/projects/scdealer.png",
      "href": "https://scdealer.com",
      "tags": [
        "Shopify",
        "E-commerce",
        "Online Store",
        "Responsive Shopping"
      ],
      "categories": [
        "E-commerce"
      ],
      "stackTags": [
        "Shopify",
        "Responsive UI"
      ],
      "detailTags": [
        "Shopify",
        "E-commerce",
        "Online Store",
        "Responsive Shopping",
        "Responsive UI",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Nov 2017",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Moonworks",
      "description": "Moonworks is an e-commerce experience focused on service presentation, credibility, and stronger lead-generation flows. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "image": "/assets/projects/moonworks.png",
      "href": "https://www.moonworks.be",
      "tags": [
        "Shopify",
        "E-commerce",
        "Online Store",
        "Responsive Shopping"
      ],
      "categories": [
        "E-commerce"
      ],
      "stackTags": [
        "Shopify",
        "Responsive UI"
      ],
      "detailTags": [
        "Shopify",
        "E-commerce",
        "Online Store",
        "Responsive Shopping",
        "Responsive UI",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Aug 2019",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Las",
      "description": "Las is an e-commerce experience focused on service presentation, credibility, and stronger lead-generation flows. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "image": "/assets/projects/Las.png",
      "href": "http://las.pp.ua",
      "tags": [
        "Shopify",
        "E-commerce",
        "Online Store",
        "Responsive Shopping"
      ],
      "categories": [
        "E-commerce"
      ],
      "stackTags": [
        "Shopify",
        "Responsive UI"
      ],
      "detailTags": [
        "Shopify",
        "E-commerce",
        "Online Store",
        "Responsive Shopping",
        "Responsive UI",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Jan 2022",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Juwelier Wagner",
      "description": "Juwelier Wagner is an e-commerce experience focused on service presentation, credibility, and stronger lead-generation flows. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "image": "/assets/projects/juwelier-wagner.png",
      "href": "https://www.juwelier-wagner.at",
      "tags": [
        "Shopify",
        "E-commerce",
        "Online Store",
        "Responsive Shopping"
      ],
      "categories": [
        "E-commerce"
      ],
      "stackTags": [
        "Shopify",
        "Responsive UI"
      ],
      "detailTags": [
        "Shopify",
        "E-commerce",
        "Online Store",
        "Responsive Shopping",
        "Responsive UI",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Jan 2024",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Virtualfi",
      "description": "Virtualfi is an e-commerce experience focused on service presentation, credibility, and stronger lead-generation flows. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "image": "/assets/projects/virtualfi.png",
      "href": "https://virtualfi.com",
      "tags": [
        "Shopify",
        "E-commerce",
        "Online Store",
        "Responsive Shopping"
      ],
      "categories": [
        "E-commerce"
      ],
      "stackTags": [
        "Shopify",
        "Responsive UI"
      ],
      "detailTags": [
        "Shopify",
        "E-commerce",
        "Online Store",
        "Responsive Shopping",
        "Responsive UI",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Sep 2018",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Thehomesteadberry",
      "description": "Thehomesteadberry is a property-focused product built around property discovery, listing clarity, and lead capture. I worked on improving listing presentation, navigation, and inquiry-oriented UX so visitors can understand the offer quickly and move toward action with less friction.",
      "image": "/assets/projects/thehomesteadberry.png",
      "href": "https://thehomesteadberry.com",
      "tags": [
        "Shopify",
        "Real Estate",
        "Lead Capture"
      ],
      "categories": [
        "E-commerce"
      ],
      "stackTags": [
        "Shopify",
        "Responsive UI"
      ],
      "detailTags": [
        "Shopify",
        "Real Estate",
        "Lead Capture",
        "Responsive UI",
        "Conversion-Focused UX",
        "Product Discovery",
        "Inquiry Flow",
        "Listing Presentation"
      ],
      "developmentDate": "Feb 2017",
      "badge": "PropTech",
      "rating": 5
    },
    {
      "title": "Maybecyprus",
      "description": "Maybecyprus is an e-commerce experience focused on service presentation, credibility, and stronger lead-generation flows. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "image": "/assets/projects/maybecyprus.png",
      "href": "https://www.maybecyprus.com",
      "tags": [
        "UX Shopify",
        "Shopify",
        "E-commerce",
        "Online Store",
        "Responsive Shopping"
      ],
      "categories": [
        "E-commerce"
      ],
      "stackTags": [
        "Shopify",
        "Responsive UI"
      ],
      "detailTags": [
        "UX Shopify",
        "Shopify",
        "E-commerce",
        "Online Store",
        "Responsive Shopping",
        "Responsive UI",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Feb 2018",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Pactflow",
      "description": "Pactflow is an e-commerce experience focused on service presentation, credibility, and stronger lead-generation flows. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "image": "/assets/projects/pactflow.png",
      "href": "https://pactflow.it/landing",
      "tags": [
        "Shopify",
        "E-commerce",
        "Online Store",
        "Responsive Shopping"
      ],
      "categories": [
        "E-commerce"
      ],
      "stackTags": [
        "Shopify",
        "Responsive UI"
      ],
      "detailTags": [
        "Shopify",
        "E-commerce",
        "Online Store",
        "Responsive Shopping",
        "Responsive UI",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Oct 2017",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Floor Land",
      "description": "Floor Land is an e-commerce experience focused on service presentation, credibility, and stronger lead-generation flows. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "image": "/assets/projects/floor-land.png",
      "href": "https://www.floor-land.co.uk",
      "tags": [
        "E-commerce",
        "Online Store",
        "Responsive Shopping"
      ],
      "categories": [
        "E-commerce"
      ],
      "stackTags": [
        "Web Storefront",
        "Responsive UI"
      ],
      "detailTags": [
        "E-commerce",
        "Online Store",
        "Responsive Shopping",
        "Web Storefront",
        "Responsive UI",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Apr 2022",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Gludvin",
      "description": "Gludvin is an e-commerce experience focused on Gludvin’s core user journey and overall product clarity. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "image": "/assets/projects/gludvin.png",
      "href": "https://www.gludvin.dk",
      "tags": [
        "E-commerce",
        "Online Store",
        "Responsive Shopping"
      ],
      "categories": [
        "E-commerce"
      ],
      "stackTags": [
        "Web Storefront",
        "Responsive UI"
      ],
      "detailTags": [
        "E-commerce",
        "Online Store",
        "Responsive Shopping",
        "Web Storefront",
        "Responsive UI",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Jul 2016",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Vegamar Bodegas",
      "description": "Vegamar Bodegas is an e-commerce experience focused on consumer commerce, product discovery, and smoother conversion paths. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "image": "/assets/projects/vegamar.png",
      "href": "https://vegamar.es/en",
      "tags": [
        "cavas",
        "and gourmet products",
        "product catalog",
        "multilingual support",
        "E-commerce",
        "Online Store",
        "Responsive Shopping"
      ],
      "categories": [
        "E-commerce",
        "Business"
      ],
      "stackTags": [
        "Web Storefront",
        "Responsive UI"
      ],
      "detailTags": [
        "cavas",
        "and gourmet products",
        "product catalog",
        "multilingual support",
        "E-commerce",
        "Online Store",
        "Responsive Shopping",
        "Web Storefront",
        "Responsive UI",
        "Conversion-Focused UX"
      ],
      "developmentDate": "Nov 2021",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Thescentstories Fragrance shop.",
      "description": "Thescentstories Fragrance shop. is an e-commerce experience focused on premium retail and product presentation. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "image": "/assets/projects/thescentstories.png",
      "href": "https://thescentstories.com",
      "tags": [
        "E-commerce",
        "Online Store",
        "Responsive Shopping"
      ],
      "categories": [
        "E-commerce"
      ],
      "stackTags": [
        "Web Storefront",
        "Responsive UI"
      ],
      "detailTags": [
        "E-commerce",
        "Online Store",
        "Responsive Shopping",
        "Web Storefront",
        "Responsive UI",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Jul 2024",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Showaiterdelights",
      "description": "Showaiterdelights is an AI-driven product focused on AI-assisted workflows, automation, and clearer product guidance. I worked on clearer workflow presentation, better information architecture, and more intuitive UX around automation-oriented features and user actions.",
      "image": "/assets/projects/showaiterdelights.png",
      "href": "https://www.showaiterdelights.com",
      "tags": [
        "AI"
      ],
      "categories": [
        "E-commerce",
        "AI"
      ],
      "stackTags": [
        "AI Product UX"
      ],
      "detailTags": [
        "AI",
        "AI Product UX",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Dec 2021",
      "badge": "AI",
      "rating": 5
    },
    {
      "title": "JEPC online shop.",
      "description": "JEPC online shop. is an e-commerce experience focused on JEPC online shop.’s core user journey and overall product clarity. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "image": "/assets/projects/jepc_online_shop.png",
      "href": "https://ecommerce.jepc-import.com",
      "tags": [
        "Import",
        "E-commerce",
        "Online Store",
        "Responsive Shopping"
      ],
      "categories": [
        "E-commerce"
      ],
      "stackTags": [
        "Web Storefront",
        "Responsive UI"
      ],
      "detailTags": [
        "Import",
        "E-commerce",
        "Online Store",
        "Responsive Shopping",
        "Web Storefront",
        "Responsive UI",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Apr 2025",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Outdoor gear & ecommerce.",
      "description": "Outdoor gear & ecommerce. is an e-commerce experience focused on Outdoor gear & ecommerce.’s core user journey and overall product clarity. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "image": "/assets/projects/arabianhunter.png",
      "href": "https://www.arabianhunter.com",
      "tags": [
        "E-commerce",
        "Online Store",
        "Responsive Shopping"
      ],
      "categories": [
        "E-commerce"
      ],
      "stackTags": [
        "Web Storefront",
        "Responsive UI"
      ],
      "detailTags": [
        "E-commerce",
        "Online Store",
        "Responsive Shopping",
        "Web Storefront",
        "Responsive UI",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Aug 2021",
      "badge": "Store",
      "rating": 4.8
    },
    {
      "title": "Loughercontemporary",
      "description": "Loughercontemporary is a digital product focused on service presentation, credibility, and stronger lead-generation flows. I worked on improving information architecture, interface clarity, and the overall user journey so the experience communicates value more clearly and supports easier action.",
      "image": "/assets/projects/loughercontemporary.png",
      "href": "https://www.loughercontemporary.com",
      "tags": [
        "Odoo",
        "Portfolio",
        "Web Experience"
      ],
      "categories": [
        "Business"
      ],
      "stackTags": [
        "Odoo",
        "Web Platform",
        "Responsive UI"
      ],
      "detailTags": [
        "Odoo",
        "Portfolio",
        "Web Experience",
        "Web Platform",
        "Responsive UI"
      ],
      "developmentDate": "Jul 2018",
      "badge": "Portfolio",
      "rating": 5
    },
    {
      "title": "Nextdooragency",
      "description": "Nextdooragency is a digital product focused on service presentation, credibility, and stronger lead-generation flows. I worked on improving information architecture, interface clarity, and the overall user journey so the experience communicates value more clearly and supports easier action.",
      "image": "/assets/projects/nextdooragency.png",
      "href": "https://www.nextdooragency.be",
      "tags": [
        "Odoo",
        "Agency",
        "Portfolio",
        "Web Experience"
      ],
      "categories": [
        "Agency"
      ],
      "stackTags": [
        "Odoo",
        "Web Platform",
        "Responsive UI"
      ],
      "detailTags": [
        "Odoo",
        "Agency",
        "Portfolio",
        "Web Experience",
        "Web Platform",
        "Responsive UI"
      ],
      "developmentDate": "Nov 2020",
      "badge": "Portfolio",
      "rating": 5
    },
    {
      "title": "Kasino323",
      "description": "Kasino323 is a digital product focused on service presentation, credibility, and stronger lead-generation flows. I worked on improving information architecture, interface clarity, and the overall user journey so the experience communicates value more clearly and supports easier action.",
      "image": "/assets/projects/kasino330.png",
      "href": "https://kasino323.com/home",
      "tags": [
        "Odoo",
        "Portfolio",
        "Web Experience"
      ],
      "categories": [
        "Business"
      ],
      "stackTags": [
        "Odoo",
        "Web Platform",
        "Responsive UI"
      ],
      "detailTags": [
        "Odoo",
        "Portfolio",
        "Web Experience",
        "Web Platform",
        "Responsive UI"
      ],
      "developmentDate": "Jul 2019",
      "badge": "Portfolio",
      "rating": 5
    },
    {
      "title": "Idealofsweden",
      "description": "Idealofsweden is a digital product focused on service presentation, credibility, and stronger lead-generation flows. I worked on improving information architecture, interface clarity, and the overall user journey so the experience communicates value more clearly and supports easier action.",
      "image": "/assets/projects/idealofsweden.png",
      "href": "https://idealofsweden.us",
      "tags": [
        "Odoo",
        "Portfolio",
        "Web Experience"
      ],
      "categories": [
        "Business"
      ],
      "stackTags": [
        "Odoo",
        "Web Platform",
        "Responsive UI"
      ],
      "detailTags": [
        "Odoo",
        "Portfolio",
        "Web Experience",
        "Web Platform",
        "Responsive UI"
      ],
      "developmentDate": "Oct 2022",
      "badge": "Portfolio",
      "rating": 5
    },
    {
      "title": "Cleanwashlaundry",
      "description": "Cleanwashlaundry is a digital product focused on service presentation, credibility, and stronger lead-generation flows. I worked on improving information architecture, interface clarity, and the overall user journey so the experience communicates value more clearly and supports easier action.",
      "image": "/assets/projects/cleanwashlaundry.png",
      "href": "https://cleanwashlaundry.com",
      "tags": [
        "Portfolio",
        "Web Experience"
      ],
      "categories": [
        "Business"
      ],
      "stackTags": [
        "Web Platform",
        "Responsive UI"
      ],
      "detailTags": [
        "Portfolio",
        "Web Experience",
        "Web Platform",
        "Responsive UI"
      ],
      "developmentDate": "Jul 2025",
      "badge": "Portfolio",
      "rating": 4.6
    },
    {
      "title": "Larkfunding",
      "description": "Larkfunding is an AI-driven product focused on financial workflows, trust, and higher-signal product UX. I worked on clearer workflow presentation, better information architecture, and more intuitive UX around automation-oriented features and user actions.",
      "image": "/assets/projects/larkfunding.png",
      "href": "https://larkfunding.com",
      "tags": [
        "React",
        "Tailwind CSS",
        "AI"
      ],
      "categories": [
        "AI",
        "Web Apps"
      ],
      "stackTags": [
        "React",
        "Tailwind CSS",
        "AI Product UX"
      ],
      "detailTags": [
        "React",
        "Tailwind CSS",
        "AI",
        "AI Product UX"
      ],
      "developmentDate": "Mar 2018",
      "badge": "AI",
      "rating": 5
    },
    {
      "title": "Dolinskigroup",
      "description": "Dolinskigroup is a digital product focused on service presentation, credibility, and stronger lead-generation flows. I worked on improving information architecture, interface clarity, and the overall user journey so the experience communicates value more clearly and supports easier action.",
      "image": "/assets/projects/dolinskigroup.png",
      "href": "https://dolinskigroup.com",
      "tags": [
        "Portfolio",
        "Web Experience"
      ],
      "categories": [
        "Business"
      ],
      "stackTags": [
        "Web Platform",
        "Responsive UI"
      ],
      "detailTags": [
        "Portfolio",
        "Web Experience",
        "Web Platform",
        "Responsive UI"
      ],
      "developmentDate": "Mar 2019",
      "badge": "Portfolio",
      "rating": 5
    },
    {
      "title": "Pureliteelectrical",
      "description": "Pureliteelectrical is a digital product focused on service presentation, credibility, and stronger lead-generation flows. I worked on improving information architecture, interface clarity, and the overall user journey so the experience communicates value more clearly and supports easier action.",
      "image": "/assets/projects/pureliteelectrical.png",
      "href": "https://pureliteelectrical.com",
      "tags": [
        "Odoo",
        "Portfolio",
        "Web Experience"
      ],
      "categories": [
        "Business"
      ],
      "stackTags": [
        "Odoo",
        "Web Platform",
        "Responsive UI"
      ],
      "detailTags": [
        "Odoo",
        "Portfolio",
        "Web Experience",
        "Web Platform",
        "Responsive UI"
      ],
      "developmentDate": "Jan 2023",
      "badge": "Portfolio",
      "rating": 5
    },
    {
      "title": "Firstforsupport",
      "description": "Firstforsupport is a digital product focused on service presentation, credibility, and stronger lead-generation flows. I worked on improving information architecture, interface clarity, and the overall user journey so the experience communicates value more clearly and supports easier action.",
      "image": "/assets/projects/firstforsupport.png",
      "href": "https://firstforsupport.co.uk",
      "tags": [
        "Portfolio",
        "Web Experience"
      ],
      "categories": [
        "Business"
      ],
      "stackTags": [
        "Web Platform",
        "Responsive UI"
      ],
      "detailTags": [
        "Portfolio",
        "Web Experience",
        "Web Platform",
        "Responsive UI"
      ],
      "developmentDate": "Jul 2023",
      "badge": "Portfolio",
      "rating": 5
    },
    {
      "title": "Laborsolutionservices",
      "description": "Laborsolutionservices is a digital product focused on service presentation, credibility, and stronger lead-generation flows. I worked on improving information architecture, interface clarity, and the overall user journey so the experience communicates value more clearly and supports easier action.",
      "image": "/assets/projects/laborsolutionservices.png",
      "href": "https://www.laborsolutionservices.ca",
      "tags": [
        "Odoo",
        "Portfolio",
        "Web Experience"
      ],
      "categories": [
        "Business"
      ],
      "stackTags": [
        "Odoo",
        "Web Platform",
        "Responsive UI"
      ],
      "detailTags": [
        "Odoo",
        "Portfolio",
        "Web Experience",
        "Web Platform",
        "Responsive UI"
      ],
      "developmentDate": "Dec 2023",
      "badge": "Portfolio",
      "rating": 5
    },
    {
      "title": "Arealhomeaway",
      "description": "Arealhomeaway is a digital product focused on service presentation, credibility, and stronger lead-generation flows. I worked on improving information architecture, interface clarity, and the overall user journey so the experience communicates value more clearly and supports easier action.",
      "image": "/assets/projects/arealhomeaway.png",
      "href": "https://arealhomeaway.com",
      "tags": [
        "Odoo",
        "Portfolio",
        "Web Experience"
      ],
      "categories": [
        "Business"
      ],
      "stackTags": [
        "Odoo",
        "Web Platform",
        "Responsive UI"
      ],
      "detailTags": [
        "Odoo",
        "Portfolio",
        "Web Experience",
        "Web Platform",
        "Responsive UI"
      ],
      "developmentDate": "Nov 2019",
      "badge": "Portfolio",
      "rating": 5
    },
    {
      "title": "Buggy Dubrovnik Reference Site",
      "description": "Buggy Dubrovnik Reference Site is kept in the portfolio as a design and UX reference rather than presented as shipped client work. I use it to study stronger layout structure, content hierarchy, and reusable interface ideas that can inform future implementations.",
      "image": "/assets/projects/buggy-dubrovnik.png",
      "href": "https://buggy-dubrovnik.com",
      "tags": [
        "Reference",
        "Theme",
        "Portfolio"
      ],
      "categories": [
        "Themes",
        "Portfolio",
        "Business"
      ],
      "stackTags": [
        "Reference",
        "Web Platform",
        "Responsive UI"
      ],
      "detailTags": [
        "Reference",
        "Theme",
        "Portfolio",
        "Web Platform",
        "Responsive UI"
      ],
      "developmentDate": "Dec 2025",
      "badge": "Theme",
      "rating": 5,
      "entryType": "theme",
      "recommended": true,
      "overview": "This entry is a curated reference from buggy-dubrovnik.com, used to study content section clarity, lead-generation structure, and fast-loading layout decisions. I use it as design direction when shaping similar portfolio work, especially where clean structure and reusable patterns matter.",
      "contribution": "I did not build this site as client work. I saved it as a recommended reference to analyze portfolio inspiration, service page ideas, and content hierarchy before translating those ideas into my own implementations.",
      "details": [
        "Reference type: recommended theme/demo entry, not shipped project work.",
        "Why it is useful: strong content section clarity, lead-generation structure, and fast-loading layout decisions.",
        "How I use it: to benchmark portfolio inspiration, service page ideas, and content hierarchy in future builds."
      ]
    },
    {
      "title": "Octoro",
      "description": "Octoro is an e-commerce experience focused on service presentation, credibility, and stronger lead-generation flows. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "image": "/assets/projects/Octoro.png",
      "href": "https://octoro.co.uk",
      "tags": [
        "E-commerce",
        "Online Store",
        "Responsive Shopping"
      ],
      "categories": [
        "E-commerce",
        "Agency",
        "Portfolio"
      ],
      "stackTags": [
        "Web Storefront",
        "Responsive UI"
      ],
      "detailTags": [
        "E-commerce",
        "Online Store",
        "Responsive Shopping",
        "Web Storefront",
        "Responsive UI",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Feb 2025",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Justmarrieddubrovnik",
      "description": "Justmarrieddubrovnik is a digital product focused on service presentation, credibility, and stronger lead-generation flows. I worked on improving information architecture, interface clarity, and the overall user journey so the experience communicates value more clearly and supports easier action.",
      "image": "/assets/projects/justmarrieddubrovnik.png",
      "href": "https://justmarrieddubrovnik.com",
      "tags": [
        "Agency",
        "Portfolio",
        "Web Experience"
      ],
      "categories": [
        "Agency",
        "Portfolio",
        "Business"
      ],
      "stackTags": [
        "Web Platform",
        "Responsive UI"
      ],
      "detailTags": [
        "Agency",
        "Portfolio",
        "Web Experience",
        "Web Platform",
        "Responsive UI"
      ],
      "developmentDate": "May 2024",
      "badge": "Portfolio",
      "rating": 5
    },
    {
      "title": "Signagecrafts",
      "description": "Signagecrafts is a finance-oriented product focused on financial workflows, trust, and higher-signal product UX. I worked on strengthening trust signals, clarifying key user journeys, and refining the interface so complex flows feel cleaner and easier to follow.",
      "image": "/assets/projects/signagecrafts.png",
      "href": "https://signagecrafts.ca",
      "tags": [
        "Finance"
      ],
      "categories": [
        "E-commerce",
        "Finance",
        "Portfolio"
      ],
      "stackTags": [
        "Web Storefront",
        "Responsive UI"
      ],
      "detailTags": [
        "Finance",
        "Web Storefront",
        "Responsive UI",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Apr 2020",
      "badge": "Fintech",
      "rating": 5
    },
    {
      "title": "2seasons",
      "description": "2seasons is an e-commerce experience focused on service presentation, credibility, and stronger lead-generation flows. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "image": "/assets/projects/2seasons.png",
      "href": "https://2seasons.store",
      "tags": [
        "E-commerce",
        "Online Store",
        "Responsive Shopping"
      ],
      "categories": [
        "E-commerce",
        "Portfolio",
        "Business"
      ],
      "stackTags": [
        "Web Storefront",
        "Responsive UI"
      ],
      "detailTags": [
        "E-commerce",
        "Online Store",
        "Responsive Shopping",
        "Web Storefront",
        "Responsive UI",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Apr 2018",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "One8",
      "description": "One8 is an e-commerce experience focused on service presentation, credibility, and stronger lead-generation flows. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "image": "/assets/projects/one8.png",
      "href": "https://www.one8.co",
      "tags": [
        "3. CMS Portfolio Shopify",
        "E-commerce",
        "Online Store",
        "Responsive Shopping"
      ],
      "categories": [
        "E-commerce",
        "Agency",
        "Portfolio"
      ],
      "stackTags": [
        "Web Storefront",
        "Responsive UI"
      ],
      "detailTags": [
        "3. CMS Portfolio Shopify",
        "E-commerce",
        "Online Store",
        "Responsive Shopping",
        "Web Storefront",
        "Responsive UI",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "May 2024",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Naturance",
      "description": "Naturance is a finance-oriented product focused on financial workflows, trust, and higher-signal product UX. I worked on strengthening trust signals, clarifying key user journeys, and refining the interface so complex flows feel cleaner and easier to follow.",
      "image": "/assets/projects/naturance.png",
      "href": "https://naturance.shop",
      "tags": [
        "Finance",
        "Fintech"
      ],
      "categories": [
        "E-commerce",
        "Finance",
        "Portfolio"
      ],
      "stackTags": [
        "Web Storefront",
        "Responsive UI"
      ],
      "detailTags": [
        "Finance",
        "Fintech",
        "Web Storefront",
        "Responsive UI",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Apr 2017",
      "badge": "Fintech",
      "rating": 5
    },
    {
      "title": "Suenotattoo",
      "description": "Suenotattoo is an e-commerce experience focused on service presentation, credibility, and stronger lead-generation flows. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "image": "/assets/projects/suenotattoo.png",
      "href": "https://www.suenotattoo.com",
      "tags": [
        "integrated Google Analytics",
        "E-commerce",
        "Online Store",
        "Responsive Shopping"
      ],
      "categories": [
        "E-commerce",
        "Portfolio",
        "Business"
      ],
      "stackTags": [
        "Web Storefront",
        "Responsive UI"
      ],
      "detailTags": [
        "integrated Google Analytics",
        "E-commerce",
        "Online Store",
        "Responsive Shopping",
        "Web Storefront",
        "Responsive UI",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Jan 2021",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Craydl",
      "description": "Craydl is a digital product focused on service presentation, credibility, and stronger lead-generation flows. I worked on improving information architecture, interface clarity, and the overall user journey so the experience communicates value more clearly and supports easier action.",
      "image": "/assets/projects/craydl.png",
      "href": "https://www.craydl.com",
      "tags": [
        "Built a site with WordPress",
        "integrated Google Analytics",
        "Wix",
        "Portfolio",
        "Web Experience"
      ],
      "categories": [
        "Portfolio",
        "Business"
      ],
      "stackTags": [
        "Wix",
        "Web Platform",
        "Responsive UI"
      ],
      "detailTags": [
        "Built a site with WordPress",
        "integrated Google Analytics",
        "Wix",
        "Portfolio",
        "Web Experience",
        "Web Platform",
        "Responsive UI"
      ],
      "developmentDate": "Nov 2025",
      "rating": 5,
      "badge": "Portfolio"
    },
    {
      "title": "Topmusicstudios",
      "description": "Topmusicstudios is a mobile product focused on service presentation, credibility, and stronger lead-generation flows. I worked on improving usability, task flow clarity, and everyday mobile interactions so the experience feels intuitive, responsive, and easier to navigate.",
      "image": "/assets/projects/topmusicstudios.png",
      "href": "https://www.topmusicstudios.com",
      "tags": [
        "Mobile App"
      ],
      "categories": [
        "E-commerce",
        "Portfolio"
      ],
      "stackTags": [
        "Mobile UX"
      ],
      "detailTags": [
        "Mobile App"
      ],
      "developmentDate": "May 2025",
      "badge": "Portfolio",
      "rating": 5
    },
    {
      "title": "Onleyvisuals",
      "description": "Onleyvisuals is an e-commerce experience focused on service presentation, credibility, and stronger lead-generation flows. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "image": "/assets/projects/onleyvisuals.png",
      "href": "https://www.onleyvisuals.com",
      "tags": [
        "E-commerce",
        "Online Store",
        "Responsive Shopping"
      ],
      "categories": [
        "E-commerce",
        "Portfolio",
        "Business"
      ],
      "stackTags": [
        "Web Storefront",
        "Responsive UI"
      ],
      "detailTags": [
        "E-commerce",
        "Online Store",
        "Responsive Shopping",
        "Web Storefront",
        "Responsive UI",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Nov 2019",
      "badge": "Store",
      "rating": 4.6
    },
    {
      "title": "Boscomonte",
      "description": "Boscomonte is an e-commerce experience focused on service presentation, credibility, and stronger lead-generation flows. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "image": "/assets/projects/boscomonte.png",
      "href": "https://boscomonte.si",
      "tags": [
        "Google Analytics",
        "E-commerce",
        "Online Store",
        "Responsive Shopping"
      ],
      "categories": [
        "E-commerce",
        "Portfolio",
        "Business"
      ],
      "stackTags": [
        "Web Storefront",
        "Responsive UI"
      ],
      "detailTags": [
        "Google Analytics",
        "E-commerce",
        "Online Store",
        "Responsive Shopping",
        "Web Storefront",
        "Responsive UI",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Mar 2025",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Siani",
      "description": "Siani is an e-commerce experience focused on service presentation, credibility, and stronger lead-generation flows. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "image": "/assets/projects/siani.png",
      "href": "https://siani.com.au",
      "tags": [
        "Elementor",
        "E-commerce",
        "Online Store",
        "Responsive Shopping"
      ],
      "categories": [
        "E-commerce",
        "Portfolio",
        "Business"
      ],
      "stackTags": [
        "Elementor",
        "Web Storefront",
        "Responsive UI"
      ],
      "detailTags": [
        "Elementor",
        "E-commerce",
        "Online Store",
        "Responsive Shopping",
        "Web Storefront",
        "Responsive UI",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Jun 2020",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Lookwhosoutdoorsshop",
      "description": "Lookwhosoutdoorsshop is an AI-driven product focused on AI-assisted workflows, automation, and clearer product guidance. I worked on clearer workflow presentation, better information architecture, and more intuitive UX around automation-oriented features and user actions.",
      "image": "/assets/projects/lookwhosoutdoors.png",
      "href": "https://lookwhosoutdoorsshop.com",
      "tags": [
        "Elementor",
        "AI"
      ],
      "categories": [
        "E-commerce",
        "AI",
        "Portfolio"
      ],
      "stackTags": [
        "Elementor",
        "AI Product UX"
      ],
      "detailTags": [
        "Elementor",
        "AI",
        "AI Product UX",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Jul 2019",
      "badge": "AI",
      "rating": 5
    },
    {
      "title": "Az Livingspaces",
      "description": "Az Livingspaces is an e-commerce experience focused on service presentation, credibility, and stronger lead-generation flows. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "image": "/assets/projects/az-livingspaces.png",
      "href": "https://az-livingspaces.com",
      "tags": [
        "Elementor",
        "E-commerce",
        "Online Store",
        "Responsive Shopping"
      ],
      "categories": [
        "E-commerce",
        "Portfolio",
        "Business"
      ],
      "stackTags": [
        "Elementor",
        "Web Storefront",
        "Responsive UI"
      ],
      "detailTags": [
        "Elementor",
        "E-commerce",
        "Online Store",
        "Responsive Shopping",
        "Web Storefront",
        "Responsive UI",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Oct 2020",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Organiclabpk",
      "description": "Organiclabpk is an e-commerce experience focused on service presentation, credibility, and stronger lead-generation flows. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "image": "/assets/projects/organiclabpk.png",
      "href": "https://organiclabpk.com",
      "tags": [
        "integrated TikTok Pixel",
        "E-commerce",
        "Online Store",
        "Responsive Shopping"
      ],
      "categories": [
        "E-commerce",
        "Portfolio",
        "Business"
      ],
      "stackTags": [
        "Web Storefront",
        "Responsive UI"
      ],
      "detailTags": [
        "integrated TikTok Pixel",
        "E-commerce",
        "Online Store",
        "Responsive Shopping",
        "Web Storefront",
        "Responsive UI",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "May 2018",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Pure Research Companion",
      "description": "Pure Research Companion is an AI-driven product focused on AI-assisted workflows, automation, and clearer product guidance. I worked on clearer workflow presentation, better information architecture, and more intuitive UX around automation-oriented features and user actions.",
      "image": "/assets/projects/Peptana.png",
      "href": "https://pure-research-companion.lovable.app",
      "tags": [
        "AI",
        "Prototype"
      ],
      "categories": [
        "E-commerce",
        "AI",
        "Business"
      ],
      "stackTags": [
        "AI Product UX"
      ],
      "detailTags": [
        "AI",
        "Prototype",
        "AI Product UX",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Aug 2016",
      "badge": "AI",
      "rating": 5
    },
    {
      "title": "Ceremonycoffee",
      "description": "Ceremonycoffee is an AI-driven product focused on AI-assisted workflows, automation, and clearer product guidance. I worked on clearer workflow presentation, better information architecture, and more intuitive UX around automation-oriented features and user actions.",
      "image": "/assets/projects/ceremonycoffee.png",
      "href": "https://ceremonycoffee.com",
      "tags": [
        "AI"
      ],
      "categories": [
        "E-commerce",
        "AI",
        "Business"
      ],
      "stackTags": [
        "AI Product UX"
      ],
      "detailTags": [
        "AI",
        "AI Product UX",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Apr 2023",
      "badge": "AI",
      "rating": 5
    },
    {
      "title": "Dogpatchlabs",
      "description": "Dogpatchlabs is an AI-driven product focused on AI-assisted workflows, automation, and clearer product guidance. I worked on clearer workflow presentation, better information architecture, and more intuitive UX around automation-oriented features and user actions.",
      "image": "/assets/projects/dogpatchlabs.png",
      "href": "https://dogpatchlabs.com",
      "tags": [
        "AI"
      ],
      "categories": [
        "E-commerce",
        "AI",
        "Business"
      ],
      "stackTags": [
        "AI Product UX"
      ],
      "detailTags": [
        "AI",
        "AI Product UX",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Nov 2020",
      "badge": "AI",
      "rating": 5
    },
    {
      "title": "Lamotion",
      "description": "Lamotion is an AI-driven product focused on AI-assisted workflows, automation, and clearer product guidance. I worked on clearer workflow presentation, better information architecture, and more intuitive UX around automation-oriented features and user actions.",
      "image": "/assets/projects/lamotion.png",
      "href": "https://lamotion.com",
      "tags": [
        "AI"
      ],
      "categories": [
        "E-commerce",
        "AI",
        "Business"
      ],
      "stackTags": [
        "AI Product UX"
      ],
      "detailTags": [
        "AI",
        "AI Product UX",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Jan 2022",
      "badge": "AI",
      "rating": 5
    },
    {
      "title": "Clivewestcottphotography",
      "description": "Clivewestcottphotography is an AI-driven product focused on AI-assisted workflows, automation, and clearer product guidance. I worked on clearer workflow presentation, better information architecture, and more intuitive UX around automation-oriented features and user actions.",
      "image": "/assets/projects/clivewestcottphotography.png",
      "href": "https://www.clivewestcottphotography.co.uk",
      "tags": [
        "AI"
      ],
      "categories": [
        "E-commerce",
        "AI",
        "Business"
      ],
      "stackTags": [
        "AI Product UX"
      ],
      "detailTags": [
        "AI",
        "AI Product UX",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Dec 2025",
      "badge": "AI",
      "rating": 5
    },
    {
      "title": "Cruiseinsurancequotes",
      "description": "Cruiseinsurancequotes is an AI-driven product focused on health, fitness, and everyday task-driven mobile use. I worked on clearer workflow presentation, better information architecture, and more intuitive UX around automation-oriented features and user actions.",
      "image": "/assets/projects/cruiseinsurancequotes.png",
      "href": "https://www.cruiseinsurancequotes.com.au",
      "tags": [
        "AI"
      ],
      "categories": [
        "E-commerce",
        "Health",
        "AI"
      ],
      "stackTags": [
        "AI Product UX"
      ],
      "detailTags": [
        "AI",
        "AI Product UX",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Aug 2020",
      "badge": "AI/HealthTech",
      "rating": 5
    },
    {
      "title": "Originalisart",
      "description": "Originalisart is an e-commerce experience focused on service presentation, credibility, and stronger lead-generation flows. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "image": "/assets/projects/originalisart.png",
      "href": "https://originalisart.com",
      "tags": [
        "E-commerce",
        "Online Store",
        "Responsive Shopping"
      ],
      "categories": [
        "E-commerce",
        "Business"
      ],
      "stackTags": [
        "Web Storefront",
        "Responsive UI"
      ],
      "detailTags": [
        "E-commerce",
        "Online Store",
        "Responsive Shopping",
        "Web Storefront",
        "Responsive UI",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Jun 2018",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "B10value",
      "description": "B10value is an e-commerce experience focused on service presentation, credibility, and stronger lead-generation flows. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "image": "/assets/projects/b10value.png",
      "href": "https://b10value.eu",
      "tags": [
        "E-commerce",
        "Online Store",
        "Responsive Shopping"
      ],
      "categories": [
        "E-commerce",
        "Business"
      ],
      "stackTags": [
        "Web Storefront",
        "Responsive UI"
      ],
      "detailTags": [
        "E-commerce",
        "Online Store",
        "Responsive Shopping",
        "Web Storefront",
        "Responsive UI",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Dec 2018",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Lulus",
      "description": "Lulus is an e-commerce experience focused on service presentation, credibility, and stronger lead-generation flows. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "image": "/assets/projects/lulus.png",
      "href": "https://www.lulus.com",
      "tags": [
        "E-commerce",
        "Online Store",
        "Responsive Shopping"
      ],
      "categories": [
        "E-commerce",
        "Business"
      ],
      "stackTags": [
        "Web Storefront",
        "Responsive UI"
      ],
      "detailTags": [
        "E-commerce",
        "Online Store",
        "Responsive Shopping",
        "Web Storefront",
        "Responsive UI",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Jul 2023",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Mango",
      "description": "Mango is an e-commerce experience focused on service presentation, credibility, and stronger lead-generation flows. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "image": "/assets/projects/mango.png",
      "href": "https://www.mango.com",
      "tags": [
        "E-commerce",
        "Online Store",
        "Responsive Shopping"
      ],
      "categories": [
        "E-commerce",
        "Business"
      ],
      "stackTags": [
        "Web Storefront",
        "Responsive UI"
      ],
      "detailTags": [
        "E-commerce",
        "Online Store",
        "Responsive Shopping",
        "Web Storefront",
        "Responsive UI",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Sep 2017",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Tsjesusministries",
      "description": "Tsjesusministries is an e-commerce experience focused on service presentation, credibility, and stronger lead-generation flows. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "image": "/assets/projects/tsjesusministries.png",
      "href": "https://tsjesusministries.base44.app",
      "tags": [
        "E-commerce",
        "Online Store",
        "Responsive Shopping"
      ],
      "categories": [
        "E-commerce",
        "Business"
      ],
      "stackTags": [
        "Web Storefront",
        "Responsive UI"
      ],
      "detailTags": [
        "E-commerce",
        "Online Store",
        "Responsive Shopping",
        "Web Storefront",
        "Responsive UI",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Oct 2025",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Scandinavian Website Design Ideas",
      "description": "Scandinavian Website Design Ideas is kept in the portfolio as a design and UX reference rather than presented as shipped client work. I use it to study stronger layout structure, content hierarchy, and reusable interface ideas that can inform future implementations.",
      "image": "/assets/projects/Scandinavian .png",
      "href": "https://no.pinterest.com/ideas/scandinavian-website-design/960302836783",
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
      "developmentDate": "Aug 2017",
      "badge": "Theme",
      "rating": 5,
      "entryType": "theme",
      "recommended": true,
      "overview": "This entry is a curated reference from no.pinterest.com, used to study category navigation, merchandising hierarchy, and conversion-focused product pages. I use it as design direction when shaping similar portfolio work, especially where clean structure and reusable patterns matter.",
      "contribution": "I did not build this site as client work. I saved it as a recommended reference to analyze storefront patterns, product page structure, and shopping flow inspiration before translating those ideas into my own implementations.",
      "details": [
        "Reference type: recommended theme/demo entry, not shipped project work.",
        "Why it is useful: strong category navigation, merchandising hierarchy, and conversion-focused product pages.",
        "How I use it: to benchmark storefront patterns, product page structure, and shopping flow inspiration in future builds."
      ]
    },
    {
      "title": "Ljosland Optikk",
      "description": "Ljosland Optikk is an e-commerce experience focused on service presentation, credibility, and stronger lead-generation flows. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "image": "/assets/projects/ljosland-optikk.png",
      "href": "https://www.ljosland-optikk.no",
      "tags": [
        "E-commerce",
        "Online Store",
        "Responsive Shopping"
      ],
      "categories": [
        "E-commerce",
        "Business"
      ],
      "stackTags": [
        "Web Storefront",
        "Responsive UI"
      ],
      "detailTags": [
        "E-commerce",
        "Online Store",
        "Responsive Shopping",
        "Web Storefront",
        "Responsive UI",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Nov 2016",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Vagle Optikk",
      "description": "Vagle Optikk is an e-commerce experience focused on service presentation, credibility, and stronger lead-generation flows. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "image": "/assets/projects/vagle-optikk.png",
      "href": "https://www.vagle-optikk.no/#",
      "tags": [
        "E-commerce",
        "Online Store",
        "Responsive Shopping"
      ],
      "categories": [
        "E-commerce",
        "Business"
      ],
      "stackTags": [
        "Web Storefront",
        "Responsive UI"
      ],
      "detailTags": [
        "E-commerce",
        "Online Store",
        "Responsive Shopping",
        "Web Storefront",
        "Responsive UI",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Aug 2024",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Optiker Grogh",
      "description": "Optiker Grogh is an e-commerce experience focused on service presentation, credibility, and stronger lead-generation flows. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "image": "/assets/projects/optikergkrogh.png",
      "href": "https://www.optikergkrogh.no",
      "tags": [
        "E-commerce",
        "Online Store",
        "Responsive Shopping"
      ],
      "categories": [
        "E-commerce",
        "Business"
      ],
      "stackTags": [
        "Web Storefront",
        "Responsive UI"
      ],
      "detailTags": [
        "E-commerce",
        "Online Store",
        "Responsive Shopping",
        "Web Storefront",
        "Responsive UI",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Jun 2022",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Havblikk Optikk",
      "description": "Havblikk Optikk is an e-commerce experience focused on service presentation, credibility, and stronger lead-generation flows. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "image": "/assets/projects/havblikk-optikk.png",
      "href": "https://www.havblikk-optikk.no",
      "tags": [
        "E-commerce",
        "Online Store",
        "Responsive Shopping"
      ],
      "categories": [
        "E-commerce",
        "Business"
      ],
      "stackTags": [
        "Web Storefront",
        "Responsive UI"
      ],
      "detailTags": [
        "E-commerce",
        "Online Store",
        "Responsive Shopping",
        "Web Storefront",
        "Responsive UI",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Jul 2021",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Nyttsyn",
      "description": "Nyttsyn is an e-commerce experience focused on service presentation, credibility, and stronger lead-generation flows. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "image": "/assets/projects/nyttsyn.png",
      "href": "https://www.nyttsyn.no",
      "tags": [
        "E-commerce",
        "Online Store",
        "Responsive Shopping"
      ],
      "categories": [
        "E-commerce",
        "Business"
      ],
      "stackTags": [
        "Web Storefront",
        "Responsive UI"
      ],
      "detailTags": [
        "E-commerce",
        "Online Store",
        "Responsive Shopping",
        "Web Storefront",
        "Responsive UI",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Feb 2022",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Optikkhuset",
      "description": "Optikkhuset is an e-commerce experience focused on service presentation, credibility, and stronger lead-generation flows. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "image": "/assets/projects/optikkhuset.png",
      "href": "https://optikkhuset.no",
      "tags": [
        "E-commerce",
        "Online Store",
        "Responsive Shopping"
      ],
      "categories": [
        "E-commerce",
        "Business"
      ],
      "stackTags": [
        "Web Storefront",
        "Responsive UI"
      ],
      "detailTags": [
        "E-commerce",
        "Online Store",
        "Responsive Shopping",
        "Web Storefront",
        "Responsive UI",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Aug 2021",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Bolersynssenter",
      "description": "Bolersynssenter is an e-commerce experience focused on service presentation, credibility, and stronger lead-generation flows. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "image": "/assets/projects/bolersynssenter.png",
      "href": "https://www.bolersynssenter.no",
      "tags": [
        "E-commerce",
        "Online Store",
        "Responsive Shopping"
      ],
      "categories": [
        "E-commerce",
        "Business"
      ],
      "stackTags": [
        "Web Storefront",
        "Responsive UI"
      ],
      "detailTags": [
        "E-commerce",
        "Online Store",
        "Responsive Shopping",
        "Web Storefront",
        "Responsive UI",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Jun 2017",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "SR Optikk",
      "description": "SR Optikk is an e-commerce experience focused on service presentation, credibility, and stronger lead-generation flows. I worked on product presentation, mobile shopping flow, and conversion-focused UX so the storefront feels clearer, faster, and easier to buy from.",
      "image": "/assets/projects/sroptikk.png",
      "href": "https://sroptikk.no",
      "tags": [
        "E-commerce",
        "Online Store",
        "Responsive Shopping"
      ],
      "categories": [
        "E-commerce",
        "Business"
      ],
      "stackTags": [
        "Web Storefront",
        "Responsive UI"
      ],
      "detailTags": [
        "E-commerce",
        "Online Store",
        "Responsive Shopping",
        "Web Storefront",
        "Responsive UI",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Jan 2018",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Token Creator",
      "description": "Token Creator is a Web3 product focused on AI-assisted workflows, automation, and clearer product guidance. I worked on simplifying product structure, improving trust and onboarding clarity, and making complex blockchain interactions feel more approachable for end users.",
      "image": "/assets/projects/token-creator.png",
      "href": "https://fluxbeam.xyz/token-creator",
      "tags": [
        "Web3",
        "Token Launch"
      ],
      "categories": [
        "Finance",
        "E-commerce",
        "AI"
      ],
      "stackTags": [
        "Web3"
      ],
      "detailTags": [
        "Web3",
        "Token Launch",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Oct 2025",
      "badge": "Web3",
      "rating": 4.9
    },
    {
      "title": "Betthrob",
      "description": "Betthrob is a Web3 product focused on AI-assisted workflows, automation, and clearer product guidance. I worked on simplifying product structure, improving trust and onboarding clarity, and making complex blockchain interactions feel more approachable for end users.",
      "image": "/assets/projects/betthrob.png",
      "href": "https://betthrob.com",
      "tags": [
        "Web3"
      ],
      "categories": [
        "Finance",
        "E-commerce",
        "AI"
      ],
      "stackTags": [
        "Web3"
      ],
      "detailTags": [
        "Web3",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Nov 2021",
      "badge": "Web3",
      "rating": 5
    },
    {
      "title": "Dexlab",
      "description": "Dexlab is a Web3 product focused on AI-assisted workflows, automation, and clearer product guidance. I worked on simplifying product structure, improving trust and onboarding clarity, and making complex blockchain interactions feel more approachable for end users.",
      "image": "/assets/projects/dexlab.png",
      "href": "https://www.dexlab.space",
      "tags": [
        "Web3",
        "DeFi"
      ],
      "categories": [
        "Finance",
        "E-commerce",
        "AI"
      ],
      "stackTags": [
        "Web3"
      ],
      "detailTags": [
        "Web3",
        "DeFi",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Nov 2025",
      "badge": "Web3",
      "rating": 4.9
    },
    {
      "title": "Hattrick247",
      "description": "Hattrick247 is a Web3 product focused on AI-assisted workflows, automation, and clearer product guidance. I worked on simplifying product structure, improving trust and onboarding clarity, and making complex blockchain interactions feel more approachable for end users.",
      "image": "/assets/projects/hattrick247.png",
      "href": "https://hattrick247.com",
      "tags": [
        "Web3"
      ],
      "categories": [
        "Finance",
        "E-commerce",
        "AI"
      ],
      "stackTags": [
        "Web3"
      ],
      "detailTags": [
        "Web3",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Sep 2016",
      "badge": "Web3",
      "rating": 5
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
      "title": "Goape",
      "description": "Goape is kept in the portfolio as a design and UX reference rather than presented as shipped client work. I use it to study stronger layout structure, content hierarchy, and reusable interface ideas that can inform future implementations.",
      "image": "/assets/projects/goape.png",
      "href": "https://goape.co.uk",
      "tags": [
        "Reference",
        "Theme",
        "Activity",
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
        "Activity",
        "Portfolio",
        "Web Storefront",
        "Responsive UI",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Jan 2024",
      "badge": "Theme",
      "rating": 5,
      "entryType": "theme",
      "recommended": true,
      "overview": "This entry is a curated reference from goape.co.uk, used to study energetic landing sections, clear booking pathways, and high-impact hero treatment. I use it as design direction when shaping similar portfolio work, especially where clean structure and reusable patterns matter.",
      "contribution": "I did not build this site as client work. I saved it as a recommended reference to analyze landing page inspiration, conversion layout ideas, and family activity UX before translating those ideas into my own implementations.",
      "details": [
        "Reference type: recommended theme/demo entry, not shipped project work.",
        "Why it is useful: strong energetic landing sections, clear booking pathways, and high-impact hero treatment.",
        "How I use it: to benchmark landing page inspiration, conversion layout ideas, and family activity UX in future builds."
      ]
    },
    {
      "title": "Flipout",
      "description": "Flipout is kept in the portfolio as a design and UX reference rather than presented as shipped client work. I use it to study stronger layout structure, content hierarchy, and reusable interface ideas that can inform future implementations.",
      "image": "/assets/projects/flipout.png",
      "href": "https://www.flipout.co.uk",
      "tags": [
        "Reference",
        "Theme",
        "Activity",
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
        "Activity",
        "Portfolio",
        "Web Storefront",
        "Responsive UI",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Nov 2019",
      "badge": "Theme",
      "rating": 5,
      "entryType": "theme",
      "recommended": true,
      "overview": "This entry is a curated reference from flipout.co.uk, used to study energetic landing sections, clear booking pathways, and high-impact hero treatment. I use it as design direction when shaping similar portfolio work, especially where clean structure and reusable patterns matter.",
      "contribution": "I did not build this site as client work. I saved it as a recommended reference to analyze landing page inspiration, conversion layout ideas, and family activity UX before translating those ideas into my own implementations.",
      "details": [
        "Reference type: recommended theme/demo entry, not shipped project work.",
        "Why it is useful: strong energetic landing sections, clear booking pathways, and high-impact hero treatment.",
        "How I use it: to benchmark landing page inspiration, conversion layout ideas, and family activity UX in future builds."
      ]
    },
    {
      "title": "Interpret Reference Site",
      "description": "Interpret Reference Site is kept in the portfolio as a design and UX reference rather than presented as shipped client work. I use it to study stronger layout structure, content hierarchy, and reusable interface ideas that can inform future implementations.",
      "image": "/assets/projects/interpret.png",
      "href": "https://interpret.la",
      "tags": [
        "WooCommerce Company",
        "Divi",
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
        "Divi",
        "Reference",
        "Web Storefront",
        "Responsive UI"
      ],
      "detailTags": [
        "WooCommerce Company",
        "Reference",
        "Theme",
        "E-commerce",
        "Divi",
        "Portfolio",
        "Web Storefront",
        "Responsive UI",
        "Conversion-Focused UX"
      ],
      "developmentDate": "Sep 2024",
      "badge": "Theme",
      "rating": 4.9,
      "entryType": "theme",
      "recommended": true,
      "overview": "This entry is a curated reference from interpret.la, used to study category navigation, merchandising hierarchy, and conversion-focused product pages. I use it as design direction when shaping similar portfolio work, especially where clean structure and reusable patterns matter.",
      "contribution": "I did not build this site as client work. I saved it as a recommended reference to analyze storefront patterns, product page structure, and shopping flow inspiration before translating those ideas into my own implementations.",
      "details": [
        "Reference type: recommended theme/demo entry, not shipped project work.",
        "Why it is useful: strong category navigation, merchandising hierarchy, and conversion-focused product pages.",
        "How I use it: to benchmark storefront patterns, product page structure, and shopping flow inspiration in future builds."
      ]
    },
    {
      "title": "Social Coffee Reference Site",
      "description": "Social Coffee Reference Site is kept in the portfolio as a design and UX reference rather than presented as shipped client work. I use it to study stronger layout structure, content hierarchy, and reusable interface ideas that can inform future implementations.",
      "image": "/assets/projects/socialcoffee.png",
      "href": "https://www.socialcoffee.com",
      "tags": [
        "WooCommerce Coffee store",
        "Divi",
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
        "Divi",
        "Reference",
        "Web Storefront",
        "Responsive UI"
      ],
      "detailTags": [
        "WooCommerce Coffee store",
        "Reference",
        "Theme",
        "E-commerce",
        "Divi",
        "Portfolio",
        "Web Storefront",
        "Responsive UI",
        "Conversion-Focused UX"
      ],
      "developmentDate": "Nov 2018",
      "badge": "Theme",
      "rating": 5,
      "entryType": "theme",
      "recommended": true,
      "overview": "This entry is a curated reference from socialcoffee.com, used to study category navigation, merchandising hierarchy, and conversion-focused product pages. I use it as design direction when shaping similar portfolio work, especially where clean structure and reusable patterns matter.",
      "contribution": "I did not build this site as client work. I saved it as a recommended reference to analyze storefront patterns, product page structure, and shopping flow inspiration before translating those ideas into my own implementations.",
      "details": [
        "Reference type: recommended theme/demo entry, not shipped project work.",
        "Why it is useful: strong category navigation, merchandising hierarchy, and conversion-focused product pages.",
        "How I use it: to benchmark storefront patterns, product page structure, and shopping flow inspiration in future builds."
      ]
    },
    {
      "title": "Elio Clothing",
      "description": "Elio Clothing is kept in the portfolio as a design and UX reference rather than presented as shipped client work. I use it to study stronger layout structure, content hierarchy, and reusable interface ideas that can inform future implementations.",
      "image": "/assets/projects/elioclothing.png",
      "href": "http://elioclothing.com",
      "tags": [
        "WooCommerce clothing store",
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
        "WooCommerce clothing store",
        "Reference",
        "Theme",
        "E-commerce",
        "Portfolio",
        "Web Storefront",
        "Responsive UI",
        "Conversion-Focused UX",
        "Product Discovery"
      ],
      "developmentDate": "Mar 2019",
      "badge": "Theme",
      "rating": 5,
      "entryType": "theme",
      "recommended": true,
      "overview": "This entry is a curated reference from elioclothing.com, used to study category navigation, merchandising hierarchy, and conversion-focused product pages. I use it as design direction when shaping similar portfolio work, especially where clean structure and reusable patterns matter.",
      "contribution": "I did not build this site as client work. I saved it as a recommended reference to analyze storefront patterns, product page structure, and shopping flow inspiration before translating those ideas into my own implementations.",
      "details": [
        "Reference type: recommended theme/demo entry, not shipped project work.",
        "Why it is useful: strong category navigation, merchandising hierarchy, and conversion-focused product pages.",
        "How I use it: to benchmark storefront patterns, product page structure, and shopping flow inspiration in future builds."
      ]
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
