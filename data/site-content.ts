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
      "title": "VitDao",
      "src": "_next/vitdaod64f.png?url=%2Fimages%2Fvitdao.png&w=3840&q=75",
      "description": "VitDao is a project for DAO governance, focused on community participation, on-chain coordination, and transparent governance flows. I used Blockchain and Web3 to make complex financial flows feel clearer and more trustworthy.",
      "tags": [
        "Blockchain",
        "CryptoCurrency",
        "+ 2"
      ],
      "href": "https://www.vitadao.com/",
      "rating": 5,
      "badge": "Web3",
      "categories": [
        "Finance"
      ],
      "image": "/assets/projects/vitdao.png",
      "stackTags": [
        "Next.js",
        "Node.js",
        "MongoDB",
        "Web3",
        "TailwindCSS"
      ],
      "detailTags": [
        "DAO",
        "Governance",
        "Web3",
        "Blockchain"
      ],
      "developmentDate": "2021"
    },
    {
      "title": "Metaverse Blockchain",
      "src": "_next/solmium6acc.png?url=%2Fimages%2Fsolmium.png&w=3840&q=75",
      "description": "For Metaverse Blockchain, I prioritized immersive 3D interaction, real-time environments, and WebXR-ready experiences within a project built for metaverse experiences. I used Blockchain to make complex financial flows feel clearer and more trustworthy.",
      "tags": [
        "Blockchain",
        "WebXR",
        "Unity Engine:",
        "Emotion",
        "+ 2"
      ],
      "href": "https://somniumspace.com/",
      "categories": [
        "Finance"
      ],
      "image": "/assets/projects/metaverse-blockchain.png",
      "stackTags": [
        "WebXR",
        "Unity Engine"
      ],
      "rating": 5,
      "detailTags": [
        "Metaverse",
        "VR",
        "Immersive 3D",
        "Blockchain"
      ],
      "developmentDate": "2017",
      "badge": "Web3"
    },
    {
      "title": "Social VR platform",
      "src": "_next/resonate55e1.png?url=%2Fimages%2Fresonate.png&w=3840&q=75",
      "description": "Social VR platform is a project for social VR, focused on shared spaces, identity-driven interaction, and immersive social features. I focused on making advanced behavior feel practical instead of overwhelming.",
      "tags": [
        "AI Developement",
        "C#",
        ".NET",
        "Blockchain",
        "Rust",
        "+ 2"
      ],
      "href": "https://resonite.com/",
      "categories": [
        "AI",
        "Finance"
      ],
      "image": "/assets/projects/social-vr-platform.png",
      "stackTags": [
        "C#",
        ".NET",
        "Rust"
      ],
      "rating": 5,
      "detailTags": [
        "Metaverse",
        "VR",
        "Immersive 3D"
      ],
      "developmentDate": "2023",
      "badge": "Web3"
    },
    {
      "title": "Non-custodial fintech platform",
      "src": "_next/bleapf146.png?url=%2Fimages%2Fbleap.png&w=3840&q=75",
      "description": "Non-custodial fintech platform brings together self-custody finance and wallet-connected flows, smart-contract interactions, and a cleaner Web3 user journey. I used Web3 and Blockchain to make complex financial flows feel clearer and more trustworthy.",
      "tags": [
        "Web3",
        "Blockchain",
        "Defi",
        "CryptoCurrency",
        "+ 2"
      ],
      "href": "https://www.bleap.finance/",
      "rating": 5,
      "badge": "Fintech",
      "categories": [
        "Finance"
      ],
      "image": "/assets/projects/non-custodial-fintech-platform.png",
      "stackTags": [
        "Web3"
      ],
      "detailTags": [
        "Blockchain",
        "Web3",
        "On-chain UX",
        "Wallets"
      ],
      "developmentDate": "2023"
    },
    {
      "title": "Blockchain AI Agent",
      "src": "_next/nyxci161d2.png?url=%2Fimages%2Fnyxci1.png&w=3840&q=75",
      "description": "For Blockchain AI Agent, I prioritized AI-assisted decision flows, on-chain actions, and a cleaner path through complex crypto features within a project built for AI-driven crypto operations. I focused on making advanced behavior feel practical instead of overwhelming.",
      "tags": [
        "AI Developement",
        "Web3",
        "Blockchain",
        "CryptoCurrency",
        "SmartContract",
        "+ 3"
      ],
      "href": "https://nyxcipher.ai/",
      "rating": 5,
      "badge": "AI",
      "categories": [
        "AI",
        "Finance"
      ],
      "image": "/assets/projects/blockchain-ai-agent.png",
      "stackTags": [
        "Web3",
        "Smart Contracts"
      ],
      "detailTags": [
        "Blockchain",
        "Web3",
        "On-chain UX",
        "Crypto Payments"
      ],
      "developmentDate": "2019"
    },
    {
      "title": "GreenTV",
      "src": "_next/greentvd204.png?url=%2Fimages%2Fgreentv.png&w=3840&q=75",
      "description": "With GreenTV, the main priority was community storytelling, smart-contract-backed participation, and a mission-led Web3 experience for a product built around sustainability-focused DAO initiatives. I used Web3, Blockchain, and smart contracts to make complex financial flows feel clearer and more trustworthy.",
      "tags": [
        "Web3",
        "Solidity",
        "Blockchain",
        "SmartContract",
        "+ 2"
      ],
      "href": "https://ecofrog.my.canva.site/greentv-dao",
      "categories": [
        "Finance"
      ],
      "image": "/assets/projects/greentv.png",
      "stackTags": [
        "Web3",
        "Solidity",
        "Smart Contracts"
      ],
      "rating": 5,
      "detailTags": [
        "DAO",
        "Governance",
        "Web3",
        "Blockchain"
      ],
      "developmentDate": "2017",
      "badge": "Web3"
    },
    {
      "title": "Crypto payment Gateway",
      "src": "_next/nefentusb786.png?url=%2Fimages%2Fnefentus.png&w=3840&q=75",
      "description": "Crypto payment Gateway is a project for crypto payments, focused on wallet-connected flows, smart-contract interactions, and a cleaner Web3 user journey. The experience is designed to stay modern, understandable, and easy to navigate.",
      "tags": [
        "Web3",
        "React",
        "Blockchain",
        "Spring Boot",
        "+ 2"
      ],
      "href": "https://nefentus.com/",
      "categories": [
        "Finance"
      ],
      "image": "/assets/projects/crypto-payment-gateway.png",
      "stackTags": [
        "React",
        "Spring Boot",
        "PostgreSQL",
        "Web3"
      ],
      "rating": 5,
      "detailTags": [
        "Blockchain",
        "Web3",
        "On-chain UX",
        "Wallets"
      ],
      "developmentDate": "2020",
      "badge": "Web3"
    },
    {
      "title": "DeFi Project",
      "src": "_next/dexfi1045.png?url=%2Fimages%2Fdexfi.png&w=3840&q=75",
      "description": "For DeFi Project, I prioritized community participation, on-chain coordination, and transparent governance flows within a project built for DAO governance. The experience is designed to stay modern, understandable, and easy to navigate.",
      "tags": [
        "Web3",
        "Defi",
        "Blockchain",
        "DAO",
        "+ 1"
      ],
      "href": "https://dexfi.com/",
      "categories": [
        "Finance"
      ],
      "image": "/assets/projects/defi-project.png",
      "stackTags": [
        "Web3"
      ],
      "rating": 5,
      "detailTags": [
        "DAO",
        "Governance",
        "Web3",
        "DeFi"
      ],
      "developmentDate": "2019",
      "badge": "Web3"
    },
    {
      "title": "Pumpfun Wallet Tool",
      "src": "_next/pumpski3e67.png?url=%2Fimages%2Fpumpski.png&w=3840&q=75",
      "description": "Pumpfun Wallet Tool brings together Solana wallet workflows and wallet-connected flows, smart-contract interactions, and a cleaner Web3 user journey. The experience is designed to stay modern, understandable, and easy to navigate.",
      "tags": [
        "TypeScript",
        "bundler",
        "anchor",
        "web3",
        "Blockchain",
        "+ 3"
      ],
      "href": "https://app.pumpski.fun/",
      "categories": [
        "Finance"
      ],
      "image": "/assets/projects/pumpfun-wallet-tool.png",
      "stackTags": [
        "TypeScript",
        "Node.js",
        "PostgreSQL",
        "anchor",
        "Web3"
      ],
      "rating": 5,
      "detailTags": [
        "Blockchain",
        "Web3",
        "On-chain UX",
        "Wallets"
      ],
      "developmentDate": "2017",
      "badge": "Web3"
    },
    {
      "title": "NFT Game Development",
      "src": "_next/france2ef7.png?url=%2Fimages%2Ffrance.png&w=3840&q=75",
      "description": "With NFT Game Development, the main priority was wallet-connected flows, smart-contract interactions, and a cleaner Web3 user journey for a product built around NFT gaming. The experience is designed to stay modern, understandable, and easy to navigate.",
      "tags": [
        "Typescript",
        "Blockchain",
        "MongoDB",
        "web3",
        "+ 3"
      ],
      "href": "https://france-colombage.com/",
      "categories": [
        "Finance"
      ],
      "image": "/assets/projects/nft-game-development.png",
      "stackTags": [
        "TypeScript",
        "Node.js",
        "MongoDB",
        "Web3"
      ],
      "rating": 4.8,
      "detailTags": [
        "Blockchain",
        "Web3",
        "On-chain UX",
        "Wallets"
      ],
      "developmentDate": "2022",
      "badge": "Web3"
    },
    {
      "title": "Token Launchpad",
      "src": "_next/tokelaunchpad1cc1d.png?url=%2Fimages%2Ftokelaunchpad1.png&w=3840&q=75",
      "description": "Token Launchpad is a project for token launches, focused on wallet-connected flows, smart-contract interactions, and a cleaner Web3 user journey. The goal was to turn technical depth into a smoother product experience.",
      "tags": [
        "Solana",
        "Rust",
        "SmartContract",
        "Web3",
        "Blockchain",
        "+ 1"
      ],
      "href": "https://boop.fun/",
      "categories": [
        "Finance"
      ],
      "image": "/assets/projects/token-launchpad.png",
      "stackTags": [
        "Solana",
        "Rust",
        "Smart Contracts",
        "Web3"
      ],
      "rating": 5,
      "detailTags": [
        "Blockchain",
        "Web3",
        "On-chain UX",
        "Wallets"
      ],
      "developmentDate": "2022",
      "badge": "Web3"
    },
    {
      "title": "Crypto gambling",
      "src": "_next/betpandae02f.png?url=%2Fimages%2Fbetpanda.png&w=3840&q=75",
      "description": "For Crypto gambling, I prioritized wallet-connected flows, smart-contract interactions, and a cleaner Web3 user journey within a project built for crypto gaming. The goal was to turn technical depth into a smoother product experience.",
      "tags": [
        "Web3",
        "Game development",
        "Blockchain",
        "Next",
        "+ 2"
      ],
      "href": "https://betpanda1.io/",
      "categories": [
        "Finance"
      ],
      "image": "/assets/projects/crypto-gambling.png",
      "stackTags": [
        "Next.js",
        "Node.js",
        "MongoDB",
        "Web3"
      ],
      "rating": 5,
      "detailTags": [
        "Blockchain",
        "Web3",
        "On-chain UX",
        "Wallets"
      ],
      "developmentDate": "2016",
      "badge": "Web3"
    },
    {
      "title": "NFT Project",
      "src": "_next/floppyaf4b.png?url=%2Fimages%2Ffloppy.png&w=3840&q=75",
      "description": "NFT Project brings together digital collectibles and wallet-connected flows, smart-contract interactions, and a cleaner Web3 user journey. The goal was to turn technical depth into a smoother product experience.",
      "tags": [
        "Web3",
        "NFT",
        "Blockchain",
        "Next",
        "+ 2"
      ],
      "href": "https://floppylabs.io/",
      "categories": [
        "Finance"
      ],
      "image": "/assets/projects/nft-project.png",
      "stackTags": [
        "Next.js",
        "Node.js",
        "MongoDB",
        "Web3"
      ],
      "rating": 5,
      "detailTags": [
        "Blockchain",
        "Web3",
        "On-chain UX",
        "Wallets"
      ],
      "developmentDate": "2017",
      "badge": "Web3"
    },
    {
      "title": "AI Agent Development",
      "src": "_next/skit16a8.png?url=%2Fimages%2Fskit.png&w=3840&q=75",
      "description": "AI Agent Development is a project for conversational AI workflows, focused on voice-ready conversations, LLM orchestration, and user journeys that feel natural instead of robotic. I focused on making the assistant feel useful in production, not just impressive in a demo.",
      "tags": [
        "AI Developement",
        "AI Agent",
        "Next.js",
        "LLM",
        "+ 4"
      ],
      "href": "https://skit.ai/",
      "categories": [
        "AI"
      ],
      "image": "/assets/projects/ai-agent-development.png",
      "stackTags": [
        "Next.js",
        "Node.js",
        "MongoDB"
      ],
      "rating": 5,
      "detailTags": [
        "AI Agents",
        "Automation",
        "Conversational UX"
      ],
      "developmentDate": "2023",
      "badge": "Automation"
    },
    {
      "title": "AI Agent, Full stack Development",
      "src": "_next/talkie1a1f.png?url=%2Fimages%2Ftalkie.png&w=3840&q=75",
      "description": "For AI Agent, Full stack Development, I prioritized clear medical guidance flows, conversational UX, and trust-first interaction design within a project built for healthcare conversations. I focused on making the assistant feel useful in production, not just impressive in a demo.",
      "tags": [
        "AI Developement",
        "Healthcare",
        "AI Agent",
        "Next.js",
        "+ 5"
      ],
      "href": "https://talkie.ai/",
      "categories": [
        "AI"
      ],
      "image": "/assets/projects/ai-agent-full-stack-development.png",
      "stackTags": [
        "Next.js",
        "Node.js",
        "MongoDB"
      ],
      "rating": 5,
      "detailTags": [
        "AI Agents",
        "Automation",
        "Conversational UX",
        "Healthcare"
      ],
      "developmentDate": "2018",
      "badge": "AI"
    },
    {
      "title": "AI Agent Development",
      "src": "_next/baltoaa41.png?url=%2Fimages%2Fbalto.png&w=3840&q=75",
      "description": "AI Agent Development brings together sales and support assistance and real-time guidance, fast agent workflows, and AI support that stays grounded in the task. I focused on making the assistant feel useful in production, not just impressive in a demo.",
      "tags": [
        "AI Developement",
        "AI Agent",
        "Next.js",
        "LLM",
        "+ 4"
      ],
      "href": "https://www.balto.ai/",
      "categories": [
        "AI"
      ],
      "image": "/assets/projects/ai-agent-development-2.png",
      "stackTags": [
        "Next.js",
        "Node.js",
        "MongoDB"
      ],
      "rating": 5,
      "detailTags": [
        "AI Agents",
        "Automation",
        "Conversational UX"
      ],
      "developmentDate": "2023",
      "badge": "Automation"
    },
    {
      "title": "AI Agent, Full stack development",
      "src": "_next/realtyaib8bc.png?url=%2Fimages%2Frealtyai.png&w=3840&q=75",
      "description": "With AI Agent, Full stack development, the main priority was property discovery, guided recommendations, and lead-friendly conversational flows for a product built around real-estate AI guidance. I focused on making the assistant feel useful in production, not just impressive in a demo.",
      "tags": [
        "AI Developement",
        "AI Agent",
        "Next.js",
        "LLM",
        "+ 5"
      ],
      "href": "https://realtyaiexperts.com/",
      "categories": [
        "AI"
      ],
      "image": "/assets/projects/ai-agent-full-stack-development-2.png",
      "stackTags": [
        "Next.js",
        "Node.js",
        "MongoDB"
      ],
      "rating": 5,
      "detailTags": [
        "AI Agents",
        "Automation",
        "Conversational UX",
        "Property"
      ],
      "developmentDate": "2022",
      "badge": "AI"
    },
    {
      "title": "AI Agent Development",
      "src": "_next/intercom5793.png?url=%2Fimages%2Fintercom.png&w=3840&q=75",
      "description": "AI Agent Development is presented here as a UI/UX-focused support experience, centered on conversational flows, guided self-service, and cleaner task completion across a modern SaaS interface.",
      "tags": [
        "UI/UX",
        "Chat UX",
        "SaaS Design",
        "Support Platform",
        "+ 5"
      ],
      "href": "https://www.intercom.com/",
      "categories": [
        "AI"
      ],
      "image": "/assets/projects/ai-agent-development-3.png",
      "stackTags": [
        "Next.js",
        "Node.js",
        "MongoDB"
      ],
      "rating": 5,
      "detailTags": [
        "AI Agents",
        "Automation",
        "Conversational UX",
        "Customer Support"
      ],
      "developmentDate": "2015",
      "badge": "Automation"
    },
    {
      "title": "Trip & Road Planner: Triplix",
      "src": "_next/mobile1a922.png?url=%2Fimages%2Fmobile1.png&w=3840&q=75",
      "description": "Trip & Road Planner: Triplix is a project for trip planning, focused on itineraries, recommendations, and trip organization in one mobile flow. I kept the AI layer helpful without making the app feel heavy or overcomplicated.",
      "tags": [
        "iOS",
        "Mobile App",
        "Travel Planning",
        "AI Assistant",
        "+ 4"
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
        "Node.js",
        "MongoDB"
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
        "AI Itineraries",
        "Expense Tracking"
      ],
      "developmentDate": "2025",
      "badge": "UI/UX"
    },
    {
      "title": "Steller: Travel & Trip Planner",
      "src": "_next/mobile2e1b9.png?url=%2Fimages%2Fmobile2.png&w=3840&q=75",
      "description": "Steller: Travel & Trip Planner is a project for trip planning, focused on itineraries, recommendations, and trip organization in one mobile flow. I kept the flow light, intuitive, and well suited to repeat use on mobile.",
      "tags": [
        "iOS",
        "Mobile App",
        "Travel Planning",
        "Itinerary",
        "+ 4"
      ],
      "href": "https://apps.apple.com/gb/app/steller-travel-trip-planner/id785128002",
      "rating": 4.7,
      "iosUrl": "https://apps.apple.com/gb/app/steller-travel-trip-planner/id785128002",
      "categories": [
        "Mobile"
      ],
      "image": "/assets/projects/steller-travel-trip-planner.png",
      "stackTags": [
        "iOS",
        "Node.js",
        "MongoDB"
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
        "Video Guides"
      ],
      "developmentDate": "2015",
      "badge": "UI/UX"
    },
    {
      "title": "Marketplace: Buy and Sell",
      "src": "_next/mobile3e44f.png?url=%2Fimages%2Fmobile3.png&w=3840&q=75",
      "description": "For Marketplace: Buy and Sell, I prioritized search, filters, and trust-building flows for buyers and sellers within a project built for peer-to-peer commerce. I kept the flow light, intuitive, and well suited to repeat use on mobile.",
      "tags": [
        "iOS",
        "Mobile App",
        "E-commerce",
        "Marketplace",
        "+ 4"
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
        "Node.js",
        "MongoDB"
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
        "Marketplace",
        "Buy & Sell",
        "Local Commerce",
        "Classifieds"
      ],
      "developmentDate": "2021",
      "badge": "Marketplace"
    },
    {
      "title": "Rightmove: Property Search",
      "src": "_next/mobile4d959.png?url=%2Fimages%2Fmobile4.png&w=3840&q=75",
      "description": "Rightmove: Property Search brings together property search and listing discovery, map browsing, and fast paths to property inquiries. I kept the flow light, intuitive, and well suited to repeat use on mobile.",
      "tags": [
        "iOS",
        "Mobile App",
        "Real Estate",
        "Property Search",
        "+ 4"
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
        "Node.js",
        "MongoDB",
        "Android"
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
        "Real Estate",
        "Rentals",
        "Home Buying"
      ],
      "developmentDate": "2015",
      "badge": "UI/UX"
    },
    {
      "title": "Zoopla: Home Property Search UK",
      "src": "_next/mobile5ec7d.png?url=%2Fimages%2Fmobile5.png&w=3840&q=75",
      "description": "With Zoopla: Home Property Search UK, the main priority was listing discovery, map browsing, and fast paths to property inquiries for a product built around property search. I kept the flow light, intuitive, and well suited to repeat use on mobile.",
      "tags": [
        "iOS",
        "Mobile App",
        "Real Estate",
        "Property Search",
        "+ 4"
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
        "Node.js",
        "MongoDB",
        "Android"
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
        "Property Search",
        "Real Estate",
        "UK Housing",
        "Market Data"
      ],
      "developmentDate": "2015",
      "badge": "UI/UX"
    },
    {
      "title": "Sports Tracker: Run Bike Hike",
      "src": "_next/mobile6898b.png?url=%2Fimages%2Fmobile6.png&w=3840&q=75",
      "description": "Sports Tracker: Run Bike Hike is a project for activity tracking, focused on GPS-backed activity logging, progress visibility, and habit-friendly UX. The app experience is built to feel fast, clear, and easy to use on the go.",
      "tags": [
        "iOS",
        "Mobile App",
        "Fitness Tracking",
        "GPS",
        "+ 4"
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
        "Node.js",
        "MongoDB",
        "Android"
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
        "Fitness Tracking",
        "Running",
        "Cycling",
        "Hiking"
      ],
      "developmentDate": "2015",
      "badge": "HealthTech"
    },
    {
      "title": "DeliveryApp: Courier Delivery",
      "src": "_next/mobile77dd5.png?url=%2Fimages%2Fmobile7.png&w=3840&q=75",
      "description": "For DeliveryApp: Courier Delivery, I prioritized real-time tracking, operational clarity, and simpler fulfillment journeys within a project built for delivery logistics. The app experience is built to feel fast, clear, and easy to use on the go.",
      "tags": [
        "iOS",
        "Mobile App",
        "Delivery",
        "Logistics",
        "+ 4"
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
        "Node.js",
        "MongoDB"
      ],
      "links": [
        {
          "label": "iOS",
          "url": "https://apps.apple.com/gb/app/deliveryapp-courier-delivery/id1309637944",
          "platform": "iOS"
        }
      ],
      "detailTags": [
        "Courier Delivery",
        "On-demand Delivery",
        "Logistics"
      ],
      "developmentDate": "2019",
      "badge": "Mobile App"
    },
    {
      "title": "Swiftee: Instant Courier",
      "src": "_next/mobile8ced6.png?url=%2Fimages%2Fmobile8.png&w=3840&q=75",
      "description": "Swiftee: Instant Courier brings together delivery logistics and real-time tracking, operational clarity, and simpler fulfillment journeys. The app experience is built to feel fast, clear, and easy to use on the go.",
      "tags": [
        "iOS",
        "Mobile App",
        "Delivery",
        "Instant Courier",
        "+ 4"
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
        "Node.js",
        "MongoDB"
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
        "Courier Delivery",
        "Same-day Delivery",
        "Logistics"
      ],
      "developmentDate": "2015",
      "badge": "Mobile App"
    },
    {
      "title": "Snappy Shopper: Grocery Delivery",
      "src": "_next/mobile953d7.png?url=%2Fimages%2Fmobile9.png&w=3840&q=75",
      "description": "With Snappy Shopper: Grocery Delivery, the main priority was real-time tracking, operational clarity, and simpler fulfillment journeys for a product built around delivery logistics. The app experience is built to feel fast, clear, and easy to use on the go.",
      "tags": [
        "iOS",
        "Mobile App",
        "Grocery Delivery",
        "Food & Drink",
        "+ 4"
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
        "Node.js",
        "MongoDB"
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
        "Convenience Retail",
        "Local Shopping"
      ],
      "developmentDate": "2017",
      "badge": "Mobile App"
    },
    {
      "title": "TradingVPS: VPS Hosting for Trading",
      "src": "_next/trading13b02.png?url=%2Fimages%2Ftrading1.png&w=3840&q=75",
      "description": "With TradingVPS: VPS Hosting for Trading, the main priority was speed, uptime, and infrastructure built for latency-sensitive execution for a product built around low-latency trading infrastructure. The goal was to turn technical depth into a smoother product experience.",
      "tags": [
        "VPS Hosting",
        "Trading Infrastructure",
        "Low Latency",
        "Windows Server",
        "+ 4"
      ],
      "href": "https://tradingvps.io/",
      "categories": [
        "Finance"
      ],
      "image": "/assets/projects/tradingvps-vps-hosting-for-trading.png",
      "stackTags": [
        "VPS Hosting",
        "Windows Server"
      ],
      "rating": 5,
      "detailTags": [
        "Trading Infrastructure",
        "Hosting",
        "Low Latency"
      ],
      "developmentDate": "2023"
    },
    {
      "title": "TurboTrade: Trading Platform",
      "src": "_next/trading20a98.png?url=%2Fimages%2Ftrading2.png&w=3840&q=75",
      "description": "TurboTrade: Trading Platform is a project for active trading, focused on fast data handling, execution visibility, and interfaces tuned for active traders. It is built to feel fast, credible, and approachable for end users.",
      "tags": [
        "Trading Platform",
        "Financial Technology",
        "Real-time Trading",
        "Web Application",
        "+ 3"
      ],
      "href": "https://turbotrade.tech/",
      "rating": 5,
      "categories": [
        "Finance"
      ],
      "image": "/assets/projects/turbotrade-trading-platform.png",
      "stackTags": [
        "Web Application",
        "Node.js",
        "PostgreSQL"
      ],
      "detailTags": [
        "Trading",
        "Finance",
        "Execution"
      ],
      "developmentDate": "2017"
    },
    {
      "title": "Spaace: Trading Platform",
      "src": "_next/trading3b972.png?url=%2Fimages%2Ftrading3.png&w=3840&q=75",
      "description": "For Spaace: Trading Platform, I prioritized fast data handling, execution visibility, and interfaces tuned for active traders within a project built for active trading. It is built to feel fast, credible, and approachable for end users.",
      "tags": [
        "Trading Platform",
        "Financial Technology",
        "Trading Tools",
        "Web Application",
        "+ 3"
      ],
      "href": "https://spaace.io/",
      "categories": [
        "Finance"
      ],
      "image": "/assets/projects/spaace-trading-platform.png",
      "stackTags": [
        "Web Application",
        "Node.js",
        "PostgreSQL"
      ],
      "rating": 4.9,
      "detailTags": [
        "Trading",
        "Finance",
        "Execution"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "TradoxVPS: VPS for Trading",
      "src": "_next/trading4d4be.png?url=%2Fimages%2Ftrading4.png&w=3840&q=75",
      "description": "TradoxVPS: VPS for Trading brings together low-latency trading infrastructure and speed, uptime, and infrastructure built for latency-sensitive execution. It is built to feel fast, credible, and approachable for end users.",
      "tags": [
        "VPS Hosting",
        "Trading Infrastructure",
        "Low Latency",
        "Trading Servers",
        "+ 3"
      ],
      "href": "https://tradoxvps.com/",
      "categories": [
        "Finance"
      ],
      "image": "/assets/projects/tradoxvps-vps-for-trading.png",
      "stackTags": [
        "VPS Hosting"
      ],
      "rating": 5,
      "detailTags": [
        "Trading Infrastructure",
        "Hosting",
        "Low Latency"
      ],
      "developmentDate": "2017"
    },
    {
      "title": "Solana Sniper Bot",
      "src": "_next/solana-sniperbotd1f1.png?url=%2Fimages%2Fsolana-sniper%20bot.png&w=3840&q=75",
      "description": "Solana Sniper Bot is a project for high-speed Solana execution, focused on wallet-connected flows, smart-contract interactions, and a cleaner Web3 user journey. I prioritized speed and reliability without turning the workflow into a black box.",
      "tags": [
        "Automation",
        "Solana",
        "Trading Bot",
        "Sniper Bot",
        "Web3",
        "Blockchain",
        "+ 6"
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
        "Private workflow"
      ],
      "developmentDate": "2016",
      "badge": "Web3",
      "overview": "Internal workflow example prepared for portfolio presentation without a public live URL.",
      "contribution": "Built as a reusable automation concept showing orchestration logic, system flows, and production-minded backend thinking."
    },
    {
      "title": "Arbitrage Bot",
      "src": "_next/solana-arbitrage-bot9331.png?url=%2Fimages%2Fsolana-arbitrage-bot.png&w=3840&q=75",
      "description": "For Arbitrage Bot, I prioritized wallet-connected flows, smart-contract interactions, and a cleaner Web3 user journey within a project built for DEX arbitrage. I prioritized speed and reliability without turning the workflow into a black box.",
      "tags": [
        "Automation",
        "Arbitrage Trading",
        "Trading Bot",
        "Solana",
        "DEX Arbitrage",
        "Blockchain",
        "+ 6"
      ],
      "href": null,
      "categories": [
        "Automation",
        "Finance"
      ],
      "image": "/assets/projects/arbitrage-bot.png",
      "stackTags": [
        "Solana"
      ],
      "rating": 5,
      "detailTags": [
        "Blockchain",
        "Web3",
        "On-chain UX",
        "Wallets",
        "Private workflow"
      ],
      "developmentDate": "2016",
      "badge": "Web3",
      "overview": "Internal workflow example prepared for portfolio presentation without a public live URL.",
      "contribution": "Built as a reusable automation concept showing orchestration logic, system flows, and production-minded backend thinking."
    },
    {
      "title": "Nordic Rooms: Scandinavian Homewares",
      "src": "_next/shop1fee9.png?url=%2Fimages%2Fnordicrooms.png&w=3840&q=75",
      "description": "Nordic Rooms: Scandinavian Homewares is a project for homewares, focused on merchandising, mobile shopping, and a checkout experience with less friction. I shaped the store to support product discovery, trust, and smoother conversions.",
      "tags": [
        "Shopify",
        "E-commerce",
        "Homewares",
        "nordicrooms",
        "+ 3"
      ],
      "href": "https://www.nordicrooms.com.au/",
      "rating": 5,
      "categories": [
        "E-commerce"
      ],
      "image": "/assets/projects/nordicrooms-shop.png",
      "stackTags": [
        "Shopify"
      ],
      "detailTags": [
        "DTC",
        "Online Store",
        "Conversion-Focused"
      ],
      "developmentDate": "2020",
      "badge": "Branding"
    },
    {
      "title": "Shark Eyes Global: Swimming Gear & B2B Platform",
      "src": "_next/shop1fee9.png?url=%2Fimages%2Fsharkeyes.png&w=3840&q=75",
      "description": "For Shark Eyes Global: Swimming Gear & B2B Platform, I prioritized merchandising, mobile shopping, and a checkout experience with less friction within a project built for swimming gear. I shaped the store to support product discovery, trust, and smoother conversions.",
      "tags": [
        "Vue.js",
        "React",
        "Shopify",
        "Swimming Gear",
        "B2B",
        "+ 3"
      ],
      "href": "https://www.sharkeyesglobal.com/",
      "categories": [
        "E-commerce"
      ],
      "image": "/assets/projects/sharkeyes-shop.png",
      "stackTags": [
        "Vue.js",
        "React",
        "Shopify"
      ],
      "rating": 5,
      "detailTags": [
        "DTC",
        "Online Store",
        "Conversion-Focused"
      ],
      "developmentDate": "2020",
      "badge": "B2B"
    },
    {
      "title": "Topify Store: Canadian Online Retail",
      "src": "_next/shop1fee9.png?url=%2Fimages%2Ftopifystore.png&w=3840&q=75",
      "description": "Topify Store: Canadian Online Retail brings together online retail and merchandising, mobile shopping, and a checkout experience with less friction. I shaped the store to support product discovery, trust, and smoother conversions.",
      "tags": [
        "Shopify",
        "E-commerce",
        "Online Retail",
        "topifystore",
        "+ 3"
      ],
      "href": "https://topifystore.ca/",
      "categories": [
        "E-commerce"
      ],
      "image": "/assets/projects/topifystore-shop.png",
      "stackTags": [
        "Shopify"
      ],
      "rating": 5,
      "detailTags": [
        "DTC",
        "Online Store",
        "Conversion-Focused"
      ],
      "developmentDate": "2018",
      "badge": "Branding"
    },
    {
      "title": "RSChrono: Precision Timepieces & Accessories",
      "src": "_next/shop1fee9.png?url=%2Fimages%2Frschrono.png&w=3840&q=75",
      "description": "RSChrono: Precision Timepieces & Accessories is a project for premium watches, focused on merchandising, mobile shopping, and a checkout experience with less friction. The storefront is designed to balance brand presentation with a faster path to purchase.",
      "tags": [
        "Shopify",
        "E‑commerce",
        "Watches",
        "Accessories",
        "rschrono",
        "+ 3"
      ],
      "href": "https://www.rschrono.com/",
      "categories": [
        "E-commerce"
      ],
      "image": "/assets/projects/rschrono-shop.png",
      "stackTags": [
        "Shopify"
      ],
      "rating": 5,
      "detailTags": [
        "DTC",
        "Online Store",
        "Conversion-Focused"
      ],
      "developmentDate": "2021",
      "badge": "Branding"
    },
    {
      "title": "Ultima Peak: Adventure & Travel",
      "src": "_next/ultimapeak123.png?url=%2Fimages%2Fultimapeak.png&w=3840&q=75",
      "description": "For Ultima Peak: Adventure & Travel, I prioritized merchandising, mobile shopping, and a checkout experience with less friction within a project built for adventure travel. The storefront is designed to balance brand presentation with a faster path to purchase.",
      "tags": [
        "Shopify",
        "E-commerce",
        "Adventure",
        "UltimaPeak",
        "Payment",
        "SEO"
      ],
      "href": "https://ultimapeak.com/",
      "categories": [
        "E-commerce"
      ],
      "image": "/assets/projects/ultimapeak-travel.png",
      "stackTags": [
        "Shopify"
      ],
      "rating": 5,
      "detailTags": [
        "Travel",
        "Planning",
        "Bookings"
      ],
      "developmentDate": "2024",
      "badge": "UI/UX"
    },
    {
      "title": "9Teen Boutique: Women's Fashion",
      "src": "_next/shop1fee9.png?url=%2Fimages%2F9teenboutique.png&w=3840&q=75",
      "description": "9Teen Boutique: Women's Fashion brings together women's fashion and merchandising, mobile shopping, and a checkout experience with less friction. The storefront is designed to balance brand presentation with a faster path to purchase.",
      "tags": [
        "Shopify",
        "E-commerce",
        "Women's Fashion",
        "Amazon Web services",
        "Shop Pay",
        "Apple Pay",
        "Conversion Bear theme"
      ],
      "href": "https://9teenboutique.com/",
      "categories": [
        "E-commerce"
      ],
      "image": "/assets/projects/9teenboutique-shop.png",
      "stackTags": [
        "Shopify"
      ],
      "rating": 5,
      "detailTags": [
        "DTC",
        "Online Store",
        "Conversion-Focused"
      ],
      "developmentDate": "2025",
      "badge": "Branding"
    },
    {
      "title": "Shop Ambiance: Women's Fashion Boutique",
      "src": "_next/shop1fee9.png?url=%2Fimages%2Fshopambiance.png&w=3840&q=75",
      "description": "With Shop Ambiance: Women's Fashion Boutique, the main priority was merchandising, mobile shopping, and a checkout experience with less friction for a product built around women's fashion. The storefront is designed to balance brand presentation with a faster path to purchase.",
      "tags": [
        "Shopify",
        "E-commerce",
        "Women's Fashion",
        "shopambiance",
        "+ 3"
      ],
      "href": "https://www.shopambiance.com/",
      "categories": [
        "E-commerce"
      ],
      "image": "/assets/projects/shopambiance-shop.png",
      "stackTags": [
        "Shopify"
      ],
      "rating": 5,
      "detailTags": [
        "DTC",
        "Online Store",
        "Conversion-Focused"
      ],
      "developmentDate": "2021",
      "badge": "Branding"
    },
    {
      "title": "Knee Brace Australia: Ergonomic Knee Braces",
      "src": "_next/shop1fee9.png?url=%2Fimages%2Fkneebrace.png&w=3840&q=75",
      "description": "Knee Brace Australia: Ergonomic Knee Braces is a project for orthopedic support products, focused on merchandising, mobile shopping, and a checkout experience with less friction. The result is a shopping journey that feels more polished from landing page to checkout.",
      "tags": [
        "Shopify",
        "E-commerce",
        "kneebraceaustralia",
        "Health",
        "Wellness",
        "+ 3"
      ],
      "href": "https://kneebraceaustralia.com.au/",
      "categories": [
        "E-commerce"
      ],
      "image": "/assets/projects/kneebrace-shop.png",
      "stackTags": [
        "Shopify"
      ],
      "rating": 5,
      "detailTags": [
        "DTC",
        "Online Store",
        "Conversion-Focused"
      ],
      "developmentDate": "2017",
      "badge": "Branding"
    },
    {
      "title": "Fragrance.one: Premium Fragrances",
      "src": "_next/shop1fee9.png?url=%2Fimages%2Fshop1.png&w=3840&q=75",
      "description": "For Fragrance.one: Premium Fragrances, I prioritized merchandising, mobile shopping, and a checkout experience with less friction within a project built for premium fragrances. The result is a shopping journey that feels more polished from landing page to checkout.",
      "tags": [
        "Shopify",
        "E-commerce",
        "Premium Fragrances",
        "fragrance",
        "+ 3"
      ],
      "href": "https://www.fragrance.one/",
      "categories": [
        "E-commerce"
      ],
      "image": "/assets/projects/fragranceone-shop.png",
      "stackTags": [
        "Shopify"
      ],
      "rating": 5,
      "detailTags": [
        "DTC",
        "Online Store",
        "Conversion-Focused"
      ],
      "developmentDate": "2021",
      "badge": "Branding"
    },
    {
      "title": "Gymshark: Fitness Apparel & Accessories",
      "src": "_next/shop1fee9.png?url=%2Fimages%2Fshop1.png&w=3840&q=75",
      "description": "Gymshark: Fitness Apparel & Accessories brings together fitness apparel and merchandising, mobile shopping, and a checkout experience with less friction. The result is a shopping journey that feels more polished from landing page to checkout.",
      "tags": [
        "Shopify",
        "E-commerce",
        "Fitness Apparel & Accessories",
        "gymshark",
        "+ 3"
      ],
      "href": "https://www.gymshark.com/",
      "categories": [
        "E-commerce"
      ],
      "image": "/assets/projects/gymshark-shop.png",
      "stackTags": [
        "Shopify"
      ],
      "rating": 5,
      "detailTags": [
        "Fitness",
        "Tracking",
        "Outdoor Sports"
      ],
      "developmentDate": "2015",
      "badge": "SEO"
    },
    {
      "title": "Ruggable: Washable Rugs",
      "src": "_next/shop1fee9.png?url=%2Fimages%2Fshop1.png&w=3840&q=75",
      "description": "With Ruggable: Washable Rugs, the main priority was merchandising, mobile shopping, and a checkout experience with less friction for a product built around home decor. The result is a shopping journey that feels more polished from landing page to checkout.",
      "tags": [
        "Shopify",
        "E-commerce",
        "Home Decor",
        "Washable Rugs",
        "+ 3"
      ],
      "href": "https://ruggable.com/",
      "categories": [
        "E-commerce"
      ],
      "image": "/assets/projects/ruggable-washable-rugs.png",
      "stackTags": [
        "Shopify"
      ],
      "rating": 5,
      "detailTags": [
        "DTC",
        "Online Store",
        "Conversion-Focused"
      ],
      "developmentDate": "2015",
      "badge": "SEO"
    },
    {
      "title": "Tiny Organics: Organic Baby Food",
      "src": "_next/shop2b66f.png?url=%2Fimages%2Fshop2.png&w=3840&q=75",
      "description": "Tiny Organics: Organic Baby Food is a project for baby nutrition, focused on merchandising, mobile shopping, and a checkout experience with less friction. It is built to improve browsing, mobile performance, and buying confidence.",
      "tags": [
        "Shopify",
        "E-commerce",
        "Organic Food",
        "Baby Products",
        "+ 3"
      ],
      "href": "https://www.tinyorganics.com/",
      "categories": [
        "E-commerce"
      ],
      "image": "/assets/projects/tiny-organics-organic-baby-food.png",
      "stackTags": [
        "Shopify"
      ],
      "rating": 5,
      "detailTags": [
        "DTC",
        "Online Store",
        "Conversion-Focused"
      ],
      "developmentDate": "2018",
      "badge": "Branding"
    },
    {
      "title": "Cheekbone Beauty: Indigenous Beauty Brand",
      "src": "_next/shop3f65c.png?url=%2Fimages%2Fshop3.png&w=3840&q=75",
      "description": "For Cheekbone Beauty: Indigenous Beauty Brand, I prioritized merchandising, mobile shopping, and a checkout experience with less friction within a project built for beauty products. It is built to improve browsing, mobile performance, and buying confidence.",
      "tags": [
        "Shopify",
        "E-commerce",
        "Beauty Products",
        "Cosmetics",
        "+ 3"
      ],
      "href": "https://www.cheekbonebeauty.com/",
      "categories": [
        "E-commerce"
      ],
      "image": "/assets/projects/cheekbone-beauty-indigenous-beauty-brand.png",
      "stackTags": [
        "Shopify"
      ],
      "rating": 5,
      "detailTags": [
        "DTC",
        "Online Store",
        "Conversion-Focused"
      ],
      "developmentDate": "2016",
      "badge": "Branding"
    },
    {
      "title": "Pip Snacks: Premium Snacks",
      "src": "_next/shop49386.png?url=%2Fimages%2Fshop4.png&w=3840&q=75",
      "description": "Pip Snacks: Premium Snacks brings together snack products and merchandising, mobile shopping, and a checkout experience with less friction. It is built to improve browsing, mobile performance, and buying confidence.",
      "tags": [
        "Shopify",
        "E-commerce",
        "Food & Beverage",
        "Snacks",
        "+ 3"
      ],
      "href": "https://www.pipsnacks.com/",
      "categories": [
        "E-commerce"
      ],
      "image": "/assets/projects/pip-snacks-premium-snacks.png",
      "stackTags": [
        "Shopify"
      ],
      "rating": 5,
      "detailTags": [
        "DTC",
        "Online Store",
        "Conversion-Focused"
      ],
      "developmentDate": "2015",
      "badge": "Branding"
    },
    {
      "title": "Houseplant: Cannabis Lifestyle Brand",
      "src": "_next/shop58b17.png?url=%2Fimages%2Fshop5.png&w=3840&q=75",
      "description": "With Houseplant: Cannabis Lifestyle Brand, the main priority was merchandising, mobile shopping, and a checkout experience with less friction for a product built around lifestyle products. It is built to improve browsing, mobile performance, and buying confidence.",
      "tags": [
        "Shopify",
        "E-commerce",
        "Lifestyle Brand",
        "Cannabis",
        "+ 3"
      ],
      "href": "https://www.houseplant.com/",
      "categories": [
        "E-commerce"
      ],
      "image": "/assets/projects/houseplant-cannabis-lifestyle-brand.png",
      "stackTags": [
        "Shopify"
      ],
      "rating": 5,
      "detailTags": [
        "DTC",
        "Online Store",
        "Conversion-Focused"
      ],
      "developmentDate": "2019",
      "badge": "Branding"
    },
    {
      "title": "Luxy Hair: Hair Extensions",
      "src": "_next/shop643b0.png?url=%2Fimages%2Fshop6.png&w=3840&q=75",
      "description": "Luxy Hair: Hair Extensions is a project for beauty products, focused on merchandising, mobile shopping, and a checkout experience with less friction. I shaped the store to support product discovery, trust, and smoother conversions.",
      "tags": [
        "Shopify",
        "E-commerce",
        "Beauty Products",
        "Hair Extensions",
        "+ 3"
      ],
      "href": "https://www.luxyhair.com/",
      "categories": [
        "E-commerce"
      ],
      "image": "/assets/projects/luxy-hair-hair-extensions.png",
      "stackTags": [
        "Shopify"
      ],
      "rating": 4.8,
      "detailTags": [
        "DTC",
        "Online Store",
        "Conversion-Focused"
      ],
      "developmentDate": "2015",
      "badge": "Branding"
    },
    {
      "title": "E-commerce Order Processing Automation",
      "src": "_next/11660.png?url=%2Fimages%2Fautomation%2F1.png&w=3840&q=75",
      "description": "E-commerce Order Processing Automation is a project for order operations, focused on order intake, fulfillment handoffs, and fewer delays between customer action and back-office processing. It helps teams move faster by turning repetitive decisions into structured workflows.",
      "tags": [
        "AI Development",
        "Automation",
        "make.com",
        "API Integration",
        "Webhooks",
        "Data Transformation",
        "+ 1"
      ],
      "href": null,
      "categories": [
        "AI",
        "Automation"
      ],
      "image": "/assets/projects/e-commerce-order-processing-automation.png",
      "stackTags": [
        "Make",
        "Webhooks"
      ],
      "rating": 5,
      "detailTags": [
        "AI Product",
        "Automation",
        "Conversational UX",
        "Workflow Automation",
        "Private workflow"
      ],
      "developmentDate": "2016",
      "badge": "Automation",
      "overview": "Internal workflow example prepared for portfolio presentation without a public live URL.",
      "contribution": "Built as a reusable automation concept showing orchestration logic, system flows, and production-minded backend thinking."
    },
    {
      "title": "Customer Support Ticket Routing System",
      "src": "_next/2f966.png?url=%2Fimages%2Fautomation%2F2.png&w=3840&q=75",
      "description": "For Customer Support Ticket Routing System, I prioritized ticket classification, routing logic, and shorter response times for support teams within a project built for support triage. It helps teams move faster by turning repetitive decisions into structured workflows.",
      "tags": [
        "AI Development",
        "Automation",
        "n8n",
        "Workflow Automation",
        "Conditional Logic",
        "Email Integration",
        "+ 1"
      ],
      "href": null,
      "categories": [
        "AI",
        "Automation"
      ],
      "image": "/assets/projects/customer-support-ticket-routing-system.png",
      "stackTags": [
        "n8n"
      ],
      "rating": 5,
      "detailTags": [
        "AI Product",
        "Automation",
        "Conversational UX",
        "Workflow Automation",
        "Private workflow"
      ],
      "developmentDate": "2016",
      "badge": "Automation",
      "overview": "Internal workflow example prepared for portfolio presentation without a public live URL.",
      "contribution": "Built as a reusable automation concept showing orchestration logic, system flows, and production-minded backend thinking."
    },
    {
      "title": "Social Media Content Scheduler",
      "src": "_next/36543.png?url=%2Fimages%2Fautomation%2F3.png&w=3840&q=75",
      "description": "Social Media Content Scheduler is a project for content publishing, focused on planning, scheduling, and consistent publishing across connected channels. The workflow reduces manual effort and makes handoffs between systems more dependable.",
      "tags": [
        "Automation",
        "make.com",
        "Social Media API",
        "Content Management",
        "Scheduling",
        "+ 1"
      ],
      "href": null,
      "categories": [
        "Automation"
      ],
      "image": "/assets/projects/social-media-content-scheduler.png",
      "stackTags": [
        "Make"
      ],
      "rating": 5,
      "detailTags": [
        "Automation",
        "Workflow Automation",
        "Integrations",
        "Private workflow"
      ],
      "developmentDate": "2016",
      "overview": "Internal workflow example prepared for portfolio presentation without a public live URL.",
      "contribution": "Built as a reusable automation concept showing orchestration logic, system flows, and production-minded backend thinking."
    },
    {
      "title": "Lead Generation & CRM Sync",
      "src": "_next/46f6e.png?url=%2Fimages%2Fautomation%2F4.png&w=3840&q=75",
      "description": "For Lead Generation & CRM Sync, I prioritized capture forms, lead scoring, and reliable handoffs into the CRM within a project built for lead capture and CRM syncing. The workflow reduces manual effort and makes handoffs between systems more dependable.",
      "tags": [
        "Automation",
        "n8n",
        "CRM Integration",
        "Lead Scoring",
        "Data Enrichment",
        "+ 1"
      ],
      "href": null,
      "categories": [
        "Automation"
      ],
      "image": "/assets/projects/lead-generation-crm-sync.png",
      "stackTags": [
        "n8n"
      ],
      "rating": 5,
      "detailTags": [
        "Automation",
        "Workflow Automation",
        "Integrations",
        "Private workflow"
      ],
      "developmentDate": "2016",
      "overview": "Internal workflow example prepared for portfolio presentation without a public live URL.",
      "contribution": "Built as a reusable automation concept showing orchestration logic, system flows, and production-minded backend thinking."
    },
    {
      "title": "Invoice & Payment Processing Automation",
      "src": "_next/58989.png?url=%2Fimages%2Fautomation%2F5.png&w=3840&q=75",
      "description": "Invoice & Payment Processing Automation brings together billing operations and invoice creation, payment updates, and cleaner accounting handoffs. The workflow reduces manual effort and makes handoffs between systems more dependable.",
      "tags": [
        "make.com",
        "Payment Gateway",
        "Accounting Software",
        "Invoice Generation",
        "+ 1"
      ],
      "href": null,
      "categories": [
        "Automation"
      ],
      "image": "/assets/projects/invoice-payment-processing-automation.png",
      "stackTags": [
        "Make"
      ],
      "rating": 5,
      "detailTags": [
        "Crypto Payments",
        "Fintech",
        "Transactions",
        "Private workflow"
      ],
      "developmentDate": "2016",
      "overview": "Internal workflow example prepared for portfolio presentation without a public live URL.",
      "contribution": "Built as a reusable automation concept showing orchestration logic, system flows, and production-minded backend thinking."
    },
    {
      "title": "Data Migration & ETL Pipeline",
      "src": "_next/6874b.png?url=%2Fimages%2Fautomation%2F6.png&w=3840&q=75",
      "description": "With Data Migration & ETL Pipeline, the main priority was data mapping, transformation rules, and dependable movement between systems for a product built around data migration. The workflow reduces manual effort and makes handoffs between systems more dependable.",
      "tags": [
        "n8n",
        "ETL",
        "Data Pipeline",
        "Database Integration",
        "+ 1"
      ],
      "href": null,
      "categories": [
        "Automation"
      ],
      "image": "/assets/projects/data-migration-etl-pipeline.png",
      "stackTags": [
        "n8n"
      ],
      "rating": 5,
      "detailTags": [
        "Automation",
        "Workflow Automation",
        "Integrations",
        "Private workflow"
      ],
      "developmentDate": "2016",
      "overview": "Internal workflow example prepared for portfolio presentation without a public live URL.",
      "contribution": "Built as a reusable automation concept showing orchestration logic, system flows, and production-minded backend thinking."
    },
    {
      "title": "Email Marketing Campaign Automation",
      "src": "_next/13e70c.png?url=%2Fimages%2Fautomation%2F13.png&w=3840&q=75",
      "description": "Email Marketing Campaign Automation is a project for campaign delivery, focused on segmentation, trigger-based sends, and measurable campaign execution. I built it to remove repetitive work while keeping the process visible and traceable.",
      "tags": [
        "make.com",
        "Email Marketing",
        "Segmentation",
        "A/B Testing",
        "+ 1"
      ],
      "href": null,
      "categories": [
        "Automation"
      ],
      "image": "/assets/projects/email-marketing-campaign-automation.png",
      "stackTags": [
        "Make"
      ],
      "rating": 5,
      "detailTags": [
        "Delivery",
        "Logistics",
        "Mobile",
        "Live Streaming",
        "Private workflow"
      ],
      "developmentDate": "2016",
      "overview": "Internal workflow example prepared for portfolio presentation without a public live URL.",
      "contribution": "Built as a reusable automation concept showing orchestration logic, system flows, and production-minded backend thinking."
    },
    {
      "title": "Inventory Management & Reordering System",
      "src": "_next/1473a7.png?url=%2Fimages%2Fautomation%2F14.png&w=3840&q=75",
      "description": "For Inventory Management & Reordering System, I prioritized stock visibility, reorder triggers, and fewer avoidable supply gaps within a project built for inventory control. I built it to remove repetitive work while keeping the process visible and traceable.",
      "tags": [
        "n8n",
        "Inventory Management",
        "Supply Chain",
        "Alert System",
        "+ 1"
      ],
      "href": null,
      "categories": [
        "Automation"
      ],
      "image": "/assets/projects/inventory-management-reordering-system.png",
      "stackTags": [
        "n8n"
      ],
      "rating": 5,
      "detailTags": [
        "Automation",
        "Workflow Automation",
        "Integrations",
        "Private workflow"
      ],
      "developmentDate": "2016",
      "badge": "Dashboard",
      "overview": "Internal workflow example prepared for portfolio presentation without a public live URL.",
      "contribution": "Built as a reusable automation concept showing orchestration logic, system flows, and production-minded backend thinking."
    },
    {
      "title": "Document Processing & OCR Workflow",
      "src": "_next/15761a.png?url=%2Fimages%2Fautomation%2F15.png&w=3840&q=75",
      "description": "Document Processing & OCR Workflow brings together document digitization and OCR extraction, document classification, and cleaner downstream data entry. I built it to remove repetitive work while keeping the process visible and traceable.",
      "tags": [
        "make.com",
        "OCR",
        "Document Processing",
        "AI Integration",
        "+ 1"
      ],
      "href": null,
      "categories": [
        "Automation"
      ],
      "image": "/assets/projects/document-processing-ocr-workflow.png",
      "stackTags": [
        "Make"
      ],
      "rating": 5,
      "detailTags": [
        "Live Streaming",
        "Social",
        "Creators",
        "Private workflow"
      ],
      "developmentDate": "2016",
      "overview": "Internal workflow example prepared for portfolio presentation without a public live URL.",
      "contribution": "Built as a reusable automation concept showing orchestration logic, system flows, and production-minded backend thinking."
    },
    {
      "title": "HR Onboarding & Employee Management",
      "src": "_next/160686.png?url=%2Fimages%2Fautomation%2F16.png&w=3840&q=75",
      "description": "With HR Onboarding & Employee Management, the main priority was task sequencing, document collection, and smoother handoffs across HR steps for a product built around employee onboarding. I built it to remove repetitive work while keeping the process visible and traceable.",
      "tags": [
        "n8n",
        "HR Automation",
        "Employee Onboarding",
        "Task Management",
        "+ 1"
      ],
      "href": null,
      "categories": [
        "Automation"
      ],
      "image": "/assets/projects/hr-onboarding-employee-management.png",
      "stackTags": [
        "n8n"
      ],
      "rating": 4.7,
      "detailTags": [
        "Automation",
        "Workflow Automation",
        "Integrations",
        "Private workflow"
      ],
      "developmentDate": "2016",
      "overview": "Internal workflow example prepared for portfolio presentation without a public live URL.",
      "contribution": "Built as a reusable automation concept showing orchestration logic, system flows, and production-minded backend thinking."
    },
    {
      "title": "API Monitoring & Alert System",
      "src": "_next/170833.png?url=%2Fimages%2Fautomation%2F17.png&w=3840&q=75",
      "description": "API Monitoring & Alert System is a project for API reliability, focused on status checks, error detection, and actionable alerts before issues escalate. The result is a more efficient operation with fewer avoidable bottlenecks.",
      "tags": [
        "make.com",
        "API Monitoring",
        "Error Tracking",
        "Notification System",
        "+ 1"
      ],
      "href": null,
      "categories": [
        "Automation"
      ],
      "image": "/assets/projects/api-monitoring-alert-system.png",
      "stackTags": [
        "Make"
      ],
      "rating": 5,
      "detailTags": [
        "Automation",
        "Workflow Automation",
        "Integrations",
        "Private workflow"
      ],
      "developmentDate": "2016",
      "badge": "Dashboard",
      "overview": "Internal workflow example prepared for portfolio presentation without a public live URL.",
      "contribution": "Built as a reusable automation concept showing orchestration logic, system flows, and production-minded backend thinking."
    },
    {
      "title": "NextCare Health Platform",
      "src": "_next/nextcare146.png?url=%2Fimages%2Fnextcare.png&w=3840&q=75",
      "description": "A UAE-based health insurance and healthcare platform optimized for claims, appointments, and telehealth services.",
      "tags": [
        "WordPress",
        "PHP",
        "MySQL",
        "JavaScript",
        "jQuery",
        "FancyBox",
        "Swiper",
        "Contact Form 7",
        "Polylang",
        "Yoast SEO",
        "Verloop Chat",
        "Google Analytics (GA4)",
        "+ more"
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
        "JavaScript"
      ],
      "rating": 5,
      "detailTags": [
        "Healthcare",
        "Patient Experience",
        "Wellness"
      ],
      "developmentDate": "2020",
      "badge": "HealthTech"
    },
    {
      "title": "VendiBean: Smart Coffee Platform",
      "src": "_next/vendibean123.png?url=%2Fimages%2Fvendibean.png&w=3840&q=75",
      "description": "For VendiBean: Smart Coffee Platform, I prioritized merchandising, mobile shopping, and a checkout experience with less friction within a project built for smart coffee ordering. I shaped the store to support product discovery, trust, and smoother conversions.",
      "tags": [
        "React",
        "Interactive UI",
        "Smart Coffee",
        "Real-time Management",
        "+ 2"
      ],
      "href": "https://www.vendibean.com/",
      "categories": [
        "E-commerce"
      ],
      "image": "/assets/projects/vendibean-smart-coffee.png",
      "stackTags": [
        "React",
        "Node.js",
        "MongoDB"
      ],
      "rating": 5,
      "detailTags": [
        "DTC",
        "Online Store",
        "Conversion-Focused"
      ],
      "developmentDate": "2023",
      "badge": "UI/UX"
    },
    {
      "title": "Energym: Smart Fitness & Clean Energy",
      "src": "_next/energym123.png?url=%2Fimages%2Fenergym.png&w=3840&q=75",
      "description": "Energym: Smart Fitness & Clean Energy brings together fitness and clean-energy products and merchandising, mobile shopping, and a checkout experience with less friction. I shaped the store to support product discovery, trust, and smoother conversions.",
      "tags": [
        "E-commerce",
        "Shopify",
        "Sports",
        "Clean Energy",
        "paypal",
        "+ 2"
      ],
      "href": "https://energym.io/",
      "categories": [
        "E-commerce"
      ],
      "image": "/assets/projects/energym-smart-fitness.png",
      "stackTags": [
        "Shopify",
        "PayPal"
      ],
      "rating": 5,
      "detailTags": [
        "Fitness",
        "Tracking",
        "Outdoor Sports"
      ],
      "developmentDate": "2023",
      "badge": "SEO"
    },
    {
      "title": "Jontom: Fashion & Apparel",
      "src": "_next/jontom123.png?url=%2Fimages%2Fjontom.png&w=3840&q=75",
      "description": "With Jontom: Fashion & Apparel, the main priority was merchandising, mobile shopping, and a checkout experience with less friction for a product built around fashion retail. I shaped the store to support product discovery, trust, and smoother conversions.",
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
        "LiteSpeed"
      ],
      "rating": 5,
      "detailTags": [
        "DTC",
        "Online Store",
        "Conversion-Focused"
      ],
      "developmentDate": "2019",
      "badge": "UI/UX"
    },
    {
      "title": "8Hearts: Luxury Diamond Jewelry",
      "src": "/assets/projects/8hearts-luxury-jewelry.png",
      "description": "8Hearts: Luxury Diamond Jewelry is a project for fine jewelry, focused on merchandising, mobile shopping, and a checkout experience with less friction. The storefront is designed to balance brand presentation with a faster path to purchase.",
      "tags": [
        "Wordpress",
        "E-commerce",
        "Luxury Jewelry",
        "Diamonds",
        "LiteSpeed",
        "Yoast SEO",
        "Hostinger",
        "Divi",
        "Yoast SEO",
        "Site Kit",
        "TablePress"
      ],
      "href": "https://8hearts.com/",
      "rating": 5,
      "categories": [
        "E-commerce"
      ],
      "image": "/assets/projects/8hearts-luxury-jewelry.png",
      "stackTags": [
        "WordPress",
        "Woocommerce"
      ],
      "detailTags": [
        "DTC",
        "Online Store",
        "Conversion-Focused"
      ],
      "developmentDate": "2022",
      "badge": "Branding"
    },
    {
      "title": "Gorilla Competitions: Prize Draw Platform",
      "src": "_next/gorilla123.png?url=%2Fimages%2Fgorilla.png&w=3840&q=75",
      "description": "For Gorilla Competitions: Prize Draw Platform, I prioritized merchandising, mobile shopping, and a checkout experience with less friction within a project built for crypto gaming. The storefront is designed to balance brand presentation with a faster path to purchase.",
      "tags": [
        "Vue.js",
        "Nuxt.js",
        "TailwindCSS",
        "Betting",
        "Game",
        "Prize Draws",
        "E-commerce",
        "+ 2"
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
        "Tailwind CSS"
      ],
      "rating": 5,
      "detailTags": [
        "Crypto Payments",
        "Fintech",
        "Transactions"
      ],
      "developmentDate": "2021",
      "badge": "Fintech"
    },
    {
      "title": "HeraldLenders: Financial Services Platform",
      "src": "_next/heraldlenders123.png?url=%2Fimages%2Fheraldlenders.png&w=3840&q=75",
      "description": "With HeraldLenders: Financial Services Platform, the main priority was performance, clarity, and a smoother end-to-end user experience for a product built around digital lending. It is built to feel fast, credible, and approachable for end users.",
      "tags": [
        "React",
        "TailwindCSS",
        "Financial Services",
        "Loan Platform",
        "Interactive UI",
        "+ 2"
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
        "Tailwind CSS"
      ],
      "rating": 5,
      "detailTags": [
        "Fintech",
        "Financial Services",
        "Transactions"
      ],
      "developmentDate": "2024",
      "badge": "Fintech"
    },
    {
      "title": "GAIL: AI Leadership Network",
      "src": "_next/gail123.png?url=%2Fimages%2Fgail.png&w=3840&q=75",
      "description": "GAIL: AI Leadership Network is a project for AI leadership networking, focused on message clarity, stronger credibility, and smoother paths to inquiry. I treated it as a lead-generation tool, not just a brochure site.",
      "tags": [
        "React",
        "AI Platform",
        "Community",
        "Leadership Network",
        "+ 2"
      ],
      "href": "https://www.gailnetwork.com/",
      "categories": [
        "Business"
      ],
      "image": "/assets/projects/gail-ai-network.png",
      "stackTags": [
        "React",
        "Node.js",
        "MongoDB"
      ],
      "rating": 5,
      "detailTags": [
        "Marketing Site",
        "Lead Generation",
        "Service Business"
      ],
      "developmentDate": "2020",
      "badge": "Branding"
    },
    {
      "title": "D2 Trading",
      "src": "/assets/projects/d2trading.png",
      "description": "D2 Trading is a project for a bold company presence, focused on performance, clarity, and a smoother end-to-end user experience. I used React, Next.js, and TailwindCSS to make complex financial flows feel clearer and more trustworthy.",
      "tags": [
        "React",
        "Next.js",
        "TailwindCSS",
        "Fashion Retail",
        "Authentication",
        "+ 1"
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
        "Tailwind CSS"
      ],
      "rating": 4.9,
      "detailTags": [
        "Fintech",
        "Financial Services",
        "Transactions"
      ],
      "developmentDate": "2017",
      "badge": "Fintech"
    },
    {
      "title": "Kunal Jewels",
      "src": "/assets/projects/kunaljewels.png",
      "description": "Kunal Jewels brings together online retail and merchandising, mobile shopping, and a checkout experience with less friction. The storefront is designed to balance brand presentation with a faster path to purchase.",
      "tags": [
        "WooCommerce",
        "UI/UX",
        "Luxury Shopify",
        "Beauty"
      ],
      "href": "https://kunaljewels.com/",
      "categories": [
        "E-commerce"
      ],
      "image": "/assets/projects/kunaljewels.png",
      "stackTags": [
        "WooCommerce"
      ],
      "rating": 5,
      "detailTags": [
        "DTC",
        "Online Store",
        "Conversion-Focused"
      ],
      "developmentDate": "2016",
      "badge": "Branding"
    },
    {
      "title": "Shark Eyes",
      "src": "/assets/projects/sharkeyes-shop.png",
      "description": "With Shark Eyes, the main priority was merchandising, mobile shopping, and a checkout experience with less friction for a product built around online retail. The storefront is designed to balance brand presentation with a faster path to purchase.",
      "tags": [
        "Shopify",
        "Ai",
        "Traffic",
        "UI/UX",
        "Live Chat",
        "+ 1"
      ],
      "href": "https://www.sharkeyes.com.au/",
      "categories": [
        "E-commerce",
        "AI"
      ],
      "image": "/assets/projects/sharkeyes-shop.png",
      "stackTags": [
        "Shopify"
      ],
      "rating": 5,
      "detailTags": [
        "DTC",
        "Online Store",
        "Conversion-Focused",
        "AI Product"
      ],
      "developmentDate": "2019",
      "badge": "AI"
    },
    {
      "title": "The Things Between",
      "src": "/assets/projects/thingsbetween-shop.png",
      "description": "The Things Between is a project for fashion retail, focused on merchandising, mobile shopping, and a checkout experience with less friction. The result is a shopping journey that feels more polished from landing page to checkout.",
      "tags": [
        "Shopify",
        "Fashion Retail"
      ],
      "href": "https://thethingsbetween.com/",
      "categories": [
        "E-commerce"
      ],
      "image": "/assets/projects/thingsbetween-shop.png",
      "stackTags": [
        "Shopify"
      ],
      "rating": 5,
      "detailTags": [
        "DTC",
        "Online Store",
        "Conversion-Focused"
      ],
      "developmentDate": "2024",
      "badge": "Branding"
    },
    {
      "title": "Worx",
      "src": "/assets/projects/worx.png",
      "description": "For Worx, I prioritized merchandising, mobile shopping, and a checkout experience with less friction within a project built for online retail. The result is a shopping journey that feels more polished from landing page to checkout.",
      "tags": [
        "Magento",
        "Design",
        "Eco Brand",
        "Garden Tools",
        "Shop"
      ],
      "href": "https://www.worx.com",
      "categories": [
        "E-commerce"
      ],
      "image": "/assets/projects/worx.png",
      "stackTags": [
        "Magento"
      ],
      "rating": 5,
      "detailTags": [
        "DTC",
        "Online Store",
        "Conversion-Focused"
      ],
      "developmentDate": "2024",
      "badge": "Branding"
    },
    {
      "title": "8Elements Technologies",
      "src": "/assets/projects/portrait.png",
      "description": "For 8Elements Technologies, I prioritized service clarity, credibility signals, and easier paths for inbound inquiries within a project built for technology services. I treated it as a lead-generation tool, not just a brochure site.",
      "tags": [
        "WooCommerce"
      ],
      "href": "https://8elementstech.com/",
      "categories": [
        "Business"
      ],
      "image": "/assets/projects/8elementstech.png",
      "stackTags": [
        "WooCommerce"
      ],
      "rating": 5,
      "detailTags": [
        "Marketing Site",
        "Lead Generation",
        "Service Business"
      ],
      "developmentDate": "2017"
    },
    {
      "title": "Comfort Funhouse",
      "src": "/assets/projects/comfortfunhouse.png",
      "description": "Comfort Funhouse brings together map-based workflows and message clarity, stronger credibility, and smoother paths to inquiry. I treated it as a lead-generation tool, not just a brochure site.",
      "tags": [
        "WordPress",
        "Google Maps",
        "Hostinger CDN",
        "Hello Elementor",
        "Elememtor Plugin",
        "+ 3"
      ],
      "href": "https://comfortfunhouse.com/",
      "categories": [
        "Business"
      ],
      "image": "/assets/projects/comfortfunhouse.png",
      "stackTags": [
        "WordPress"
      ],
      "rating": 5,
      "detailTags": [
        "Marketing Site",
        "Lead Generation",
        "Service Business"
      ],
      "developmentDate": "2019"
    },
    {
      "title": "Endorse Learning",
      "src": "/assets/projects/endorselearning.png",
      "description": "With Endorse Learning, the main priority was structured content, learner-friendly navigation, and stronger conversion into action for a product built around education. I treated it as a lead-generation tool, not just a brochure site.",
      "tags": [
        "React",
        "Bootstrap",
        "UI/UX",
        "Education"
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
        "Bootstrap"
      ],
      "rating": 5,
      "detailTags": [
        "Marketing Site",
        "Lead Generation",
        "Service Business"
      ],
      "developmentDate": "2021",
      "badge": "UI/UX"
    },
    {
      "title": "Euro Park Hotel Bursa",
      "src": "/assets/projects/europarkhotelbursa.png",
      "description": "Euro Park Hotel Bursa is a project for hospitality, focused on clear booking journeys, trust signals, and a polished presentation of the property. The structure is designed to communicate value quickly and move visitors toward inquiry.",
      "tags": [
        "UI/UX",
        "WordPress",
        "Animation",
        "Google Maps",
        "Icon",
        "+ 1"
      ],
      "href": "https://www.europarkhotelbursa.com/",
      "categories": [
        "Business"
      ],
      "image": "/assets/projects/europarkhotelbursa.png",
      "stackTags": [
        "WordPress"
      ],
      "rating": 5,
      "detailTags": [
        "Property",
        "Real Estate",
        "Lead Capture"
      ],
      "developmentDate": "2016",
      "badge": "UI/UX"
    },
    {
      "title": "High Ticket Solutions",
      "src": "/assets/projects/highticketsolutions.png",
      "description": "For High Ticket Solutions, I prioritized authority-building messaging, conversion-focused layouts, and premium lead capture within a project built for premium consulting funnels. The structure is designed to communicate value quickly and move visitors toward inquiry.",
      "tags": [
        "Webflow",
        "Dark Mode",
        "Animation",
        "UI/UX",
        "Business"
      ],
      "href": "https://www.highticketsolutions.com/",
      "categories": [
        "Business"
      ],
      "image": "/assets/projects/highticketsolutions.png",
      "stackTags": [
        "Webflow"
      ],
      "rating": 5,
      "detailTags": [
        "Marketing Site",
        "Lead Generation",
        "Service Business"
      ],
      "developmentDate": "2023",
      "badge": "UI/UX"
    },
    {
      "title": "IT-World",
      "src": "/assets/projects/it-world.png",
      "description": "IT-World brings together IT services and clear service presentation, stronger SEO structure, and easier lead generation. The structure is designed to communicate value quickly and move visitors toward inquiry.",
      "tags": [
        "WordPress",
        "Bootstrap",
        "SEO",
        "UI/UX",
        "Animation",
        "+ 1"
      ],
      "href": "https://it-world.ae/",
      "categories": [
        "Business"
      ],
      "image": "/assets/projects/it-world.png",
      "stackTags": [
        "WordPress",
        "Bootstrap"
      ],
      "rating": 4.6,
      "detailTags": [
        "Marketing Site",
        "Lead Generation",
        "Service Business"
      ],
      "developmentDate": "2018"
    },
    {
      "title": "NABA Digital",
      "src": "/assets/projects/nabadigital.png",
      "description": "With NABA Digital, the main priority was animated storytelling, service clarity, and a cleaner route to inquiry for a product built around digital agency services. The structure is designed to communicate value quickly and move visitors toward inquiry.",
      "tags": [
        "WordPress",
        "Elementor",
        "UI/UX",
        "Animation"
      ],
      "href": "https://nabadigital.com/",
      "categories": [
        "Business"
      ],
      "image": "/assets/projects/nabadigital.png",
      "stackTags": [
        "WordPress",
        "Elementor"
      ],
      "rating": 5,
      "detailTags": [
        "Marketing Site",
        "Lead Generation",
        "Service Business"
      ],
      "developmentDate": "2017",
      "badge": "SEO"
    },
    {
      "title": "NexMuv",
      "src": "/assets/projects/nexmuv.png",
      "description": "NexMuv is a project for moving services, focused on message clarity, stronger credibility, and smoother paths to inquiry. The result is a stronger first impression with clearer next steps for prospects.",
      "tags": [
        "React",
        "TailwindCSS",
        "Responsive Design",
        "Moving",
        "Business",
        "+ 1"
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
        "Tailwind CSS"
      ],
      "rating": 5,
      "detailTags": [
        "Marketing Site",
        "Lead Generation",
        "Service Business"
      ],
      "developmentDate": "2024",
      "badge": "UI/UX"
    },
    {
      "title": "Northwick Cyber",
      "src": "/assets/projects/northwickcyber.png",
      "description": "For Northwick Cyber, I prioritized service clarity, trust-building content, and lead-ready contact flows within a project built for cybersecurity services. The result is a stronger first impression with clearer next steps for prospects.",
      "tags": [
        "WooCommerce",
        "Elementor",
        "UI/UX",
        "Live Chat",
        "Information Services"
      ],
      "href": "https://northwickcyber.com/",
      "categories": [
        "Business"
      ],
      "image": "/assets/projects/northwickcyber.png",
      "stackTags": [
        "WooCommerce",
        "Elementor"
      ],
      "rating": 5,
      "detailTags": [
        "Marketing Site",
        "Lead Generation",
        "Service Business"
      ],
      "developmentDate": "2022",
      "badge": "Enterprise"
    },
    {
      "title": "Odyssey Ha Giang Loop",
      "src": "/assets/projects/odysseyhagiangloop.png",
      "description": "Odyssey Ha Giang Loop brings together travel experiences and clear storytelling, practical trip information, and smoother inquiry flows. The result is a stronger first impression with clearer next steps for prospects.",
      "tags": [
        "Open Graph",
        "UI/UX",
        "Travel",
        "Live Chat",
        "Live Call"
      ],
      "href": "https://www.odysseyhagiangloop.com/",
      "categories": [
        "Business"
      ],
      "image": "/assets/projects/odysseyhagiangloop.png",
      "stackTags": [
        "React",
        "Node.js",
        "MongoDB"
      ],
      "rating": 5,
      "detailTags": [
        "Travel",
        "Planning",
        "Bookings"
      ],
      "developmentDate": "2016",
      "badge": "UI/UX"
    },
    {
      "title": "Rolls Right Driving School",
      "src": "/assets/projects/rollsrightdrivingschool.png",
      "description": "With Rolls Right Driving School, the main priority was message clarity, stronger credibility, and smoother paths to inquiry for a product built around driving lessons. The result is a stronger first impression with clearer next steps for prospects.",
      "tags": [
        "WordPress",
        "Driving School",
        "Car",
        "Animation",
        "Responsive Design"
      ],
      "href": "https://rollsrightdrivingschool.ca/",
      "categories": [
        "Business"
      ],
      "image": "/assets/projects/rollsrightdrivingschool.png",
      "stackTags": [
        "WordPress"
      ],
      "rating": 5,
      "detailTags": [
        "Marketing Site",
        "Lead Generation",
        "Service Business"
      ],
      "developmentDate": "2017",
      "badge": "Branding"
    },
    {
      "title": "Sea Green Hotel",
      "src": "/assets/projects/seagreenhotel.png",
      "description": "Sea Green Hotel is a project for hospitality, focused on clear booking journeys, trust signals, and a polished presentation of the property. It is built to look polished while quietly doing the job of selling the service.",
      "tags": [
        "Hotel Booking",
        "Laravel",
        "Php"
      ],
      "href": "https://www.seagreenhotel.com/",
      "categories": [
        "Business"
      ],
      "image": "/assets/projects/seagreenhotel.png",
      "stackTags": [
        "Laravel",
        "PHP",
        "MySQL"
      ],
      "rating": 5,
      "detailTags": [
        "Property",
        "Real Estate",
        "Lead Capture"
      ],
      "developmentDate": "2021",
      "badge": "UI/UX"
    },
    {
      "title": "Universal Basic Income",
      "src": "/assets/projects/universalbasicincome.png",
      "description": "For Universal Basic Income, I prioritized message clarity, public-facing credibility, and thoughtful content presentation within a project built for thought-leadership content. It is built to look polished while quietly doing the job of selling the service.",
      "tags": [
        "UI/UX",
        "Business Site"
      ],
      "href": "https://universalbasicincome.com/",
      "categories": [
        "Business"
      ],
      "image": "/assets/projects/universalbasicincome.png",
      "stackTags": [
        "React",
        "Node.js",
        "MongoDB"
      ],
      "rating": 5,
      "detailTags": [
        "Marketing Site",
        "Lead Generation",
        "Service Business"
      ],
      "developmentDate": "2017",
      "badge": "UI/UX"
    },
    {
      "title": "WebRowdy",
      "src": "/assets/projects/webrowdy.png",
      "description": "WebRowdy brings together marketing services and message clarity, stronger credibility, and smoother paths to inquiry. It is built to look polished while quietly doing the job of selling the service.",
      "tags": [
        "WordPress",
        "LiteSpeed",
        "Digital Marketing",
        "UI/UX"
      ],
      "href": "https://webrowdy.com/",
      "categories": [
        "Business"
      ],
      "image": "/assets/projects/webrowdy.png",
      "stackTags": [
        "WordPress",
        "LiteSpeed"
      ],
      "rating": 5,
      "detailTags": [
        "Marketing Site",
        "Lead Generation",
        "Service Business"
      ],
      "developmentDate": "2025"
    },
    {
      "title": "HubSpot",
      "src": "/assets/projects/hubspot.png",
      "description": "HubSpot brings together AI-driven business growth and AI product storytelling, CMS flexibility, and clear routes into demos or conversion points. I focused on making advanced behavior feel practical instead of overwhelming.",
      "tags": [
        "Amazon Webstore",
        "UI/UX",
        "Ai Company",
        "Cms",
        "AI Chatbot"
      ],
      "href": "https://www.hubspot.com/",
      "rating": 5,
      "categories": [
        "AI",
        "Finance"
      ],
      "image": "/assets/projects/hubspot.png",
      "stackTags": [
        "CMS"
      ],
      "detailTags": [
        "AI Product",
        "Automation",
        "Conversational UX",
        "Fintech"
      ],
      "developmentDate": "2015",
      "badge": "SaaS"
    },
    {
      "title": "MeetWithMe.ai",
      "src": "/assets/projects/MeetWithMe.png",
      "description": "For MeetWithMe.ai, I prioritized guided chat flows, booking intent, and cleaner conversion from conversation to action within a project built for AI chat and booking workflows. The interface is designed to guide users quickly toward the next useful action.",
      "tags": [
        "UI/UX",
        "Chat Platform",
        "AI Chatbot"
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
        "OpenAI"
      ],
      "detailTags": [
        "AI Product",
        "Automation",
        "Conversational UX",
        "SaaS"
      ],
      "developmentDate": "2022",
      "badge": "AI"
    },
    {
      "title": "Twym",
      "src": "/assets/projects/twym.png",
      "description": "Twym brings together AI-powered communication and brand storytelling, polished UI, and communication flows that feel direct and modern. The interface is designed to guide users quickly toward the next useful action.",
      "tags": [
        "React",
        "Next.js",
        "UI/UX",
        "Custom Theme"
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
        "React"
      ],
      "rating": 5,
      "detailTags": [
        "AI Product",
        "Automation",
        "Conversational UX",
        "Marketing Site"
      ],
      "developmentDate": "2023",
      "badge": "Automation"
    },
    {
      "title": "10X Traders",
      "src": "/assets/projects/10xtraders.png",
      "description": "For 10X Traders, I prioritized fast data handling, execution visibility, and interfaces tuned for active traders within a project built for financial products. I used React to make complex financial flows feel clearer and more trustworthy.",
      "tags": [
        "React",
        "Dark Mode",
        "UI/UX",
        "Ai",
        "Invest",
        "+ 1"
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
        "PostgreSQL"
      ],
      "rating": 5,
      "detailTags": [
        "Trading",
        "Finance",
        "Execution"
      ],
      "developmentDate": "2018",
      "badge": "Fintech"
    },
    {
      "title": "Coast",
      "src": "/assets/projects/coastpay.png",
      "description": "Coast brings together payments and spend management and clean product communication, intuitive account flows, and a stronger fintech UX layer. I used React, Next.js, and TailwindCSS to make complex financial flows feel clearer and more trustworthy.",
      "tags": [
        "React",
        "Next.js",
        "TailwindCSS",
        "Business",
        "Chat"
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
        "Fleet Operations"
      ],
      "developmentDate": "2020",
      "badge": "Dashboard"
    },
    {
      "title": "Emergent Ventures",
      "src": "/assets/projects/emergentventures.png",
      "description": "Emergent Ventures is a project for map-based workflows, focused on message clarity, stronger credibility, and smoother paths to inquiry. I used the layout to make the work feel memorable while keeping inquiries easy to start.",
      "tags": [
        "WordPress",
        "Astra",
        "Elementor",
        "Google Maps",
        "UI/UX",
        "+ 3"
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
        "Nginx"
      ],
      "rating": 5,
      "detailTags": [
        "Corporate Venture Capital",
        "Startup Investment",
        "AI Investment"
      ],
      "developmentDate": "2016",
      "badge": "Branding"
    },
    {
      "title": "Option Premium",
      "src": "/assets/projects/optionpremium.png",
      "description": "With Option Premium, the main priority was service positioning, trust-building structure, and better inquiry flows for a product built around financial consulting. I used WordPress to make complex financial flows feel clearer and more trustworthy.",
      "tags": [
        "WordPress",
        "Elementor",
        "Graphic Design",
        "Business",
        "Video Calls",
        "+ 1"
      ],
      "href": "https://optionpremium.llc/",
      "categories": [
        "Finance",
        "Business"
      ],
      "image": "/assets/projects/optionpremium.png",
      "stackTags": [
        "WordPress",
        "Elementor"
      ],
      "rating": 5,
      "detailTags": [
        "Fintech",
        "Financial Services",
        "Transactions",
        "Marketing Site"
      ],
      "developmentDate": "2017"
    },
    {
      "title": "Pfida",
      "src": "/assets/projects/pfida.png",
      "description": "Pfida is a project for professional services, focused on clear service messaging, responsive presentation, and easy next steps for prospects. The experience is designed to stay modern, understandable, and easy to navigate.",
      "tags": [
        "WordPress",
        "Home Services",
        "Responsive Design"
      ],
      "href": "https://www.pfida.com/",
      "categories": [
        "Finance"
      ],
      "image": "/assets/projects/pfida.png",
      "stackTags": [
        "Web Platform",
        "Node.js",
        "MongoDB",
        "HubSpot"
      ],
      "rating": 5,
      "detailTags": [
        "Ethical Finance",
        "Shariah-Compliant Finance",
        "Home Finance",
        "Savings & Investment"
      ],
      "developmentDate": "2016",
      "badge": "Fintech"
    },
    {
      "title": "Become Unbreakable",
      "src": "/assets/projects/portrait.png",
      "description": "Become Unbreakable is a project for healthcare conversations, focused on performance, clarity, and a smoother end-to-end user experience. I paid close attention to tone, trust, and a calmer overall user journey.",
      "tags": [
        "Healthcare",
        "Live Chat",
        "Darkmode Ui/Ux",
        "Mobile App"
      ],
      "href": "https://becomeunbreakable.com",
      "categories": [
        "Health"
      ],
      "image": "/assets/projects/becomeunbreakable.png",
      "stackTags": [
        "Mobile App",
        "Node.js",
        "MongoDB"
      ],
      "rating": 5,
      "detailTags": [
        "Healthcare",
        "Patient Experience",
        "Wellness"
      ],
      "developmentDate": "2023"
    },
    {
      "title": "Jason Ruedy",
      "src": "/assets/projectsportrait.png",
      "description": "For Jason Ruedy, I prioritized personal branding, credibility, and streamlined inquiry paths for coaching clients within a project built for health and performance coaching. I used the layout to make the work feel memorable while keeping inquiries easy to start.",
      "tags": [
        "UI/UX",
        "Smart & Clean",
        "Portfolio",
        "WordPress",
        "Elementor",
        "+ 3"
      ],
      "href": "https://jasonruedy.com/",
      "categories": [
        "Health",
        "Portfolio"
      ],
      "image": "/assets/projects/jasonruedy.png",
      "stackTags": [
        "WordPress",
        "Elementor"
      ],
      "rating": 5,
      "detailTags": [
        "Live Streaming",
        "Social",
        "Creators",
        "Healthcare"
      ],
      "developmentDate": "2022",
      "badge": "SEO"
    },
    {
      "title": "ERA Estate",
      "src": "/assets/projects/era-estate-real-estate-platform.png",
      "description": "ERA Estate is a project for luxury property branding, focused on cinematic presentation, premium brand cues, and strong lead capture for real-estate audiences. I emphasized presentation quality and lead capture without sacrificing performance.",
      "tags": [
        "Open Graph",
        "Three.js",
        "Animation",
        "Real-Estate",
        "Housing"
      ],
      "href": "https://era.estate/",
      "rating": 5,
      "categories": [
        "Real Estate"
      ],
      "image": "/assets/projects/era-estate-real-estate-platform.png",
      "stackTags": [
        "Web Platform"
      ],
      "detailTags": [
        "Luxury Residential Development",
        "Property Showcase",
        "Art Deco Residences"
      ],
      "developmentDate": "2018",
      "badge": "UI/UX"
    },
    {
      "title": "FazWaz Philippines",
      "src": "/assets/projects/portrait.png",
      "description": "For FazWaz Philippines, I prioritized visual storytelling, lead capture, and a stronger presentation of properties or services within a project built for real estate marketing. I emphasized presentation quality and lead capture without sacrificing performance.",
      "tags": [
        "Vue.js",
        "Laravel",
        "Real Estate",
        "UI/UX"
      ],
      "href": "https://www.fazwaz.ph/",
      "categories": [
        "Real Estate",
        "Web Apps"
      ],
      "image": "/assets/projects/fazwaz.png",
      "stackTags": [
        "Laravel",
        "Livewire",
        "MySQL"
      ],
      "rating": 4.7,
      "detailTags": [
        "Property Marketplace",
        "PropTech",
        "Brokerage",
        "Market Data"
      ],
      "developmentDate": "2015",
      "badge": "Marketplace"
    },
    {
      "title": "Lumara",
      "src": "/assets/projects/portrait.png",
      "description": "Lumara brings together real estate marketing and visual storytelling, lead capture, and a stronger presentation of properties or services. I emphasized presentation quality and lead capture without sacrificing performance.",
      "tags": [
        "Webflow",
        "Animation",
        "Housing",
        "Construction",
        "Real Estate"
      ],
      "href": "https://www.lumara.com/",
      "categories": [
        "Real Estate",
        "Business"
      ],
      "image": "/assets/projects/lumara.png",
      "stackTags": [
        "Webflow"
      ],
      "rating": 5,
      "detailTags": [
        "Property",
        "Real Estate",
        "Lead Capture"
      ],
      "developmentDate": "2018"
    },
    {
      "title": "Mea Suna",
      "src": "/assets/projects/portrait.png",
      "description": "With Mea Suna, the main priority was visual storytelling, lead capture, and a stronger presentation of properties or services for a product built around hospitality. I emphasized presentation quality and lead capture without sacrificing performance.",
      "tags": [
        "Webflow",
        "UI/UX",
        "Animation",
        "Strong Advertise",
        "Hotel Booking"
      ],
      "href": "https://www.measuna.com/",
      "categories": [
        "Real Estate",
        "Business"
      ],
      "image": "/assets/projects/portrait.png",
      "stackTags": [
        "Webflow"
      ],
      "rating": 5,
      "detailTags": [
        "Property Search",
        "Listings",
        "Lead Generation",
        "Marketing Site"
      ],
      "developmentDate": "2016"
    },
    {
      "title": "Property Solutions Hua Hin",
      "src": "/assets/projects/property-solutions-hua-hin.png",
      "description": "Property Solutions Hua Hin is a project for regional property brokerage, focused on listing visibility, WhatsApp-first contact flows, and clear inquiry paths for buyers. The experience is designed to guide visitors smoothly from browsing to inquiry.",
      "tags": [
        "WordPress",
        "WhatsApp Chat",
        "Elementor",
        "Bootstrap",
        "Real-Estate",
        "+ 1"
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
        "Bootstrap"
      ],
      "rating": 5,
      "detailTags": [
        "Property",
        "Real Estate",
        "Lead Capture"
      ],
      "developmentDate": "2017"
    },
    {
      "title": "Stay Parker Chase",
      "src": "/assets/projects/portrait.png",
      "description": "For Stay Parker Chase, I prioritized visual storytelling, lead capture, and a stronger presentation of properties or services within a project built for hospitality. The experience is designed to guide visitors smoothly from browsing to inquiry.",
      "tags": [
        "Hotel Booking",
        "Squarespace",
        "UI/UX"
      ],
      "href": "https://www.stayparkerchase.com/",
      "categories": [
        "Real Estate",
        "Business"
      ],
      "image": "/assets/projects/stayparkerchase.png",
      "stackTags": [
        "Squarespace"
      ],
      "rating": 5,
      "detailTags": [
        "Property Search",
        "Listings",
        "Lead Generation",
        "Marketing Site"
      ],
      "developmentDate": "2019"
    },
    {
      "title": "VAM Construction",
      "src": "/assets/projects/vam-construction-inc.png",
      "description": "VAM Construction brings together construction portfolios and visual proof of work, project storytelling, and a more credible portfolio presentation. The experience is designed to guide visitors smoothly from browsing to inquiry.",
      "tags": [
        "Aipine.Js",
        "Real-Estate Business Company",
        "Portfolio"
      ],
      "href": "https://vamconstructioninc.com/",
      "categories": [
        "Real Estate",
        "Portfolio"
      ],
      "image": "/assets/projects/vam-construction-inc.png",
      "stackTags": [
        "React"
      ],
      "rating": 5,
      "detailTags": [
        "Portfolio",
        "Personal Brand",
        "Lead Generation",
        "Construction"
      ],
      "developmentDate": "2025",
      "badge": "UI/UX"
    },
    {
      "title": "Vita Architecture",
      "src": "/assets/projects/portrait.png",
      "description": "With Vita Architecture, the main priority was typography-led presentation, visual pacing, and elegant project storytelling for a product built around architecture showcases. The experience is designed to guide visitors smoothly from browsing to inquiry.",
      "tags": [
        "Vue.js",
        "Nuxt.js",
        "Animation",
        "Typography",
        "Design Studio",
        "+ 1"
      ],
      "href": "https://vitaarchitecture.com/",
      "categories": [
        "Real Estate",
        "Portfolio"
      ],
      "image": "/assets/projects/vitaarchitecture.png",
      "stackTags": [
        "Vue.js",
        "Nuxt.js"
      ],
      "rating": 5,
      "detailTags": [
        "Architecture",
        "Design",
        "Showcase"
      ],
      "developmentDate": "2017",
      "badge": "UI/UX"
    },
    {
      "title": "Aqua Forge Buddy",
      "src": "/assets/projects/Aqua Forge Buddy.png",
      "description": "Aqua Forge Buddy is a project for map-based workflows, focused on location-aware flows, clean navigation, and practical task support. I focused on making richer functionality feel simple at the point of use.",
      "tags": [
        "React",
        "Maps",
        "Smart Ui/Ux Design",
        "Localization",
        "Monitoring",
        "+ 1"
      ],
      "href": "https://aqua-forge-buddy.lovable.app/",
      "categories": [
        "Web Apps"
      ],
      "image": "/assets/projects/Aqua Forge Buddy.png",
      "stackTags": [
        "React",
        "Node.js",
        "MongoDB"
      ],
      "rating": 5,
      "detailTags": [
        "SaaS",
        "Workflow Tools",
        "Dashboard UX"
      ],
      "developmentDate": "2025",
      "badge": "Dashboard"
    },
    {
      "title": "IMVU Retro Server Platform",
      "src": "/assets/projects/imvu.png",
      "description": "For IMVU Retro Server Platform, I prioritized performance, clarity, and a smoother end-to-end user experience within a project built for game community tools. I focused on making richer functionality feel simple at the point of use.",
      "tags": [
        "Oscommerce",
        "Svelte",
        "Game Server",
        "UI/UX",
        "Darkmode"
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
        "osCommerce"
      ],
      "rating": 5,
      "detailTags": [
        "SaaS",
        "Workflow Tools",
        "Dashboard UX",
        "Marketing Site"
      ],
      "developmentDate": "2016"
    },
    {
      "title": "SBX Cars",
      "src": "/assets/projects/sbxcars.png",
      "description": "SBX Cars brings together automotive listings and performance, clarity, and a smoother end-to-end user experience. I focused on making richer functionality feel simple at the point of use.",
      "tags": [
        "ASP.NET",
        "AWS",
        "React",
        "Next.js",
        "TailwindCSS",
        "+ 2"
      ],
      "href": "https://sbxcars.com/",
      "categories": [
        "Web Apps",
        "Business"
      ],
      "image": "/assets/projects/sbxcars.png",
      "stackTags": [
        "Web Platform",
        "Node.js",
        "PostgreSQL"
      ],
      "rating": 5,
      "detailTags": [
        "Online Auctions",
        "Automotive Marketplace",
        "Luxury Vehicles",
        "Collectibles"
      ],
      "developmentDate": "2024",
      "badge": "Marketplace"
    },
    {
      "title": "Volex",
      "src": "/assets/projects/volex.png",
      "description": "With Volex, the main priority was clear information architecture, product communication, and a stronger corporate web presence for a product built around corporate product communication. I focused on making richer functionality feel simple at the point of use.",
      "tags": [
        "Umbraco CMS",
        "UI/UX",
        "Business Site"
      ],
      "href": "https://www.volex.com/",
      "categories": [
        "Web Apps",
        "Business"
      ],
      "image": "/assets/projects/volex.png",
      "stackTags": [
        "Umbraco CMS"
      ],
      "rating": 4.9,
      "detailTags": [
        "Architecture",
        "Design",
        "Showcase"
      ],
      "developmentDate": "2020",
      "badge": "Enterprise"
    },
    {
      "title": "Watch Wise",
      "src": "/assets/projects/Watch Wise.png",
      "description": "Watch Wise is a project for watch tracking, focused on performance, clarity, and a smoother end-to-end user experience. The interface is designed to stay clean even as the workflow gets more capable.",
      "tags": [
        "React",
        "Next.js",
        "TailwindCSS",
        "Dark Mode",
        "Marketing",
        "+ 1"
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
        "Tailwind CSS"
      ],
      "rating": 5,
      "detailTags": [
        "SaaS",
        "Workflow Tools",
        "Dashboard UX"
      ],
      "developmentDate": "2018",
      "badge": "Dashboard"
    },
    {
      "title": "8 Ball Pool",
      "src": "/assets/projects/8 Ball Pool.png",
      "description": "8 Ball Pool is a project for mobile gaming, focused on responsive play sessions, competitive features, and retention-oriented mobile UX. The result is a mobile journey that stays simple even when the workflow gets deeper.",
      "tags": [
        "Mobile Game",
        "Multiplayer",
        "PvP",
        "Leaderboards",
        "Real-time"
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
        "Competitive Multiplayer"
      ],
      "developmentDate": "2015",
      "badge": "Gaming"
    },
    {
      "title": "Bigo Live",
      "src": "/assets/projects/Bigo Live.png",
      "description": "For Bigo Live, I prioritized real-time communication, creator engagement, and stable cross-device interaction within a project built for live streaming. The result is a mobile journey that stays simple even when the workflow gets deeper.",
      "tags": [
        "Mobile App",
        "Live Streaming",
        "Video",
        "Voice",
        "Real-time"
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
        "Android"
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
        "Creator Platform"
      ],
      "developmentDate": "2016",
      "badge": "Social"
    },
    {
      "title": "Chess.com",
      "src": "/assets/projects/Chess.com.png",
      "description": "Chess.com brings together mobile gaming and responsive play sessions, competitive features, and retention-oriented mobile UX. The result is a mobile journey that stays simple even when the workflow gets deeper.",
      "tags": [
        "Mobile Game",
        "Chess",
        "PvP",
        "Matchmaking",
        "Ranking"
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
        "Learning"
      ],
      "developmentDate": "2015",
      "badge": "Community"
    },
    {
      "title": "Colorex Trade",
      "src": "/assets/projects/Colorex Trade.png",
      "description": "With Colorex Trade, the main priority was catalog browsing, repeat ordering, and smoother logistics support for trade customers for a product built around mobile ordering. The result is a mobile journey that stays simple even when the workflow gets deeper.",
      "tags": [
        "Mobile App",
        "Ordering",
        "Catalog",
        "Logistics",
        "E-commerce"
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
        "iOS"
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
        "Promotions"
      ],
      "developmentDate": "2024",
      "badge": "B2B"
    },
    {
      "title": "Mazoom",
      "src": "/assets/projects/Mazoom.png",
      "description": "Mazoom is a project for event invitations, focused on performance, clarity, and a smoother end-to-end user experience. It is designed for everyday use, with speed and clarity doing most of the work.",
      "tags": [
        "Flutter",
        "Mobile App",
        "Invitations",
        "RSVP",
        "Firebase"
      ],
      "href": "https://play.google.com/store/apps/details?id=com.app.mazoom",
      "androidUrl": "https://play.google.com/store/apps/details?id=com.app.mazoom",
      "categories": [
        "Mobile",
        "Business"
      ],
      "image": "/assets/projects/Mazoom.png",
      "stackTags": [
        "Android",
        "Node.js",
        "MongoDB"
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
        "Guest Management"
      ],
      "developmentDate": "2016",
      "badge": "UI/UX"
    },
    {
      "title": "MemoNeet",
      "src": "/assets/projects/MemoNeet.png",
      "description": "For MemoNeet, I prioritized performance, clarity, and a smoother end-to-end user experience within a project built for education. It is designed for everyday use, with speed and clarity doing most of the work.",
      "tags": [
        "Mobile App",
        "Education",
        "Exam Prep",
        "Learning",
        "Flutter"
      ],
      "href": "https://play.google.com/store/apps/details?id=com.adithya.memoneet&pcampaignid=web_share",
      "androidUrl": "https://play.google.com/store/apps/details?id=com.adithya.memoneet&pcampaignid=web_share",
      "categories": [
        "Mobile"
      ],
      "image": "/assets/projects/MemoNeet.png",
      "stackTags": [
        "Android",
        "Node.js",
        "MongoDB"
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
        "Test Practice"
      ],
      "developmentDate": "2021",
      "badge": "Community"
    },
    {
      "title": "SUGO: Voice Chat Party",
      "src": "/assets/projects/SUGO Voice Chat Party.png",
      "description": "SUGO: Voice Chat Party brings together mobile experiences and real-time communication, creator engagement, and stable cross-device interaction. It is designed for everyday use, with speed and clarity doing most of the work.",
      "tags": [
        "Flutter",
        "Mobile App",
        "Voice Chat",
        "Real-time",
        "Social"
      ],
      "href": "https://play.google.com/store/apps/details?id=com.voicemaker.android&hl=en",
      "androidUrl": "https://play.google.com/store/apps/details?id=com.voicemaker.android&hl=en",
      "categories": [
        "Mobile"
      ],
      "image": "/assets/projects/SUGO Voice Chat Party.png",
      "stackTags": [
        "Android",
        "Node.js",
        "MongoDB"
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
        "Video Calls"
      ],
      "developmentDate": "2025",
      "badge": "Social"
    },
    {
      "title": "WhatSub",
      "src": "/assets/projects/WhatSub.png",
      "description": "With WhatSub, the main priority was performance, clarity, and a smoother end-to-end user experience for a product built around subscription tracking. It is designed for everyday use, with speed and clarity doing most of the work.",
      "tags": [
        "Mobile App",
        "Subscriptions",
        "Reminders",
        "Finance",
        "Tracking"
      ],
      "href": "https://play.google.com/store/apps/details?id=org.grow90.whatsub",
      "androidUrl": "https://play.google.com/store/apps/details?id=org.grow90.whatsub",
      "categories": [
        "Mobile",
        "Finance"
      ],
      "image": "/assets/projects/WhatSub.png",
      "stackTags": [
        "Android",
        "Node.js",
        "MongoDB"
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
        "Deals"
      ],
      "developmentDate": "2025",
      "badge": "UI/UX"
    },
    {
      "title": "Rev Video Productions",
      "src": "/assets/projects/revvideoproductions.png",
      "description": "Rev Video Productions brings together creative portfolios and message clarity, stronger credibility, and smoother paths to inquiry. I used the layout to make the work feel memorable while keeping inquiries easy to start.",
      "tags": [
        "Dark Mode UI",
        "Hostinger",
        "LiteSpeed",
        "Animation Effect",
        "Company portfolio"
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
        "three.js"
      ],
      "rating": 4.6,
      "detailTags": [
        "Portfolio",
        "Personal Brand",
        "Lead Generation"
      ],
      "developmentDate": "2023",
      "badge": "Portfolio"
    },
    {
      "title": "GreenDropShip",
      "description": "GreenDropShip is a United States–based dropshipping supplier that provides online merchants access to over 20,000 natural, organic, gourmet, and specialty products with fulfillment from US warehouses in Pennsylvania and California. I developed and optimized its platform to improve product presentation, streamline browsing and data feeds for merchants, and support longterm engagement and growth. (wordpress) medical + medicine shop",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EGreenDropShip%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://greendropship.com",
      "tags": [
        "wordpress  medical",
        "medicine shop",
        "000 natural",
        "organic"
      ],
      "categories": [
        "E-commerce",
        "Health",
        "Business"
      ],
      "stackTags": [],
      "detailTags": [
        "wordpress  medical",
        "medicine shop",
        "000 natural",
        "organic",
        "gourmet"
      ],
      "developmentDate": "Oct 2019",
      "badge": "Store",
      "rating": 5.0
    },
    {
      "title": "Live Free Armory",
      "description": "Live Free Armory is a firearms manufacturer based in Palm Bay, Florida, USA, founded in 2014 and known for producing AR rifles, slides, and precision firearm components using advanced CNC machining. I developed and refined its product-focused website to clearly present firearm models, improve product navigation, and support customer engagement for direct sales and dealer discovery. (vue.js) rifle shop",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3ELive%20Free%20Armory%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://livefreearmory.com",
      "tags": [
        "vue.js  rifle shop",
        "Florida",
        "USA",
        "slides"
      ],
      "categories": [
        "E-commerce",
        "Business",
        "Web Apps"
      ],
      "stackTags": [],
      "detailTags": [
        "vue.js  rifle shop",
        "Florida",
        "USA",
        "slides",
        "improve product navigation"
      ],
      "developmentDate": "May 2024",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Ballsy Media",
      "description": "Ballsy Media is a digital agency based in Northumberland, United Kingdom, specializing in web design, development, branding, SEO, and digital marketing services for businesses. I developed and structured the agency website to showcase services, portfolio projects, and lead-generation flows, improving brand visibility and helping attract new clients. (wordpress+bootstrap+element) start strong animation + UI/UX + fantasy",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EBallsy%20Media%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EAgency%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://ballsymedia.co.uk",
      "tags": [
        "element  start strong animation",
        "fantasy",
        "United Kingdom",
        "specializing in web design",
        "WordPress",
        "Bootstrap",
        "SEO"
      ],
      "categories": [
        "Agency",
        "Portfolio",
        "Business"
      ],
      "stackTags": [
        "WordPress",
        "Bootstrap",
        "SEO"
      ],
      "detailTags": [
        "element  start strong animation",
        "fantasy",
        "United Kingdom",
        "specializing in web design",
        "development"
      ],
      "developmentDate": "Feb 2020",
      "badge": "Featured",
      "rating": 5
    },
    {
      "title": "Financial Cloud",
      "description": "Financial Cloud is a United Kingdom–based fintech SaaS company headquartered in Glasgow, UK, offering a unified CRM and customer experience platform tailored for financial services like lending, insurance, collections, and payments. I developed and optimized its user interface and product pages to clearly present CRM features, customer portals, and payment tools, improve navigation and engagement, and support longterm lead generation and conversions. (wordpress+bootstrap) smart + clean + financial +bank",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EFinancial%20Cloud%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EFinance%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://www.financial-cloud.com",
      "tags": [
        "bootstrap  smart",
        "financial",
        "bank",
        "UK",
        "WordPress"
      ],
      "categories": [
        "Finance",
        "Health",
        "AI"
      ],
      "stackTags": [
        "WordPress"
      ],
      "detailTags": [
        "bootstrap  smart",
        "financial",
        "bank",
        "UK",
        "insurance"
      ],
      "developmentDate": "May 2025",
      "badge": "AI",
      "rating": 5
    },
    {
      "title": "Loom Loans",
      "description": "Loom Loans is a U.S.-based online lending company offering personal loan services with an emphasis on convenience, quick approval, and digital applications. I worked on Loom Loans, a U.S.-based online lending platform, optimizing its website, loan application flows, calculators, and UX to improve speed, usability, and conversion rates. (wordpress + element) Top UI/UX + Business + dark mode / white mode +",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3ELoom%20Loans%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EFinance%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://loomloans.com",
      "tags": [
        "element  Top UI",
        "Business",
        "dark mode",
        "white mode",
        "WordPress"
      ],
      "categories": [
        "Finance",
        "Business",
        "Web Apps"
      ],
      "stackTags": [
        "WordPress"
      ],
      "detailTags": [
        "element  Top UI",
        "Business",
        "dark mode",
        "white mode",
        "quick approval"
      ],
      "developmentDate": "Mar 2020",
      "badge": "Fintech",
      "rating": 5
    },
    {
      "title": "BookingKoala",
      "description": "BookingKoala (USA) is a SaaS platform that enables entrepreneurs to launch fully automated service marketplaces, developed by me. With my 9+ years of full-stack experience, I enhance UI/UX, optimize real-time workflows, and implement scalable features to improve business performance. (Wordpress + google map + react + seo)Top UI/UX + service company + AI chatbot",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EBookingkoala%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EHospitality%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://www.bookingkoala.com",
      "tags": [
        "years of full-stack experience",
        "I enhance UI",
        "optimize real-time workflows",
        "seo Top UI",
        "Google Maps",
        "React"
      ],
      "categories": [
        "Hospitality",
        "Agency",
        "AI"
      ],
      "stackTags": [
        "Google Maps",
        "React"
      ],
      "detailTags": [
        "years of full-stack experience",
        "I enhance UI",
        "optimize real-time workflows",
        "seo Top UI",
        "service company"
      ],
      "developmentDate": "May 2020",
      "badge": "AI",
      "rating": 5
    },
    {
      "title": "MD Clinix",
      "description": "I developed the MD Clinix website (USA), a healthcare clinic providing medical consultations, diagnostics, and patient care services, designing a clean, responsive interface with easy appointment booking and clear service presentation. The updated site improved patient engagement, simplified appointment scheduling, and received positive client feedback for its professional, user-friendly design. (2025) + medical +google map + Top UI/UX design+ smart & clean",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EMD%20Clinix%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EHealth%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://www.mdclinix.us",
      "tags": [
        "diagnostics",
        "and patient care services",
        "designing a clean",
        "simplified appointment scheduling",
        "Google Maps"
      ],
      "categories": [
        "Health",
        "Hospitality",
        "Business"
      ],
      "stackTags": [
        "Google Maps"
      ],
      "detailTags": [
        "diagnostics",
        "and patient care services",
        "designing a clean",
        "simplified appointment scheduling",
        "user-friendly design.  2025"
      ],
      "developmentDate": "Jul 2022",
      "badge": "Hospitality",
      "rating": 5
    },
    {
      "title": "Luca Living",
      "description": "Luca Living is an Australian family-owned homewares and lifestyle brand offering innovative storage and décor solutions, where I developed and optimized their eCommerce website with dynamic product listings, filtering, and a clean UI to enhance user experience and online sales. (neto ecommerce + Angular.js) Top UI/UX shopify",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3ELuca%20Living%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://www.lucaliving.com.au",
      "tags": [
        "Angular.js  Top UI",
        "UX shopify",
        "filtering",
        "Neto"
      ],
      "categories": [
        "E-commerce",
        "Real Estate",
        "Business"
      ],
      "stackTags": [
        "Neto"
      ],
      "detailTags": [
        "Angular.js  Top UI",
        "UX shopify",
        "filtering"
      ],
      "developmentDate": "Feb 2022",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Words With Friends 2",
      "description": "Words With Friends 2 is a turn-based multiplayer word game with asynchronous PvP matches, leaderboard systems, and long-term player retention features.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EWords%20With%20Friends%202%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EMobile%20App%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": null,
      "iosUrl": "https://apps.apple.com/app/words-with-friends-2-word-game/id1196764367",
      "androidUrl": "https://play.google.com/store/apps/details?id=com.zynga.words2",
      "tags": [
        "Gaming",
        "Word Game",
        "Leaderboards",
        "Flutter"
      ],
      "categories": [
        "Mobile",
        "Gaming"
      ],
      "stackTags": [
        "Flutter"
      ],
      "detailTags": [
        "Gaming",
        "Word Game",
        "Leaderboards"
      ],
      "developmentDate": "Feb 2022",
      "badge": "App",
      "rating": 5.0
    },
    {
      "title": "Atlas Laravel Directory Demo",
      "description": "Atlas Laravel Directory Demo is a recommended admin/dashboard theme direction saved in my portfolio for inspiration and benchmarking. It is not presented as shipped client work — I keep it as a reference for stronger structure, polish, and reusable UX ideas.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EAtlas%20Laravel%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EThemes%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://demo.creativeitem.com/atlas-laravel",
      "tags": [
        "real‑estate",
        "beauty",
        "etc."
      ],
      "categories": [
        "Themes",
        "Hospitality",
        "Web Apps"
      ],
      "stackTags": [
        "Reference"
      ],
      "detailTags": [
        "real‑estate",
        "beauty",
        "etc.",
        "etc. Top theme",
        "Reference",
        "Theme",
        "Admin UI"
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
      "description": "Elevate Marketplace Demo is a recommended commerce layout direction saved in my portfolio for inspiration and benchmarking. It is not presented as shipped client work — I keep it as a reference for stronger structure, polish, and reusable UX ideas.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EIndex.php%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EThemes%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://demo.creativeitem.com/index.php?marketplace=codecanyon&product=elevate",
      "tags": [
        "shopify Top theme",
        "Shopify"
      ],
      "categories": [
        "Themes",
        "E-commerce"
      ],
      "stackTags": [
        "Shopify",
        "Reference"
      ],
      "detailTags": [
        "shopify Top theme",
        "Reference",
        "Theme",
        "E-commerce"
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
      "description": "Creative Tim Laravel Template is a recommended admin/dashboard theme direction saved in my portfolio for inspiration and benchmarking. It is not presented as shipped client work — I keep it as a reference for stronger structure, polish, and reusable UX ideas.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3ELaravel%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EThemes%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://creativetim.herokuapp.com/templates/laravel",
      "tags": [],
      "categories": [
        "Themes",
        "Web Apps"
      ],
      "stackTags": [
        "Reference"
      ],
      "detailTags": [
        "Reference",
        "Theme",
        "Admin UI"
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
      "title": "BootstrapDash Laravel Templates",
      "description": "BootstrapDash Laravel Templates is a recommended admin/dashboard theme direction saved in my portfolio for inspiration and benchmarking. It is not presented as shipped client work — I keep it as a reference for stronger structure, polish, and reusable UX ideas.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3ELaraveltemplates%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EThemes%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://www.bootstrapdash.com/laraveltemplates",
      "tags": [],
      "categories": [
        "Themes",
        "Web Apps"
      ],
      "stackTags": [
        "Reference"
      ],
      "detailTags": [
        "Reference",
        "Theme",
        "Admin UI"
      ],
      "developmentDate": "Apr 2019",
      "badge": "Theme",
      "rating": 5,
      "entryType": "theme",
      "recommended": true,
      "overview": "This entry is a curated reference from bootstrapdash.com, used to study information density, clear dashboard hierarchy, and reusable UI patterns. I use it as design direction when shaping similar portfolio work, especially where clean structure and reusable patterns matter.",
      "contribution": "I did not build this site as client work. I saved it as a recommended reference to analyze dashboard structure, component consistency, and admin UX inspiration before translating those ideas into my own implementations.",
      "details": [
        "Reference type: recommended theme/demo entry, not shipped project work.",
        "Why it is useful: strong information density, clear dashboard hierarchy, and reusable UI patterns.",
        "How I use it: to benchmark dashboard structure, component consistency, and admin UX inspiration in future builds."
      ]
    },
    {
      "title": "Hope UI Bootstrap 5",
      "description": "Hope UI Bootstrap 5 is a recommended admin/dashboard theme direction saved in my portfolio for inspiration and benchmarking. It is not presented as shipped client work — I keep it as a reference for stronger structure, polish, and reusable UX ideas.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EHopeuibootstrap5admintemplate%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EThemes%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://themeselection.com/hopeuibootstrap5admintemplate",
      "tags": [],
      "categories": [
        "Themes"
      ],
      "stackTags": [
        "Reference"
      ],
      "detailTags": [
        "Reference",
        "Theme",
        "Admin UI"
      ],
      "developmentDate": "Apr 2017",
      "badge": "Theme",
      "rating": 5.0,
      "entryType": "theme",
      "recommended": true,
      "overview": "This entry is a curated reference from themeselection.com, used to study information density, clear dashboard hierarchy, and reusable UI patterns. I use it as design direction when shaping similar portfolio work, especially where clean structure and reusable patterns matter.",
      "contribution": "I did not build this site as client work. I saved it as a recommended reference to analyze dashboard structure, component consistency, and admin UX inspiration before translating those ideas into my own implementations.",
      "details": [
        "Reference type: recommended theme/demo entry, not shipped project work.",
        "Why it is useful: strong information density, clear dashboard hierarchy, and reusable UI patterns.",
        "How I use it: to benchmark dashboard structure, component consistency, and admin UX inspiration in future builds."
      ]
    },
    {
      "title": "Darrel Wilson Reference Site",
      "description": "Darrel Wilson Reference Site is a recommended service and portfolio reference saved in my portfolio for inspiration and benchmarking. It is not presented as shipped client work — I keep it as a reference for stronger structure, polish, and reusable UX ideas.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EDarrelwilson%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EThemes%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://darrelwilson.com",
      "tags": [],
      "categories": [
        "Themes"
      ],
      "stackTags": [
        "Reference"
      ],
      "detailTags": [
        "Reference",
        "Theme",
        "Portfolio"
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
      "description": "Device Master is a recommended service and portfolio reference saved in my portfolio for inspiration and benchmarking. It is not presented as shipped client work — I keep it as a reference for stronger structure, polish, and reusable UX ideas.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EDevicemaster%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EThemes%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://wordpress.zozothemes.com/devicemaster",
      "tags": [],
      "categories": [
        "Themes"
      ],
      "stackTags": [
        "Reference"
      ],
      "detailTags": [
        "Reference",
        "Theme",
        "Portfolio"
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
      "title": "RunwayML",
      "description": "Runwayml is part of my portfolio as a digital experience project. I used React, Next.js, Tailwind CSS to shape a cleaner interface, stronger performance, and a more polished experience around vercel  General.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3ERunwayml%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EAI%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://runwayml.com",
      "tags": [
        "vercel General",
        "React",
        "Next.js",
        "Tailwind CSS"
      ],
      "categories": [
        "AI",
        "Web Apps"
      ],
      "stackTags": [
        "React",
        "Next.js",
        "Tailwind CSS",
        "Vercel"
      ],
      "detailTags": [
        "vercel General"
      ],
      "developmentDate": "Jul 2019",
      "badge": "AI",
      "rating": 5.0
    },
    {
      "title": "Lancer",
      "description": "(new freelancer.com_v2)",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3ELancer%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EBusiness%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://www.atom.com/name/Lancer",
      "tags": [
        "new freelancer.com_v2"
      ],
      "categories": [
        "Business"
      ],
      "stackTags": [],
      "detailTags": [
        "new freelancer.com_v2"
      ],
      "developmentDate": "Sep 2023",
      "badge": "Featured",
      "rating": 5
    },
    {
      "title": "Dawn Shopify Demo Theme",
      "description": "Dawn Shopify Demo Theme is a recommended commerce layout direction saved in my portfolio for inspiration and benchmarking. It is not presented as shipped client work — I keep it as a reference for stronger structure, polish, and reusable UX ideas.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3ETheme%20Dawn%20Demo%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EThemes%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://theme-dawn-demo.myshopify.com",
      "tags": [
        "demo shopify",
        "demo shopify General"
      ],
      "categories": [
        "Themes",
        "E-commerce"
      ],
      "stackTags": [
        "Reference"
      ],
      "detailTags": [
        "demo shopify",
        "demo shopify General",
        "Reference",
        "Theme",
        "E-commerce"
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
      "description": "Porsche is part of my portfolio as a commerce storefront project. I used Vue.js to shape a cleaner interface, stronger performance, and a more polished experience around car shop.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EPorsche%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://www.porsche.com",
      "tags": [
        "car shop",
        "UX General",
        "Vue.js"
      ],
      "categories": [
        "E-commerce",
        "Web Apps"
      ],
      "stackTags": [
        "Vue.js"
      ],
      "detailTags": [
        "car shop",
        "UX General"
      ],
      "developmentDate": "Mar 2023",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Covert Instruments",
      "description": "Covertinstruments is part of my portfolio as a commerce storefront project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around dark UI shopify.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3ECovertinstruments%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://covertinstruments.com",
      "tags": [
        "dark UI shopify",
        "dark UI shopify General"
      ],
      "categories": [
        "E-commerce"
      ],
      "stackTags": [],
      "detailTags": [
        "dark UI shopify",
        "dark UI shopify General"
      ],
      "developmentDate": "Nov 2016",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Muj Revizak",
      "description": "Mujrevizak is part of my portfolio as a digital experience project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around General.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EMujrevizak%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EBusiness%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://www.mujrevizak.cz",
      "tags": [],
      "categories": [
        "Business"
      ],
      "stackTags": [],
      "detailTags": [],
      "developmentDate": "Jan 2025",
      "badge": "Featured",
      "rating": 5
    },
    {
      "title": "Hany Elevate",
      "description": "Hanyelevate is part of my portfolio as a digital experience project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around General.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EHanyelevate%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EBusiness%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://hanyelevate.com",
      "tags": [],
      "categories": [
        "Business"
      ],
      "stackTags": [],
      "detailTags": [],
      "developmentDate": "Aug 2020",
      "badge": "Featured",
      "rating": 5
    },
    {
      "title": "Wholesalers Online",
      "description": "Wholesalersonline is part of my portfolio as a digital experience project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around General.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EWholesalersonline%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EBusiness%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://wholesalersonline.com.au",
      "tags": [],
      "categories": [
        "Business"
      ],
      "stackTags": [],
      "detailTags": [],
      "developmentDate": "May 2021",
      "badge": "Featured",
      "rating": 5
    },
    {
      "title": "Albion Shire",
      "description": "Albionshire is part of my portfolio as a digital experience project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around General.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EAlbionshire%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EBusiness%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://albionshire.co.uk",
      "tags": [],
      "categories": [
        "Business"
      ],
      "stackTags": [],
      "detailTags": [],
      "developmentDate": "Oct 2018",
      "badge": "Featured",
      "rating": 5
    },
    {
      "title": "Backcountry Digital",
      "description": "Top UI/UX + clean + smart + Business company",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EBackcountrydigital%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EBusiness%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://backcountrydigital.com",
      "tags": [
        "Business company",
        "Business company General"
      ],
      "categories": [
        "Business"
      ],
      "stackTags": [],
      "detailTags": [
        "Business company",
        "Business company General"
      ],
      "developmentDate": "Feb 2023",
      "badge": "Featured",
      "rating": 5
    },
    {
      "title": "Gold Coast Mackay",
      "description": "Goldcoastmackay is part of my portfolio as a digital experience project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around General.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EGoldcoastmackay%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EBusiness%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://goldcoastmackay.com",
      "tags": [],
      "categories": [
        "Business"
      ],
      "stackTags": [],
      "detailTags": [],
      "developmentDate": "Jul 2025",
      "badge": "Featured",
      "rating": 5
    },
    {
      "title": "Koongo",
      "description": "Koongo is part of my portfolio as a digital experience project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around General.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EKoongo%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EBusiness%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://www.koongo.com",
      "tags": [],
      "categories": [
        "Business"
      ],
      "stackTags": [],
      "detailTags": [],
      "developmentDate": "Aug 2023",
      "badge": "Featured",
      "rating": 5
    },
    {
      "title": "Xponential",
      "description": "Xponential is part of my portfolio as a digital experience project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around wix General.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EXponential%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EBusiness%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://www.xponential.life",
      "tags": [
        "wix General"
      ],
      "categories": [
        "Business"
      ],
      "stackTags": [],
      "detailTags": [
        "wix General"
      ],
      "developmentDate": "Apr 2024",
      "badge": "Featured",
      "rating": 5
    },
    {
      "title": "University",
      "description": "University is part of my portfolio as a learning platform project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around General.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EUniversity%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EEducation%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://www.hitechparks.com/web/apps/university",
      "tags": [],
      "categories": [
        "Education"
      ],
      "stackTags": [],
      "detailTags": [],
      "developmentDate": "May 2018",
      "badge": "Featured",
      "rating": 5
    },
    {
      "title": "Sundayredgolf",
      "description": "- A site designed for the golf community, blending sports with a strong community vibe.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3ESundayredgolf%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EFinance%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://sundayredgolf.com",
      "tags": [],
      "categories": [
        "Finance",
        "Business"
      ],
      "stackTags": [],
      "detailTags": [],
      "developmentDate": "Aug 2019",
      "badge": "Fintech",
      "rating": 5
    },
    {
      "title": "Gladiatorboost",
      "description": "- Gaming services marketplace with engaging UI to captivate users similar to sports entertainment.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EGladiatorboost%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EGaming%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://gladiatorboost.com",
      "tags": [],
      "categories": [
        "Gaming",
        "AI",
        "SaaS"
      ],
      "stackTags": [],
      "detailTags": [],
      "developmentDate": "Dec 2018",
      "badge": "AI",
      "rating": 5
    },
    {
      "title": "Volodarka",
      "description": "- An online fashion store showcasing an invigorating design, pivotal for appealing merchandise presentation.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EVolodarka%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://volodarka.com",
      "tags": [],
      "categories": [
        "E-commerce"
      ],
      "stackTags": [],
      "detailTags": [],
      "developmentDate": "Mar 2021",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Wellnesscoach",
      "description": "Wellnesscoach is part of my portfolio as a digital experience project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around General.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EWellnesscoach%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EHealth%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://www.wellnesscoach.live",
      "tags": [],
      "categories": [
        "Health"
      ],
      "stackTags": [],
      "detailTags": [],
      "developmentDate": "Dec 2020",
      "badge": "Featured",
      "rating": 5
    },
    {
      "title": "Terem",
      "description": "Terem is part of my portfolio as a digital experience project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around General.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3ETerem%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EBusiness%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://www.terem.com.au",
      "tags": [],
      "categories": [
        "Business"
      ],
      "stackTags": [],
      "detailTags": [],
      "developmentDate": "Jan 2019",
      "badge": "Featured",
      "rating": 5
    },
    {
      "title": "En",
      "description": "En is part of my portfolio as a digital experience project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around General.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EEn%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EBusiness%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://www.iyelo.com/en",
      "tags": [],
      "categories": [
        "Business"
      ],
      "stackTags": [],
      "detailTags": [],
      "developmentDate": "Jul 2021",
      "badge": "Featured",
      "rating": 5
    },
    {
      "title": "Elvisvantomato",
      "description": "Elvisvantomato is part of my portfolio as a digital experience project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around General.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EElvisvantomato%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EBusiness%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://elvisvantomato.com",
      "tags": [],
      "categories": [
        "Business"
      ],
      "stackTags": [],
      "detailTags": [],
      "developmentDate": "Feb 2022",
      "badge": "Featured",
      "rating": 4.7
    },
    {
      "title": "Bellaandbloom",
      "description": "Bellaandbloom is part of my portfolio as a digital experience project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around General.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EBellaandbloom%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EBusiness%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://www.bellaandbloom.com",
      "tags": [],
      "categories": [
        "Business"
      ],
      "stackTags": [],
      "detailTags": [],
      "developmentDate": "Feb 2022",
      "badge": "Featured",
      "rating": 5
    },
    {
      "title": "Theterraliving",
      "description": "Theterraliving is part of my portfolio as a digital experience project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around General.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3ETheterraliving%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EBusiness%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://www.theterraliving.com",
      "tags": [],
      "categories": [
        "Business"
      ],
      "stackTags": [],
      "detailTags": [],
      "developmentDate": "Nov 2023",
      "badge": "Featured",
      "rating": 5
    },
    {
      "title": "Metensolutions",
      "description": "Metensolutions is part of my portfolio as a digital experience project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around General.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EMetensolutions%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EBusiness%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://metensolutions.com",
      "tags": [],
      "categories": [
        "Business"
      ],
      "stackTags": [],
      "detailTags": [],
      "developmentDate": "May 2020",
      "badge": "Featured",
      "rating": 5
    },
    {
      "title": "Remotecmo",
      "description": "Remotecmo is part of my portfolio as a digital experience project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around General.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3ERemotecmo%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EBusiness%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://remotecmo.io",
      "tags": [],
      "categories": [
        "Business"
      ],
      "stackTags": [],
      "detailTags": [],
      "developmentDate": "Oct 2023",
      "badge": "Featured",
      "rating": 5
    },
    {
      "title": "Teacherink",
      "description": "Teacherink is part of my portfolio as a digital experience project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around General.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3ETeacherink%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EBusiness%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "http://teacherink.in",
      "tags": [],
      "categories": [
        "Business"
      ],
      "stackTags": [],
      "detailTags": [],
      "developmentDate": "Mar 2017",
      "badge": "Featured",
      "rating": 5
    },
    {
      "title": "En AU",
      "description": "En AU is part of my portfolio as a digital experience project. I used Tailwind CSS, React, Next.js to shape a cleaner interface, stronger performance, and a more polished experience around Saas.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EEn%20AU%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EAI%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://www.hipcamp.com/en-AU",
      "tags": [
        "Saas",
        "Saas General",
        "Tailwind CSS",
        "React",
        "Next.js"
      ],
      "categories": [
        "AI",
        "SaaS",
        "Web Apps"
      ],
      "stackTags": [
        "Tailwind CSS",
        "React",
        "Next.js"
      ],
      "detailTags": [
        "Saas",
        "Saas General"
      ],
      "developmentDate": "Oct 2025",
      "badge": "AI",
      "rating": 4.9
    },
    {
      "title": "Iamai",
      "description": "Iamai is part of my portfolio as a digital experience project. I used React to shape a cleaner interface, stronger performance, and a more polished experience around Amazon.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EIamai%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EAI%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://iamai.co",
      "tags": [
        "Amazon",
        "AI Based",
        "AI Based General",
        "React"
      ],
      "categories": [
        "AI",
        "Web Apps"
      ],
      "stackTags": [
        "React"
      ],
      "detailTags": [
        "Amazon",
        "AI Based",
        "AI Based General"
      ],
      "developmentDate": "Jul 2020",
      "badge": "AI",
      "rating": 5
    },
    {
      "title": "Triyana",
      "description": "Triyana is part of my portfolio as a commerce storefront project. I used Shopify to shape a cleaner interface, stronger performance, and a more polished experience around shopify.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3ETriyana%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://www.triyana.in",
      "tags": [
        "Shopify"
      ],
      "categories": [
        "E-commerce"
      ],
      "stackTags": [
        "Shopify"
      ],
      "detailTags": [],
      "developmentDate": "Jan 2021",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Mardaz",
      "description": "Mardaz is part of my portfolio as a commerce storefront project. I used Shopify to shape a cleaner interface, stronger performance, and a more polished experience around shopify.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EMardaz%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://www.mardaz.com",
      "tags": [
        "Shopify"
      ],
      "categories": [
        "E-commerce"
      ],
      "stackTags": [
        "Shopify"
      ],
      "detailTags": [],
      "developmentDate": "Apr 2018",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Barafdesserts",
      "description": "Barafdesserts is part of my portfolio as a commerce storefront project. I used Shopify to shape a cleaner interface, stronger performance, and a more polished experience around shopify.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EBarafdesserts%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://barafdesserts.com",
      "tags": [
        "Shopify"
      ],
      "categories": [
        "E-commerce"
      ],
      "stackTags": [
        "Shopify"
      ],
      "detailTags": [],
      "developmentDate": "Jun 2025",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Myplates",
      "description": "Myplates is part of my portfolio as a commerce storefront project. I used Shopify to shape a cleaner interface, stronger performance, and a more polished experience around shopify.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EMyplates%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://myplates.ae",
      "tags": [
        "Shopify"
      ],
      "categories": [
        "E-commerce"
      ],
      "stackTags": [
        "Shopify"
      ],
      "detailTags": [],
      "developmentDate": "Jun 2023",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Turbulent",
      "description": "Turbulent is part of my portfolio as a commerce storefront project. I used Shopify to shape a cleaner interface, stronger performance, and a more polished experience around shopify.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3ETurbulent%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://turbulent.ca",
      "tags": [
        "Shopify"
      ],
      "categories": [
        "E-commerce"
      ],
      "stackTags": [
        "Shopify"
      ],
      "detailTags": [],
      "developmentDate": "Aug 2023",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Jobs",
      "description": "Jobs is part of my portfolio as a commerce storefront project. I used Shopify to shape a cleaner interface, stronger performance, and a more polished experience around shopify.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EJobs%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://jobs.designpythons.com",
      "tags": [
        "Shopify"
      ],
      "categories": [
        "E-commerce"
      ],
      "stackTags": [
        "Shopify"
      ],
      "detailTags": [],
      "developmentDate": "Oct 2024",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Likes",
      "description": "Likes is part of my portfolio as a commerce storefront project. I used Shopify to shape a cleaner interface, stronger performance, and a more polished experience around shopify.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3ELikes%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://likes.io",
      "tags": [
        "Shopify"
      ],
      "categories": [
        "E-commerce"
      ],
      "stackTags": [
        "Shopify"
      ],
      "detailTags": [],
      "developmentDate": "Aug 2025",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "vibes.com",
      "description": "vibes.com is part of my portfolio as a commerce storefront project. I used Shopify to shape a cleaner interface, stronger performance, and a more polished experience around vibes.com Shopify.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3Evibes.com%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://vibes.com",
      "tags": [
        "vibes.com Shopify",
        "Shopify"
      ],
      "categories": [
        "E-commerce"
      ],
      "stackTags": [
        "Shopify"
      ],
      "detailTags": [
        "vibes.com Shopify"
      ],
      "developmentDate": "Aug 2025",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "sales-aida.com",
      "description": "sales-aida.com is part of my portfolio as a commerce storefront project. I used Shopify to shape a cleaner interface, stronger performance, and a more polished experience around sales-aida.com Shopify.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3Esales-aida.com%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://sales-aida.com",
      "tags": [
        "sales-aida.com Shopify",
        "Shopify"
      ],
      "categories": [
        "E-commerce",
        "AI"
      ],
      "stackTags": [
        "Shopify"
      ],
      "detailTags": [
        "sales-aida.com Shopify"
      ],
      "developmentDate": "Dec 2016",
      "badge": "AI",
      "rating": 4.9
    },
    {
      "title": "fotoboxx.live",
      "description": "fotoboxx.live is part of my portfolio as a commerce storefront project. I used Shopify to shape a cleaner interface, stronger performance, and a more polished experience around fotoboxx.live Shopify.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3Efotoboxx.live%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://fotoboxx.live",
      "tags": [
        "fotoboxx.live Shopify",
        "Shopify"
      ],
      "categories": [
        "E-commerce"
      ],
      "stackTags": [
        "Shopify"
      ],
      "detailTags": [
        "fotoboxx.live Shopify"
      ],
      "developmentDate": "Jun 2017",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "ebee.africa/ke",
      "description": "ebee.africa/ke is part of my portfolio as a commerce storefront project. I used Shopify to shape a cleaner interface, stronger performance, and a more polished experience around ebee.africa.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3Eebee.africa/ke%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://ebee.africa/ke",
      "tags": [
        "ebee.africa",
        "ke Shopify",
        "Shopify"
      ],
      "categories": [
        "E-commerce"
      ],
      "stackTags": [
        "Shopify"
      ],
      "detailTags": [
        "ebee.africa",
        "ke Shopify"
      ],
      "developmentDate": "Feb 2022",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "thedigitaldarwin.com",
      "description": "thedigitaldarwin.com is part of my portfolio as a commerce storefront project. I used Shopify to shape a cleaner interface, stronger performance, and a more polished experience around thedigitaldarwin.com Shopify.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3Ethedigitaldarwin.com%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://thedigitaldarwin.com",
      "tags": [
        "thedigitaldarwin.com Shopify",
        "Shopify"
      ],
      "categories": [
        "E-commerce"
      ],
      "stackTags": [
        "Shopify"
      ],
      "detailTags": [
        "thedigitaldarwin.com Shopify"
      ],
      "developmentDate": "Apr 2022",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Chartjs Test Pixelperfectly",
      "description": "Chartjs Test Pixelperfectly is part of my portfolio as a commerce storefront project. I used React to shape a cleaner interface, stronger performance, and a more polished experience around admin panel.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EChartjs%20Test%20Pixelperfectly%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://chartjs-test-pixelperfectly.netlify.app",
      "tags": [
        "admin panel",
        "UX Shopify",
        "React"
      ],
      "categories": [
        "E-commerce",
        "Web Apps"
      ],
      "stackTags": [
        "React"
      ],
      "detailTags": [
        "admin panel",
        "UX Shopify"
      ],
      "developmentDate": "Mar 2017",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Wearandsmile",
      "description": "Wearandsmile is part of my portfolio as a commerce storefront project. I used Shopify to shape a cleaner interface, stronger performance, and a more polished experience around shopify.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EWearandsmile%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://wearandsmile.com",
      "tags": [
        "Shopify"
      ],
      "categories": [
        "E-commerce"
      ],
      "stackTags": [
        "Shopify"
      ],
      "detailTags": [],
      "developmentDate": "Jul 2017",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Stampli",
      "description": "Stampli is part of my portfolio as a commerce storefront project. I used Shopify to shape a cleaner interface, stronger performance, and a more polished experience around shopify.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EStampli%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://www.stampli.com",
      "tags": [
        "Shopify"
      ],
      "categories": [
        "E-commerce"
      ],
      "stackTags": [
        "Shopify"
      ],
      "detailTags": [],
      "developmentDate": "Jan 2025",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Scdealer",
      "description": "Scdealer is part of my portfolio as a commerce storefront project. I used Shopify to shape a cleaner interface, stronger performance, and a more polished experience around shopify.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EScdealer%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://scdealer.com",
      "tags": [
        "Shopify"
      ],
      "categories": [
        "E-commerce"
      ],
      "stackTags": [
        "Shopify"
      ],
      "detailTags": [],
      "developmentDate": "Nov 2017",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Moonworks",
      "description": "Moonworks is part of my portfolio as a commerce storefront project. I used Shopify to shape a cleaner interface, stronger performance, and a more polished experience around shopify.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EMoonworks%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://www.moonworks.be",
      "tags": [
        "Shopify"
      ],
      "categories": [
        "E-commerce"
      ],
      "stackTags": [
        "Shopify"
      ],
      "detailTags": [],
      "developmentDate": "Aug 2019",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Las",
      "description": "Las is part of my portfolio as a commerce storefront project. I used Shopify to shape a cleaner interface, stronger performance, and a more polished experience around shopify.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3ELas%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "http://las.pp.ua",
      "tags": [
        "Shopify"
      ],
      "categories": [
        "E-commerce"
      ],
      "stackTags": [
        "Shopify"
      ],
      "detailTags": [],
      "developmentDate": "Jan 2022",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Faddom",
      "description": "Faddom is part of my portfolio as a commerce storefront project. I used Shopify to shape a cleaner interface, stronger performance, and a more polished experience around shopify.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EFaddom%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://faddom.com",
      "tags": [
        "Shopify"
      ],
      "categories": [
        "E-commerce"
      ],
      "stackTags": [
        "Shopify"
      ],
      "detailTags": [],
      "developmentDate": "Mar 2016",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Juwelier Wagner",
      "description": "Juwelier Wagner is part of my portfolio as a commerce storefront project. I used Shopify to shape a cleaner interface, stronger performance, and a more polished experience around shopify.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EJuwelier%20Wagner%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://www.juwelier-wagner.at",
      "tags": [
        "Shopify"
      ],
      "categories": [
        "E-commerce"
      ],
      "stackTags": [
        "Shopify"
      ],
      "detailTags": [],
      "developmentDate": "Jan 2024",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Lbs",
      "description": "Lbs is part of my portfolio as a commerce storefront project. I used Shopify to shape a cleaner interface, stronger performance, and a more polished experience around shopify.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3ELbs%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://www.lbs.edu.ng",
      "tags": [
        "Shopify"
      ],
      "categories": [
        "E-commerce"
      ],
      "stackTags": [
        "Shopify"
      ],
      "detailTags": [],
      "developmentDate": "Nov 2022",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Virtualfi",
      "description": "Virtualfi is part of my portfolio as a commerce storefront project. I used Shopify to shape a cleaner interface, stronger performance, and a more polished experience around shopify.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EVirtualfi%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://virtualfi.com",
      "tags": [
        "Shopify"
      ],
      "categories": [
        "E-commerce"
      ],
      "stackTags": [
        "Shopify"
      ],
      "detailTags": [],
      "developmentDate": "Sep 2018",
      "badge": "Store",
      "rating": 5.0
    },
    {
      "title": "Fitsat6",
      "description": "Fitsat6 is part of my portfolio as a commerce storefront project. I used Shopify to shape a cleaner interface, stronger performance, and a more polished experience around shopify.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EFitsat6%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "http://fitsat6.websolutions.pp.ua",
      "tags": [
        "Shopify"
      ],
      "categories": [
        "E-commerce"
      ],
      "stackTags": [
        "Shopify"
      ],
      "detailTags": [],
      "developmentDate": "Jul 2022",
      "badge": "Store",
      "rating": 4.9
    },
    {
      "title": "Investments2026",
      "description": "Investments2026 is part of my portfolio as a commerce storefront project. I used Shopify to shape a cleaner interface, stronger performance, and a more polished experience around coin Shopify.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EInvestments2026%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://investments2026.tilda.ws",
      "tags": [
        "coin Shopify",
        "Shopify"
      ],
      "categories": [
        "E-commerce"
      ],
      "stackTags": [
        "Shopify"
      ],
      "detailTags": [
        "coin Shopify"
      ],
      "developmentDate": "Mar 2016",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Fantasy Click Dev Portfolio",
      "description": "Fantasy Click Dev Portfolio is part of my portfolio as a commerce storefront project. I used Shopify to shape a cleaner interface, stronger performance, and a more polished experience around fantasy click dev portfolio Shopify.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EFantasy%20Click%20Dev%20Portfolio%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://yevhenii-hrinchenko.vercel.app",
      "tags": [
        "Shopify"
      ],
      "categories": [
        "E-commerce",
        "Portfolio"
      ],
      "stackTags": [
        "Shopify"
      ],
      "detailTags": [],
      "developmentDate": "May 2019",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Rnpdev0128",
      "description": "Rnpdev0128 is part of my portfolio as a commerce storefront project. I used Shopify to shape a cleaner interface, stronger performance, and a more polished experience around shopify.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3ERnpdev0128%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://rnpdev0128.netlify.app",
      "tags": [
        "Shopify"
      ],
      "categories": [
        "E-commerce"
      ],
      "stackTags": [
        "Shopify"
      ],
      "detailTags": [],
      "developmentDate": "Aug 2023",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Thehomesteadberry",
      "description": "Thehomesteadberry is part of my portfolio as a commerce storefront project. I used Shopify to shape a cleaner interface, stronger performance, and a more polished experience around shopify.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EThehomesteadberry%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://thehomesteadberry.com",
      "tags": [
        "Shopify"
      ],
      "categories": [
        "E-commerce"
      ],
      "stackTags": [
        "Shopify"
      ],
      "detailTags": [],
      "developmentDate": "Feb 2017",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Maybecyprus",
      "description": "Maybecyprus is part of my portfolio as a commerce storefront project. I used Shopify to shape a cleaner interface, stronger performance, and a more polished experience around UX Shopify.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EMaybecyprus%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://www.maybecyprus.com",
      "tags": [
        "UX Shopify",
        "Shopify"
      ],
      "categories": [
        "E-commerce"
      ],
      "stackTags": [
        "Shopify"
      ],
      "detailTags": [
        "UX Shopify"
      ],
      "developmentDate": "Feb 2018",
      "badge": "Store",
      "rating": 5.0
    },
    {
      "title": "Landing",
      "description": "Landing is part of my portfolio as a commerce storefront project. I used Shopify to shape a cleaner interface, stronger performance, and a more polished experience around shopify.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3ELanding%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://pactflow.it/landing",
      "tags": [
        "Shopify"
      ],
      "categories": [
        "E-commerce"
      ],
      "stackTags": [
        "Shopify"
      ],
      "detailTags": [],
      "developmentDate": "Oct 2017",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Floor Land",
      "description": "Floor Land is part of my portfolio as a commerce storefront project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around shopify Shopify.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EFloor%20Land%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://www.floor-land.co.uk",
      "tags": [
        "shopify Shopify"
      ],
      "categories": [
        "E-commerce"
      ],
      "stackTags": [],
      "detailTags": [
        "shopify Shopify"
      ],
      "developmentDate": "Apr 2022",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Bakwaas Wears Shop Reference",
      "description": "Bakwaas Wears Shop Reference is a recommended commerce layout direction saved in my portfolio for inspiration and benchmarking. It is not presented as shipped client work — I keep it as a reference for stronger structure, polish, and reusable UX ideas.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EShop%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EThemes%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://www.bakwaaswears.com/shop",
      "tags": [
        "odoo theme Shopify",
        "Shopify"
      ],
      "categories": [
        "Themes",
        "E-commerce"
      ],
      "stackTags": [
        "Shopify",
        "Reference"
      ],
      "detailTags": [
        "odoo theme Shopify",
        "Reference",
        "Theme",
        "E-commerce"
      ],
      "developmentDate": "Mar 2022",
      "badge": "Theme",
      "rating": 5,
      "entryType": "theme",
      "recommended": true,
      "overview": "This entry is a curated reference from bakwaaswears.com, used to study category navigation, merchandising hierarchy, and conversion-focused product pages. I use it as design direction when shaping similar portfolio work, especially where clean structure and reusable patterns matter.",
      "contribution": "I did not build this site as client work. I saved it as a recommended reference to analyze storefront patterns, product page structure, and shopping flow inspiration before translating those ideas into my own implementations.",
      "details": [
        "Reference type: recommended theme/demo entry, not shipped project work.",
        "Why it is useful: strong category navigation, merchandising hierarchy, and conversion-focused product pages.",
        "How I use it: to benchmark storefront patterns, product page structure, and shopping flow inspiration in future builds."
      ]
    },
    {
      "title": "   – Danish ecommerce store.",
      "description": "  – Danish ecommerce store.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3E%EF%82%B7%20%20%20%E2%80%93%20Danish%20ecommerce%20store.%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://www.gludvin.dk",
      "tags": [],
      "categories": [
        "E-commerce"
      ],
      "stackTags": [],
      "detailTags": [],
      "developmentDate": "Jul 2016",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Vegamar",
      "description": "  – Food & drink related site.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EVegamar%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EBusiness%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://vegamar.es",
      "tags": [],
      "categories": [
        "Business"
      ],
      "stackTags": [],
      "detailTags": [],
      "developmentDate": "Oct 2024",
      "badge": "Featured",
      "rating": 5
    },
    {
      "title": "Vegamar Bodegas",
      "description": ") is a Spanish winery and gourmet e‑commerce site offering a wide range of wines, cavas, and gourmet products, along with winery visit experiences and tastings. I developed this site on Odoo, managing the full e‑commerce setup, product catalog, multilingual support, order processing, and seamless checkout, while ensuring responsive design and smooth backend integrations.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EVegamar%20Bodegas%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://vegamar.es/en",
      "tags": [
        "cavas",
        "and gourmet products"
      ],
      "categories": [
        "E-commerce",
        "Business"
      ],
      "stackTags": [],
      "detailTags": [
        "cavas",
        "and gourmet products",
        "product catalog",
        "multilingual support"
      ],
      "developmentDate": "Nov 2021",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "   – Consulting / agency site.",
      "description": "  – Consulting / agency site.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3E%EF%82%B7%20%20%20%E2%80%93%20Consulting%20/%20agency%20site.%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EAgency%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://ticblac.com",
      "tags": [
        "   Consulting",
        "agency site. odoo {"
      ],
      "categories": [
        "Agency",
        "Business"
      ],
      "stackTags": [],
      "detailTags": [
        "   Consulting",
        "agency site. odoo {"
      ],
      "developmentDate": "Feb 2021",
      "badge": "Featured",
      "rating": 5
    },
    {
      "title": "   – Fragrance & ecommerce shop.",
      "description": "  – Fragrance & ecommerce shop.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3E%EF%82%B7%20%20%20%E2%80%93%20Fragrance%20%26%20ecommerce%20shop.%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://thescentstories.com",
      "tags": [],
      "categories": [
        "E-commerce"
      ],
      "stackTags": [],
      "detailTags": [],
      "developmentDate": "Jul 2024",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Showaiterdelights",
      "description": "  – Sweets & treats online store.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EShowaiterdelights%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://www.showaiterdelights.com",
      "tags": [],
      "categories": [
        "E-commerce",
        "AI"
      ],
      "stackTags": [],
      "detailTags": [],
      "developmentDate": "Dec 2021",
      "badge": "AI",
      "rating": 5
    },
    {
      "title": "   – Import/export online shop.",
      "description": "  – Import/export online shop.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3E%EF%82%B7%20%20%20%E2%80%93%20Import/export%20online%20shop.%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://ecommerce.jepc-import.com",
      "tags": [
        "   Import",
        "export online shop. odoo {"
      ],
      "categories": [
        "E-commerce"
      ],
      "stackTags": [],
      "detailTags": [
        "   Import",
        "export online shop. odoo {"
      ],
      "developmentDate": "Apr 2025",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "   – Outdoor gear & ecommerce.",
      "description": "  – Outdoor gear & ecommerce.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3E%EF%82%B7%20%20%20%E2%80%93%20Outdoor%20gear%20%26%20ecommerce.%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://www.arabianhunter.com",
      "tags": [],
      "categories": [
        "E-commerce"
      ],
      "stackTags": [],
      "detailTags": [],
      "developmentDate": "Aug 2021",
      "badge": "Store",
      "rating": 4.8
    },
    {
      "title": "   – Fashion & apparel site.",
      "description": "  – Fashion & apparel site.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3E%EF%82%B7%20%20%20%E2%80%93%20Fashion%20%26%20apparel%20site.%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://bakwaaswears.com",
      "tags": [],
      "categories": [
        "E-commerce",
        "Business"
      ],
      "stackTags": [],
      "detailTags": [],
      "developmentDate": "Feb 2023",
      "badge": "Store",
      "rating": 4.9
    },
    {
      "title": "Registerdocu",
      "description": "  – Legal services / informational site.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3ERegisterdocu%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EBusiness%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://registerdocu.com",
      "tags": [
        "   Legal services",
        "informational site. odoo {"
      ],
      "categories": [
        "Business"
      ],
      "stackTags": [],
      "detailTags": [
        "   Legal services",
        "informational site. odoo {"
      ],
      "developmentDate": "Dec 2023",
      "badge": "Featured",
      "rating": 5.0
    },
    {
      "title": "   – Sports / club site.",
      "description": "  – Sports / club site.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3E%EF%82%B7%20%20%20%E2%80%93%20Sports%20/%20club%20site.%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EBusiness%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://samaraunited.com",
      "tags": [
        "   Sports",
        "club site. odoo {"
      ],
      "categories": [
        "Business"
      ],
      "stackTags": [],
      "detailTags": [
        "   Sports",
        "club site. odoo {"
      ],
      "developmentDate": "Sep 2023",
      "badge": "Featured",
      "rating": 5
    },
    {
      "title": "Loughercontemporary",
      "description": "Loughercontemporary is part of my portfolio as a digital experience project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around odoo {.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3ELoughercontemporary%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EBusiness%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://www.loughercontemporary.com",
      "tags": [
        "odoo {"
      ],
      "categories": [
        "Business"
      ],
      "stackTags": [],
      "detailTags": [
        "odoo {"
      ],
      "developmentDate": "Jul 2018",
      "badge": "Featured",
      "rating": 5
    },
    {
      "title": "Nextdooragency",
      "description": "Nextdooragency is part of my portfolio as a digital experience project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around odoo {.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3ENextdooragency%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EAgency%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://www.nextdooragency.be",
      "tags": [
        "odoo {"
      ],
      "categories": [
        "Agency"
      ],
      "stackTags": [],
      "detailTags": [
        "odoo {"
      ],
      "developmentDate": "Nov 2020",
      "badge": "Featured",
      "rating": 5
    },
    {
      "title": "Home",
      "description": "Home is part of my portfolio as a digital experience project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around odoo {.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EHome%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EBusiness%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://kasino323.com/home",
      "tags": [
        "odoo {"
      ],
      "categories": [
        "Business"
      ],
      "stackTags": [],
      "detailTags": [
        "odoo {"
      ],
      "developmentDate": "Jul 2019",
      "badge": "Featured",
      "rating": 5
    },
    {
      "title": "Idealofsweden",
      "description": "Idealofsweden is part of my portfolio as a digital experience project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around odoo {.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EIdealofsweden%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EBusiness%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://idealofsweden.us",
      "tags": [
        "odoo {"
      ],
      "categories": [
        "Business"
      ],
      "stackTags": [],
      "detailTags": [
        "odoo {"
      ],
      "developmentDate": "Oct 2022",
      "badge": "Featured",
      "rating": 5
    },
    {
      "title": "F75mb5oq4",
      "description": "F75mb5oq4 is part of my portfolio as a digital experience project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around interview video call.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EF75mb5oq4%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EBusiness%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://www.videoask.com/f75mb5oq4",
      "tags": [
        "interview video call",
        "interview video call odoo {"
      ],
      "categories": [
        "Business"
      ],
      "stackTags": [],
      "detailTags": [
        "interview video call",
        "interview video call odoo {"
      ],
      "developmentDate": "Apr 2020",
      "badge": "Featured",
      "rating": 5
    },
    {
      "title": "Cleanwashlaundry",
      "description": "Cleanwashlaundry is part of my portfolio as a digital experience project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around UX odoo {.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3ECleanwashlaundry%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EBusiness%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://cleanwashlaundry.com",
      "tags": [
        "UX odoo {"
      ],
      "categories": [
        "Business"
      ],
      "stackTags": [],
      "detailTags": [
        "UX odoo {"
      ],
      "developmentDate": "Jul 2025",
      "badge": "Featured",
      "rating": 4.6
    },
    {
      "title": "Larkfunding",
      "description": "Larkfunding is part of my portfolio as a digital experience project. I used React, Tailwind CSS to shape a cleaner interface, stronger performance, and a more polished experience around tailwindcss  odoo {.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3ELarkfunding%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EAI%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://larkfunding.com",
      "tags": [
        "tailwindcss odoo {",
        "React",
        "Tailwind CSS"
      ],
      "categories": [
        "AI",
        "Web Apps"
      ],
      "stackTags": [
        "React",
        "Tailwind CSS"
      ],
      "detailTags": [
        "tailwindcss odoo {"
      ],
      "developmentDate": "Mar 2018",
      "badge": "AI",
      "rating": 5
    },
    {
      "title": "Dolinskigroup",
      "description": "Dolinskigroup is part of my portfolio as a digital experience project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around UX odoo {.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EDolinskigroup%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EBusiness%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://dolinskigroup.com",
      "tags": [
        "UX odoo {"
      ],
      "categories": [
        "Business"
      ],
      "stackTags": [],
      "detailTags": [
        "UX odoo {"
      ],
      "developmentDate": "Mar 2019",
      "badge": "Featured",
      "rating": 5
    },
    {
      "title": "Pureliteelectrical",
      "description": "Pureliteelectrical is part of my portfolio as a digital experience project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around odoo {.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EPureliteelectrical%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EBusiness%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://pureliteelectrical.com",
      "tags": [
        "odoo {"
      ],
      "categories": [
        "Business"
      ],
      "stackTags": [],
      "detailTags": [
        "odoo {"
      ],
      "developmentDate": "Jan 2023",
      "badge": "Featured",
      "rating": 5
    },
    {
      "title": "Firstforsupport",
      "description": "Firstforsupport is part of my portfolio as a digital experience project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around UX odoo {.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EFirstforsupport%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EBusiness%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://firstforsupport.co.uk",
      "tags": [
        "UX odoo {"
      ],
      "categories": [
        "Business"
      ],
      "stackTags": [],
      "detailTags": [
        "UX odoo {"
      ],
      "developmentDate": "Jul 2023",
      "badge": "Featured",
      "rating": 5
    },
    {
      "title": "Sudlearning",
      "description": "Sudlearning is part of my portfolio as a learning platform project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around odoo {.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3ESudlearning%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EEducation%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "http://sudlearning.com.au",
      "tags": [
        "odoo {"
      ],
      "categories": [
        "Education"
      ],
      "stackTags": [],
      "detailTags": [
        "odoo {"
      ],
      "developmentDate": "Aug 2020",
      "badge": "Featured",
      "rating": 5
    },
    {
      "title": "Aureamarbella",
      "description": "Aureamarbella is part of my portfolio as a digital experience project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around odoo {.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EAureamarbella%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EBusiness%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://aureamarbella.com",
      "tags": [
        "odoo {"
      ],
      "categories": [
        "Business"
      ],
      "stackTags": [],
      "detailTags": [
        "odoo {"
      ],
      "developmentDate": "Mar 2022",
      "badge": "Featured",
      "rating": 5
    },
    {
      "title": "Queenlibas",
      "description": "Queenlibas is part of my portfolio as a digital experience project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around odoo {.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EQueenlibas%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EBusiness%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://www.queenlibas.co.uk",
      "tags": [
        "odoo {"
      ],
      "categories": [
        "Business"
      ],
      "stackTags": [],
      "detailTags": [
        "odoo {"
      ],
      "developmentDate": "Jun 2023",
      "badge": "Featured",
      "rating": 5
    },
    {
      "title": "Laborsolutionservices",
      "description": "Laborsolutionservices is part of my portfolio as a digital experience project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around odoo {.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3ELaborsolutionservices%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EBusiness%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://www.laborsolutionservices.ca",
      "tags": [
        "odoo {"
      ],
      "categories": [
        "Business"
      ],
      "stackTags": [],
      "detailTags": [
        "odoo {"
      ],
      "developmentDate": "Dec 2023",
      "badge": "Featured",
      "rating": 5
    },
    {
      "title": "Arealhomeaway",
      "description": "Arealhomeaway is part of my portfolio as a digital experience project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around odoo {.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EArealhomeaway%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EBusiness%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://arealhomeaway.com",
      "tags": [
        "odoo {"
      ],
      "categories": [
        "Business"
      ],
      "stackTags": [],
      "detailTags": [
        "odoo {"
      ],
      "developmentDate": "Nov 2019",
      "badge": "Featured",
      "rating": 5
    },
    {
      "title": "Kortextech Reference Site",
      "description": "Kortextech Reference Site is a recommended service and portfolio reference saved in my portfolio for inspiration and benchmarking. It is not presented as shipped client work — I keep it as a reference for stronger structure, polish, and reusable UX ideas.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EKortextech%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EThemes%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://kortextech.com",
      "tags": [
        "Twemoji and WordPress"
      ],
      "categories": [
        "Themes",
        "Portfolio",
        "Business"
      ],
      "stackTags": [
        "Reference"
      ],
      "detailTags": [
        "Twemoji and WordPress",
        "Reference",
        "Theme",
        "Portfolio"
      ],
      "developmentDate": "Aug 2016",
      "badge": "Theme",
      "rating": 5,
      "entryType": "theme",
      "recommended": true,
      "overview": "This entry is a curated reference from kortextech.com, used to study content section clarity, lead-generation structure, and fast-loading layout decisions. I use it as design direction when shaping similar portfolio work, especially where clean structure and reusable patterns matter.",
      "contribution": "I did not build this site as client work. I saved it as a recommended reference to analyze portfolio inspiration, service page ideas, and content hierarchy before translating those ideas into my own implementations.",
      "details": [
        "Reference type: recommended theme/demo entry, not shipped project work.",
        "Why it is useful: strong content section clarity, lead-generation structure, and fast-loading layout decisions.",
        "How I use it: to benchmark portfolio inspiration, service page ideas, and content hierarchy in future builds."
      ]
    },
    {
      "title": "Buggy Dubrovnik Reference Site",
      "description": "Buggy Dubrovnik Reference Site is a recommended service and portfolio reference saved in my portfolio for inspiration and benchmarking. It is not presented as shipped client work — I keep it as a reference for stronger structure, polish, and reusable UX ideas.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EBuggy%20Dubrovnik%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EThemes%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://buggy-dubrovnik.com",
      "tags": [
        "3 WordPress"
      ],
      "categories": [
        "Themes",
        "Portfolio",
        "Business"
      ],
      "stackTags": [
        "Reference"
      ],
      "detailTags": [
        "3 WordPress",
        "Reference",
        "Theme",
        "Portfolio"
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
      "title": "Thedoor",
      "description": "Developed a dynamic WordPress site using WooCommerce, Elementor and Slider Revolution. The site is optimized with Cloudflare CDN, PHP 8.1.31 and HTTP/3 for fast performance and includes interactive elements like GSAP animations and",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EThedoor%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://thedoor.ai",
      "tags": [],
      "categories": [
        "E-commerce",
        "Portfolio",
        "Business"
      ],
      "stackTags": [],
      "detailTags": [],
      "developmentDate": "Apr 2021",
      "badge": "Store",
      "rating": 5.0
    },
    {
      "title": "Octoro",
      "description": "Built a fast WordPress site with Magento integration, leveraging Elementor and Yoast SEO for content and SEO. The site includes smooth GSAP animations and advanced tracking via Google Tag Manager.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EOctoro%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://octoro.co.uk",
      "tags": [],
      "categories": [
        "E-commerce",
        "Agency",
        "Portfolio"
      ],
      "stackTags": [],
      "detailTags": [],
      "developmentDate": "Feb 2025",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Justmarrieddubrovnik",
      "description": "Built a fast WordPress site using Elementor with SEO setup via Yoast and performance boosted by WP Rocket. Tracking is",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EJustmarrieddubrovnik%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EAgency%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://justmarrieddubrovnik.com",
      "tags": [],
      "categories": [
        "Agency",
        "Portfolio",
        "Business"
      ],
      "stackTags": [],
      "detailTags": [],
      "developmentDate": "May 2024",
      "badge": "Featured",
      "rating": 5
    },
    {
      "title": "Signagecrafts",
      "description": "Built a secure and fast Shopify store with multiple payment options and performance boosted by Cloudflare CDN and LazySizes.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3ESignagecrafts%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://signagecrafts.ca",
      "tags": [],
      "categories": [
        "E-commerce",
        "Finance",
        "Portfolio"
      ],
      "stackTags": [],
      "detailTags": [],
      "developmentDate": "Apr 2020",
      "badge": "Fintech",
      "rating": 5
    },
    {
      "title": "2seasons",
      "description": "Built a fast and personalized Shopify store with Magento integration, marketing tools like Klaviyo and tracking setup via Google",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3E2seasons%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://2seasons.store",
      "tags": [],
      "categories": [
        "E-commerce",
        "Portfolio",
        "Business"
      ],
      "stackTags": [],
      "detailTags": [],
      "developmentDate": "Apr 2018",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "One8",
      "description": "Developed a fast and conversion focused Shopify store with SEO Manager, Poptin for lead capture and performance",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EOne8%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://www.one8.co",
      "tags": [
        "3. CMS Portfolio Shopify"
      ],
      "categories": [
        "E-commerce",
        "Agency",
        "Portfolio"
      ],
      "stackTags": [],
      "detailTags": [
        "3. CMS Portfolio Shopify"
      ],
      "developmentDate": "May 2024",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Naturance",
      "description": "Built a fast Shopify store with payment options like Visa and Mastercard, optimized for speed using Cloudflare CDN and",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3ENaturance%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://naturance.shop",
      "tags": [],
      "categories": [
        "E-commerce",
        "Finance",
        "Portfolio"
      ],
      "stackTags": [],
      "detailTags": [],
      "developmentDate": "Apr 2017",
      "badge": "Fintech",
      "rating": 5
    },
    {
      "title": "Outspire",
      "description": "Built a fast site with Wix, integrated Google Analytics/TikTok Pixel and optimized with Google Cloud CDN.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EOutspire%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EPortfolio%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://www.outspire.ai",
      "tags": [
        "integrated Google Analytics"
      ],
      "categories": [
        "Portfolio",
        "Business"
      ],
      "stackTags": [],
      "detailTags": [
        "integrated Google Analytics"
      ],
      "developmentDate": "Feb 2023",
      "badge": "Featured",
      "rating": 5
    },
    {
      "title": "Suenotattoo",
      "description": "Created a site using Wix with Wix eCommerce, integrated Google Analytics/Enhanced eCommerce and optimized with Google",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3ESuenotattoo%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://www.suenotattoo.com",
      "tags": [
        "integrated Google Analytics"
      ],
      "categories": [
        "E-commerce",
        "Portfolio",
        "Business"
      ],
      "stackTags": [],
      "detailTags": [
        "integrated Google Analytics"
      ],
      "developmentDate": "Jan 2021",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Craydl",
      "description": "Built a site with WordPress/Wix, integrated Google Analytics/Facebook Pixel and optimized using Google Cloud CDN and",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3ECraydl%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EPortfolio%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://www.craydl.com",
      "tags": [
        "Built a site with WordPress",
        "integrated Google Analytics",
        "Wix"
      ],
      "categories": [
        "Portfolio",
        "Business"
      ],
      "stackTags": [
        "Wix"
      ],
      "detailTags": [
        "Built a site with WordPress",
        "integrated Google Analytics"
      ],
      "developmentDate": "Nov 2025",
      "badge": "Featured",
      "rating": 5.0
    },
    {
      "title": "Topmusicstudios",
      "description": "Built a site using Wix with Wix eCommerce, integrated with Google Cloud CDN and optimized for performance with GSAP and",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3ETopmusicstudios%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EMobile%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://www.topmusicstudios.com",
      "tags": [],
      "categories": [
        "Mobile",
        "E-commerce",
        "Portfolio"
      ],
      "stackTags": [],
      "detailTags": [],
      "developmentDate": "May 2025",
      "badge": "App",
      "rating": 5
    },
    {
      "title": "Onleyvisuals",
      "description": "Created a Wix eCommerce site optimized with Google Cloud CDN, Facebook Pixel for tracking and enhanced performance using",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EOnleyvisuals%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://www.onleyvisuals.com",
      "tags": [],
      "categories": [
        "E-commerce",
        "Portfolio",
        "Business"
      ],
      "stackTags": [],
      "detailTags": [],
      "developmentDate": "Nov 2019",
      "badge": "Store",
      "rating": 4.6
    },
    {
      "title": "Boscomonte",
      "description": "Built an E-commerce store with WooCommerce, Google Analytics , Facebook Pixel and optimized performance using LazySizes",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EBoscomonte%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://boscomonte.si",
      "tags": [
        "Google Analytics"
      ],
      "categories": [
        "E-commerce",
        "Portfolio",
        "Business"
      ],
      "stackTags": [],
      "detailTags": [
        "Google Analytics"
      ],
      "developmentDate": "Mar 2025",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Siani",
      "description": "Developed an E-commerce store using Woocommerce, Elementor, and Slider Revolution for galleries optimized with Cloudflare",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3ESiani%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://siani.com.au",
      "tags": [
        "Elementor"
      ],
      "categories": [
        "E-commerce",
        "Portfolio",
        "Business"
      ],
      "stackTags": [
        "Elementor"
      ],
      "detailTags": [],
      "developmentDate": "Jun 2020",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Lookwhosoutdoorsshop",
      "description": "Built an E-commerce store with WooCommerce, Elementor, integrated MailChimp for email marketing and optimized",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3ELookwhosoutdoorsshop%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://lookwhosoutdoorsshop.com",
      "tags": [
        "Elementor"
      ],
      "categories": [
        "E-commerce",
        "AI",
        "Portfolio"
      ],
      "stackTags": [
        "Elementor"
      ],
      "detailTags": [],
      "developmentDate": "Jul 2019",
      "badge": "AI",
      "rating": 5
    },
    {
      "title": "Az Livingspaces",
      "description": "Developed an E-commerce store with WooCommerce, Elementor, integrated Google Analytics & Facebook Pixel and added interactive features using Slider Revolution and Contact Form 7.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EAz%20Livingspaces%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://az-livingspaces.com",
      "tags": [
        "Elementor"
      ],
      "categories": [
        "E-commerce",
        "Portfolio",
        "Business"
      ],
      "stackTags": [
        "Elementor"
      ],
      "detailTags": [],
      "developmentDate": "Oct 2020",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Organiclabpk",
      "description": "Built an E-commerce store with WooCommerce, integrated TikTok Pixel, Google Analytics & Facebook Pixel and implemented",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EOrganiclabpk%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://organiclabpk.com",
      "tags": [
        "integrated TikTok Pixel"
      ],
      "categories": [
        "E-commerce",
        "Portfolio",
        "Business"
      ],
      "stackTags": [],
      "detailTags": [
        "integrated TikTok Pixel"
      ],
      "developmentDate": "May 2018",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "lovable.ai",
      "description": "lovable.ai is part of my portfolio as a commerce storefront project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around lovable.ai lovable.ai Ecommerce-Websites.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3Elovable.ai%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://lovable.ai",
      "tags": [],
      "categories": [
        "E-commerce",
        "AI",
        "Business"
      ],
      "stackTags": [],
      "detailTags": [],
      "developmentDate": "Nov 2019",
      "badge": "AI",
      "rating": 5
    },
    {
      "title": "Pure Research Companion",
      "description": "Pure Research Companion is part of my portfolio as a commerce storefront project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around lovable.ai Ecommerce-Websites.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EPure%20Research%20Companion%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://pure-research-companion.lovable.app",
      "tags": [],
      "categories": [
        "E-commerce",
        "AI",
        "Business"
      ],
      "stackTags": [],
      "detailTags": [],
      "developmentDate": "Aug 2016",
      "badge": "AI",
      "rating": 5
    },
    {
      "title": "Ceremonycoffee",
      "description": "Ceremonycoffee is part of my portfolio as a commerce storefront project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around lovable.ai Ecommerce-Websites.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3ECeremonycoffee%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://ceremonycoffee.com",
      "tags": [],
      "categories": [
        "E-commerce",
        "AI",
        "Business"
      ],
      "stackTags": [],
      "detailTags": [],
      "developmentDate": "Apr 2023",
      "badge": "AI",
      "rating": 5
    },
    {
      "title": "Dogpatchlabs",
      "description": "Dogpatchlabs is part of my portfolio as a commerce storefront project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around lovable.ai Ecommerce-Websites.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EDogpatchlabs%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://dogpatchlabs.com",
      "tags": [],
      "categories": [
        "E-commerce",
        "AI",
        "Business"
      ],
      "stackTags": [],
      "detailTags": [],
      "developmentDate": "Nov 2020",
      "badge": "AI",
      "rating": 5
    },
    {
      "title": "Lamotion",
      "description": "Lamotion is part of my portfolio as a commerce storefront project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around lovable.ai Ecommerce-Websites.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3ELamotion%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://lamotion.com",
      "tags": [],
      "categories": [
        "E-commerce",
        "AI",
        "Business"
      ],
      "stackTags": [],
      "detailTags": [],
      "developmentDate": "Jan 2022",
      "badge": "AI",
      "rating": 5
    },
    {
      "title": "Clivewestcottphotography",
      "description": "Clivewestcottphotography is part of my portfolio as a commerce storefront project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around lovable.ai Ecommerce-Websites.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EClivewestcottphotography%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://www.clivewestcottphotography.co.uk",
      "tags": [],
      "categories": [
        "E-commerce",
        "AI",
        "Business"
      ],
      "stackTags": [],
      "detailTags": [],
      "developmentDate": "Dec 2025",
      "badge": "AI",
      "rating": 5
    },
    {
      "title": "Cruiseinsurancequotes",
      "description": "Cruiseinsurancequotes is part of my portfolio as a commerce storefront project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around lovable.ai Ecommerce-Websites.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3ECruiseinsurancequotes%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://www.cruiseinsurancequotes.com.au",
      "tags": [],
      "categories": [
        "E-commerce",
        "Health",
        "AI"
      ],
      "stackTags": [],
      "detailTags": [],
      "developmentDate": "Aug 2020",
      "badge": "AI",
      "rating": 5
    },
    {
      "title": "Originalisart",
      "description": "Originalisart is part of my portfolio as a commerce storefront project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around Update Ecommerce-Websites.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EOriginalisart%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://originalisart.com",
      "tags": [
        "Update Ecommerce-Websites"
      ],
      "categories": [
        "E-commerce",
        "Business"
      ],
      "stackTags": [],
      "detailTags": [
        "Update Ecommerce-Websites"
      ],
      "developmentDate": "Jun 2018",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Quardlyn",
      "description": "Quardlyn is part of my portfolio as a commerce storefront project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around real-estate Update Ecommerce-Websites.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EQuardlyn%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://www.quardlyn.co.uk",
      "tags": [],
      "categories": [
        "E-commerce",
        "Business"
      ],
      "stackTags": [],
      "detailTags": [],
      "developmentDate": "Feb 2022",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Casespanther",
      "description": "Casespanther is part of my portfolio as a commerce storefront project. I used Shopify to shape a cleaner interface, stronger performance, and a more polished experience around shopify Update Ecommerce-Websites.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3ECasespanther%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://www.casespanther.com",
      "tags": [
        "Shopify"
      ],
      "categories": [
        "E-commerce",
        "Business"
      ],
      "stackTags": [
        "Shopify"
      ],
      "detailTags": [],
      "developmentDate": "Jan 2022",
      "badge": "Store",
      "rating": 4.9
    },
    {
      "title": "B10value",
      "description": "B10value is part of my portfolio as a commerce storefront project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around Poland Update Ecommerce-Websites.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EB10value%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://b10value.eu",
      "tags": [],
      "categories": [
        "E-commerce",
        "Business"
      ],
      "stackTags": [],
      "detailTags": [],
      "developmentDate": "Dec 2018",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Lulus",
      "description": "Lulus is part of my portfolio as a commerce storefront project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around Update Ecommerce-Websites.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3ELulus%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://www.lulus.com",
      "tags": [
        "Update Ecommerce-Websites"
      ],
      "categories": [
        "E-commerce",
        "Business"
      ],
      "stackTags": [],
      "detailTags": [
        "Update Ecommerce-Websites"
      ],
      "developmentDate": "Jul 2023",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Mango",
      "description": "Mango is part of my portfolio as a commerce storefront project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around Update Ecommerce-Websites.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EMango%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://www.mango.com",
      "tags": [
        "Update Ecommerce-Websites"
      ],
      "categories": [
        "E-commerce",
        "Business"
      ],
      "stackTags": [],
      "detailTags": [
        "Update Ecommerce-Websites"
      ],
      "developmentDate": "Sep 2017",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Tsjesusministries",
      "description": "Tsjesusministries is part of my portfolio as a commerce storefront project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around Update Ecommerce-Websites.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3ETsjesusministries%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://tsjesusministries.base44.app",
      "tags": [
        "Update Ecommerce-Websites"
      ],
      "categories": [
        "E-commerce",
        "Business"
      ],
      "stackTags": [],
      "detailTags": [
        "Update Ecommerce-Websites"
      ],
      "developmentDate": "Oct 2025",
      "badge": "Store",
      "rating": 5.0
    },
    {
      "title": "Scandinavian Website Design Ideas",
      "description": "Scandinavian Website Design Ideas is a recommended commerce layout direction saved in my portfolio for inspiration and benchmarking. It is not presented as shipped client work — I keep it as a reference for stronger structure, polish, and reusable UX ideas.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3E960302836783%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EThemes%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://no.pinterest.com/ideas/scandinavian-website-design/960302836783",
      "tags": [
        "Update Ecommerce-Websites"
      ],
      "categories": [
        "Themes",
        "E-commerce",
        "Business"
      ],
      "stackTags": [
        "Reference"
      ],
      "detailTags": [
        "Update Ecommerce-Websites",
        "Reference",
        "Theme",
        "E-commerce"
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
      "description": "Ljosland Optikk is part of my portfolio as a commerce storefront project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around Update Ecommerce-Websites.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3ELjosland%20Optikk%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://www.ljosland-optikk.no",
      "tags": [
        "Update Ecommerce-Websites"
      ],
      "categories": [
        "E-commerce",
        "Business"
      ],
      "stackTags": [],
      "detailTags": [
        "Update Ecommerce-Websites"
      ],
      "developmentDate": "Nov 2016",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Vagle Optikk",
      "description": "Vagle Optikk is part of my portfolio as a commerce storefront project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around Update Ecommerce-Websites.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EVagle%20Optikk%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://www.vagle-optikk.no/#",
      "tags": [
        "Update Ecommerce-Websites"
      ],
      "categories": [
        "E-commerce",
        "Business"
      ],
      "stackTags": [],
      "detailTags": [
        "Update Ecommerce-Websites"
      ],
      "developmentDate": "Aug 2024",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Optiker Grogh",
      "description": "Optikergkrogh is part of my portfolio as a commerce storefront project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around Update Ecommerce-Websites.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EOptikergkrogh%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://www.optikergkrogh.no",
      "tags": [
        "Update Ecommerce-Websites"
      ],
      "categories": [
        "E-commerce",
        "Business"
      ],
      "stackTags": [],
      "detailTags": [
        "Update Ecommerce-Websites"
      ],
      "developmentDate": "Jun 2022",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Havblikk Optikk",
      "description": "Havblikk Optikk is part of my portfolio as a commerce storefront project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around Update Ecommerce-Websites.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EHavblikk%20Optikk%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://www.havblikk-optikk.no",
      "tags": [
        "Update Ecommerce-Websites"
      ],
      "categories": [
        "E-commerce",
        "Business"
      ],
      "stackTags": [],
      "detailTags": [
        "Update Ecommerce-Websites"
      ],
      "developmentDate": "Jul 2021",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Nyttsyn",
      "description": "Nyttsyn is part of my portfolio as a commerce storefront project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around Update Ecommerce-Websites.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3ENyttsyn%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://www.nyttsyn.no",
      "tags": [
        "Update Ecommerce-Websites"
      ],
      "categories": [
        "E-commerce",
        "Business"
      ],
      "stackTags": [],
      "detailTags": [
        "Update Ecommerce-Websites"
      ],
      "developmentDate": "Feb 2022",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Optikkhuset",
      "description": "Optikkhuset is part of my portfolio as a commerce storefront project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around Update Ecommerce-Websites.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EOptikkhuset%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://optikkhuset.no",
      "tags": [
        "Update Ecommerce-Websites"
      ],
      "categories": [
        "E-commerce",
        "Business"
      ],
      "stackTags": [],
      "detailTags": [
        "Update Ecommerce-Websites"
      ],
      "developmentDate": "Aug 2021",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Bolersynssenter",
      "description": "Bolersynssenter is part of my portfolio as a commerce storefront project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around Update Ecommerce-Websites.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EBolersynssenter%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://www.bolersynssenter.no",
      "tags": [
        "Update Ecommerce-Websites"
      ],
      "categories": [
        "E-commerce",
        "Business"
      ],
      "stackTags": [],
      "detailTags": [
        "Update Ecommerce-Websites"
      ],
      "developmentDate": "Jun 2017",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "SR Optikk",
      "description": "Sroptikk is part of my portfolio as a commerce storefront project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around Update Ecommerce-Websites.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3ESroptikk%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EE-commerce%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://sroptikk.no",
      "tags": [
        "Update Ecommerce-Websites"
      ],
      "categories": [
        "E-commerce",
        "Business"
      ],
      "stackTags": [],
      "detailTags": [
        "Update Ecommerce-Websites"
      ],
      "developmentDate": "Jan 2018",
      "badge": "Store",
      "rating": 5
    },
    {
      "title": "Token Creator",
      "description": "Token Creator is part of my portfolio as a commerce storefront project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around {blockchain Ecommerce-Websites.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EToken%20Creator%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EFinance%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://fluxbeam.xyz/token-creator",
      "tags": [],
      "categories": [
        "Finance",
        "E-commerce",
        "AI"
      ],
      "stackTags": [],
      "detailTags": [],
      "developmentDate": "Oct 2025",
      "badge": "AI",
      "rating": 4.9
    },
    {
      "title": "Betthrob",
      "description": "Betthrob is part of my portfolio as a commerce storefront project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around {blockchain Ecommerce-Websites.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EBetthrob%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EFinance%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://betthrob.com",
      "tags": [],
      "categories": [
        "Finance",
        "E-commerce",
        "AI"
      ],
      "stackTags": [],
      "detailTags": [],
      "developmentDate": "Nov 2021",
      "badge": "AI",
      "rating": 5
    },
    {
      "title": "Dexlab",
      "description": "Dexlab is part of my portfolio as a commerce storefront project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around {blockchain Ecommerce-Websites.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EDexlab%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EFinance%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://www.dexlab.space",
      "tags": [],
      "categories": [
        "Finance",
        "E-commerce",
        "AI"
      ],
      "stackTags": [],
      "detailTags": [],
      "developmentDate": "Nov 2025",
      "badge": "AI",
      "rating": 4.9
    },
    {
      "title": "Sports",
      "description": "Sports is part of my portfolio as a commerce storefront project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around {blockchain Ecommerce-Websites.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3ESports%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EFinance%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://hattrick247.com/sports",
      "tags": [],
      "categories": [
        "Finance",
        "E-commerce",
        "AI"
      ],
      "stackTags": [],
      "detailTags": [],
      "developmentDate": "Sep 2016",
      "badge": "AI",
      "rating": 5
    },
    {
      "title": "Electro Skatewear Theme Demo",
      "description": "Electro Skatewear Theme Demo is a recommended commerce layout direction saved in my portfolio for inspiration and benchmarking. It is not presented as shipped client work — I keep it as a reference for stronger structure, polish, and reusable UX ideas.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3ETheme%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EThemes%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://themes.shopify.com/themes/electro/presets/skatewear?surface_detail=clothing&surface_inter_position=5&surface_intra_position=11&surface_type=industry",
      "tags": [
        "Theme Ecommerce-Websites"
      ],
      "categories": [
        "Themes",
        "E-commerce",
        "Business"
      ],
      "stackTags": [
        "Reference"
      ],
      "detailTags": [
        "Theme Ecommerce-Websites",
        "Reference",
        "Theme",
        "E-commerce"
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
      "description": "Goape is a recommended activity and attraction website direction saved in my portfolio for inspiration and benchmarking. It is not presented as shipped client work — I keep it as a reference for stronger structure, polish, and reusable UX ideas.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EGoape%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EThemes%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://goape.co.uk",
      "tags": [],
      "categories": [
        "Themes",
        "E-commerce",
        "Business"
      ],
      "stackTags": [
        "Reference"
      ],
      "detailTags": [
        "Reference",
        "Theme",
        "Activity"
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
      "title": "Airhop",
      "description": "Airhop is a recommended activity and attraction website direction saved in my portfolio for inspiration and benchmarking. It is not presented as shipped client work — I keep it as a reference for stronger structure, polish, and reusable UX ideas.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EAirhop%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EThemes%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://www.airhop.co.uk",
      "tags": [],
      "categories": [
        "Themes",
        "E-commerce",
        "AI"
      ],
      "stackTags": [
        "Reference"
      ],
      "detailTags": [
        "Reference",
        "Theme",
        "Activity"
      ],
      "developmentDate": "Jan 2022",
      "badge": "Theme",
      "rating": 5,
      "entryType": "theme",
      "recommended": true,
      "overview": "This entry is a curated reference from airhop.co.uk, used to study energetic landing sections, clear booking pathways, and high-impact hero treatment. I use it as design direction when shaping similar portfolio work, especially where clean structure and reusable patterns matter.",
      "contribution": "I did not build this site as client work. I saved it as a recommended reference to analyze landing page inspiration, conversion layout ideas, and family activity UX before translating those ideas into my own implementations.",
      "details": [
        "Reference type: recommended theme/demo entry, not shipped project work.",
        "Why it is useful: strong energetic landing sections, clear booking pathways, and high-impact hero treatment.",
        "How I use it: to benchmark landing page inspiration, conversion layout ideas, and family activity UX in future builds."
      ]
    },
    {
      "title": "Flipout",
      "description": "Flipout is a recommended activity and attraction website direction saved in my portfolio for inspiration and benchmarking. It is not presented as shipped client work — I keep it as a reference for stronger structure, polish, and reusable UX ideas.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EFlipout%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EThemes%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://www.flipout.co.uk",
      "tags": [],
      "categories": [
        "Themes",
        "E-commerce",
        "Business"
      ],
      "stackTags": [
        "Reference"
      ],
      "detailTags": [
        "Reference",
        "Theme",
        "Activity"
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
      "title": "Vaperhino",
      "description": "Vaperhino is a recommended commerce layout direction saved in my portfolio for inspiration and benchmarking. It is not presented as shipped client work — I keep it as a reference for stronger structure, polish, and reusable UX ideas.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3Eonline%20shop%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EThemes%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://www.vaperhino.com",
      "tags": [],
      "categories": [
        "Themes",
        "E-commerce",
        "Business"
      ],
      "stackTags": [
        "Reference"
      ],
      "detailTags": [
        "Reference",
        "Theme",
        "E-commerce"
      ],
      "developmentDate": "Jan 2018",
      "badge": "Theme",
      "rating": 5,
      "entryType": "theme",
      "recommended": true,
      "overview": "This entry is a curated reference from vaperhino.com, used to study category navigation, merchandising hierarchy, and conversion-focused product pages. I use it as design direction when shaping similar portfolio work, especially where clean structure and reusable patterns matter.",
      "contribution": "I did not build this site as client work. I saved it as a recommended reference to analyze storefront patterns, product page structure, and shopping flow inspiration before translating those ideas into my own implementations.",
      "details": [
        "Reference type: recommended theme/demo entry, not shipped project work.",
        "Why it is useful: strong category navigation, merchandising hierarchy, and conversion-focused product pages.",
        "How I use it: to benchmark storefront patterns, product page structure, and shopping flow inspiration in future builds."
      ]
    },
    {
      "title": "Interpret Reference Site",
      "description": "Interpret Reference Site is a recommended commerce layout direction saved in my portfolio for inspiration and benchmarking. It is not presented as shipped client work — I keep it as a reference for stronger structure, polish, and reusable UX ideas.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EInterpret%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EThemes%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://interpret.la",
      "tags": [
        "Woocommerce  Company",
        "Divi"
      ],
      "categories": [
        "Themes",
        "E-commerce",
        "Business"
      ],
      "stackTags": [
        "Divi",
        "Reference"
      ],
      "detailTags": [
        "Woocommerce  Company",
        "Reference",
        "Theme",
        "E-commerce"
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
      "description": "Social Coffee Reference Site is a recommended commerce layout direction saved in my portfolio for inspiration and benchmarking. It is not presented as shipped client work — I keep it as a reference for stronger structure, polish, and reusable UX ideas.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3ESocialcoffee%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EThemes%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://www.socialcoffee.com",
      "tags": [
        "Woocommerce  Coffee store",
        "Divi"
      ],
      "categories": [
        "Themes",
        "E-commerce",
        "Business"
      ],
      "stackTags": [
        "Divi",
        "Reference"
      ],
      "detailTags": [
        "Woocommerce  Coffee store",
        "Reference",
        "Theme",
        "E-commerce"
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
      "title": "Creator.co Reference",
      "description": "Creator.co Reference is a recommended commerce layout direction saved in my portfolio for inspiration and benchmarking. It is not presented as shipped client work — I keep it as a reference for stronger structure, polish, and reusable UX ideas.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3ECreator%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EThemes%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "https://creator.co",
      "tags": [
        "Divi"
      ],
      "categories": [
        "Themes",
        "E-commerce",
        "Business"
      ],
      "stackTags": [
        "Divi",
        "Reference"
      ],
      "detailTags": [
        "Reference",
        "Theme",
        "E-commerce"
      ],
      "developmentDate": "Sep 2025",
      "badge": "Theme",
      "rating": 5,
      "entryType": "theme",
      "recommended": true,
      "overview": "This entry is a curated reference from creator.co, used to study category navigation, merchandising hierarchy, and conversion-focused product pages. I use it as design direction when shaping similar portfolio work, especially where clean structure and reusable patterns matter.",
      "contribution": "I did not build this site as client work. I saved it as a recommended reference to analyze storefront patterns, product page structure, and shopping flow inspiration before translating those ideas into my own implementations.",
      "details": [
        "Reference type: recommended theme/demo entry, not shipped project work.",
        "Why it is useful: strong category navigation, merchandising hierarchy, and conversion-focused product pages.",
        "How I use it: to benchmark storefront patterns, product page structure, and shopping flow inspiration in future builds."
      ]
    },
    {
      "title": "Elio Clothing",
      "description": "Elio Clothing is a recommended commerce layout direction saved in my portfolio for inspiration and benchmarking. It is not presented as shipped client work — I keep it as a reference for stronger structure, polish, and reusable UX ideas.",
      "image": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%271200%27%20height%3D%27750%27%20viewBox%3D%270%200%201200%20750%27%3E%0A%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%270%25%27%20stop-color%3D%27%230b1220%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2760%25%27%20stop-color%3D%27%23111c31%27/%3E%0A%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%27100%25%27%20stop-color%3D%27%23152843%27/%3E%0A%20%20%20%20%20%20%3C/linearGradient%3E%0A%20%20%20%20%3C/defs%3E%0A%20%20%20%20%3Crect%20width%3D%271200%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%0A%20%20%20%20%3Crect%20x%3D%2742%27%20y%3D%2742%27%20width%3D%271116%27%20height%3D%27666%27%20rx%3D%2722%27%20fill%3D%27none%27%20stroke%3D%27rgba%28255%2C255%2C255%2C0.18%29%27/%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27300%27%20fill%3D%27%23ffffff%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2754%27%20font-weight%3D%27700%27%3EElioclothing%3C/text%3E%0A%20%20%20%20%3Ctext%20x%3D%2780%27%20y%3D%27360%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.72%29%27%20font-family%3D%27Arial%2C%20Helvetica%2C%20sans-serif%27%20font-size%3D%2728%27%3EThemes%3C/text%3E%0A%20%20%20%20%3C/svg%3E",
      "href": "http://elioclothing.com",
      "tags": [
        "Woocommerce  clothing store"
      ],
      "categories": [
        "Themes",
        "E-commerce",
        "Business"
      ],
      "stackTags": [
        "Reference"
      ],
      "detailTags": [
        "Woocommerce  clothing store",
        "Reference",
        "Theme",
        "E-commerce"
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
