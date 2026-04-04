import type { Project, ProjectLink, SiteContent } from "@/types/portfolio";

type ProjectSeed = Omit<Project, "href" | "links" | "tags" | "categories" | "image"> & {
  href?: string | null;
  tags?: string[];
  categories?: string[];
  imageFile: string;
};

const PLACEHOLDER_TAG_PATTERN = /^\+\s*(?:\d+|more)$/i;

const VALUE_ALIASES: Record<string, string> = {
  "AI Developement": "AI Development",
  "CryptoCurrency": "Cryptocurrency",
  Defi: "DeFi",
  Typescript: "TypeScript",
  web3: "Web3",
  SmartContract: "Smart Contracts",
  Next: "Next.js",
  "TailwindCSS": "Tailwind CSS",
  "Nest.js": "NestJS",
  "Express.js": "Express",
  bundler: "Bundler",
  anchor: "Anchor",
  "Game development": "Game Development",
};

const projectImagePath = (imageFile: string) => `/assets/projects/${imageFile}`;

const sanitizeValue = (value: string) => {
  const trimmed = value.trim().replace(/\s+/g, " ").replace(/:+$/, "");
  if (!trimmed || PLACEHOLDER_TAG_PATTERN.test(trimmed)) {
    return null;
  }

  return VALUE_ALIASES[trimmed] ?? trimmed;
};

const normalizeList = (values?: string[]) => {
  const seen = new Set<string>();
  const normalized: string[] = [];

  for (const value of values ?? []) {
    const sanitized = sanitizeValue(value);
    if (!sanitized) {
      continue;
    }

    const key = sanitized.toLowerCase();
    if (seen.has(key)) {
      continue;
    }

    seen.add(key);
    normalized.push(sanitized);
  }

  return normalized;
};

type ProjectLinkSeed = Pick<ProjectSeed, "href" | "iosUrl" | "androidUrl">;

const normalizeHref = ({ href, iosUrl, androidUrl }: ProjectLinkSeed) => {
  const normalizedHref = href?.trim();

  if (!normalizedHref) {
    return null;
  }

  if (normalizedHref === iosUrl?.trim() || normalizedHref === androidUrl?.trim()) {
    return null;
  }

  return normalizedHref;
};

const buildProjectLinks = ({ href, iosUrl, androidUrl }: ProjectLinkSeed): ProjectLink[] => {
  const normalizedHref = normalizeHref({ href, iosUrl, androidUrl });
  const links: ProjectLink[] = [];
  const seen = new Set<string>();

  const addLink = (label: string, url: string | undefined, platform: ProjectLink["platform"]) => {
    if (!url || seen.has(url)) {
      return;
    }

    seen.add(url);
    links.push({ label, url, platform });
  };

  if (normalizedHref) {
    addLink("Live site", normalizedHref, "Web");
  }

  addLink("iOS", iosUrl, "iOS");
  addLink("Android", androidUrl, "Android");

  return links;
};

const project = ({
  href = null,
  tags,
  categories,
  detailTags,
  stackTags,
  imageFile,
  ...rest
}: ProjectSeed): Project => {
  const normalizedHref = normalizeHref({ href, iosUrl: rest.iosUrl, androidUrl: rest.androidUrl });

  return {
    ...rest,
    image: projectImagePath(imageFile),
    href: normalizedHref,
    title: rest.title.trim(),
    description: rest.description.trim(),
    badge: rest.badge?.trim(),
    tags: normalizeList(tags),
    categories: normalizeList(categories),
    detailTags: normalizeList(detailTags),
    stackTags: normalizeList(stackTags),
    links: buildProjectLinks({ href: normalizedHref, iosUrl: rest.iosUrl, androidUrl: rest.androidUrl }),
  };
};

const rawProjects: ProjectSeed[] = [
  {
    title: 'VitDao',
    description: 'VitDao is a project for DAO governance, focused on community participation, on-chain coordination, and transparent governance flows. I used Blockchain and Web3 to make complex financial flows feel clearer and more trustworthy.',
    imageFile: 'vitdao.png',
    href: 'https://www.vitadao.com/',
    badge: 'Web3',
    rating: 5,
    developmentDate: '2021',
    categories: [
      'Finance'
    ],
    tags: [
      'Blockchain',
      'Cryptocurrency'
    ],
    stackTags: [
      'Next.js',
      'Node.js',
      'MongoDB',
      'Web3',
      'Tailwind CSS'
    ],
    detailTags: [
      'DAO',
      'Governance',
      'Web3',
      'Blockchain'
    ]
  },
  {
    title: 'Metaverse Blockchain',
    description: 'For Metaverse Blockchain, I prioritized immersive 3D interaction, real-time environments, and WebXR-ready experiences within a project built for metaverse experiences. I used Blockchain to make complex financial flows feel clearer and more trustworthy.',
    imageFile: 'metaverse-blockchain.png',
    href: 'https://somniumspace.com/',
    badge: 'Web3',
    rating: 5,
    developmentDate: '2017',
    categories: [
      'Finance'
    ],
    tags: [
      'Blockchain',
      'WebXR',
      'Unity Engine',
      'Emotion'
    ],
    stackTags: [
      'WebXR',
      'Unity Engine'
    ],
    detailTags: [
      'Metaverse',
      'VR',
      'Immersive 3D',
      'Blockchain'
    ]
  },
  {
    title: 'Social VR platform',
    description: 'Social VR platform is a project for social VR, focused on shared spaces, identity-driven interaction, and immersive social features. I focused on making advanced behavior feel practical instead of overwhelming.',
    imageFile: 'social-vr-platform.png',
    href: 'https://resonite.com/',
    badge: 'Web3',
    rating: 5,
    developmentDate: '2023',
    categories: [
      'AI',
      'Finance'
    ],
    tags: [
      'AI Development',
      'C#',
      '.NET',
      'Blockchain',
      'Rust'
    ],
    stackTags: [
      'C#',
      '.NET',
      'Rust'
    ],
    detailTags: [
      'Metaverse',
      'VR',
      'Immersive 3D'
    ]
  },
  {
    title: 'Non-custodial fintech platform',
    description: 'Non-custodial fintech platform brings together self-custody finance and wallet-connected flows, smart-contract interactions, and a cleaner Web3 user journey. I used Web3 and Blockchain to make complex financial flows feel clearer and more trustworthy.',
    imageFile: 'non-custodial-fintech-platform.png',
    href: 'https://www.bleap.finance/',
    badge: 'Fintech',
    rating: 5,
    developmentDate: '2023',
    categories: [
      'Finance'
    ],
    tags: [
      'Web3',
      'Blockchain',
      'DeFi',
      'Cryptocurrency'
    ],
    stackTags: [
      'Web3'
    ],
    detailTags: [
      'Blockchain',
      'Web3',
      'On-chain UX',
      'Wallets'
    ]
  },
  {
    title: 'Blockchain AI Agent',
    description: 'For Blockchain AI Agent, I prioritized AI-assisted decision flows, on-chain actions, and a cleaner path through complex crypto features within a project built for AI-driven crypto operations. I focused on making advanced behavior feel practical instead of overwhelming.',
    imageFile: 'blockchain-ai-agent.png',
    href: 'https://nyxcipher.ai/',
    badge: 'AI',
    rating: 5,
    developmentDate: '2019',
    categories: [
      'AI',
      'Finance'
    ],
    tags: [
      'AI Development',
      'Web3',
      'Blockchain',
      'Cryptocurrency',
      'Smart Contracts'
    ],
    stackTags: [
      'Web3',
      'Smart Contracts'
    ],
    detailTags: [
      'Blockchain',
      'Web3',
      'On-chain UX',
      'Crypto Payments'
    ]
  },
  {
    title: 'GreenTV',
    description: 'With GreenTV, the main priority was community storytelling, smart-contract-backed participation, and a mission-led Web3 experience for a product built around sustainability-focused DAO initiatives. I used Web3, Blockchain, and smart contracts to make complex financial flows feel clearer and more trustworthy.',
    imageFile: 'greentv.png',
    href: 'https://ecofrog.my.canva.site/greentv-dao',
    badge: 'Web3',
    rating: 5,
    developmentDate: '2017',
    categories: [
      'Finance'
    ],
    tags: [
      'Web3',
      'Solidity',
      'Blockchain',
      'Smart Contracts'
    ],
    stackTags: [
      'Web3',
      'Solidity',
      'Smart Contracts'
    ],
    detailTags: [
      'DAO',
      'Governance',
      'Web3',
      'Blockchain'
    ]
  },
  {
    title: 'Crypto payment Gateway',
    description: 'Crypto payment Gateway is a project for crypto payments, focused on wallet-connected flows, smart-contract interactions, and a cleaner Web3 user journey. The experience is designed to stay modern, understandable, and easy to navigate.',
    imageFile: 'crypto-payment-gateway.png',
    href: 'https://nefentus.com/',
    badge: 'Web3',
    rating: 5,
    developmentDate: '2020',
    categories: [
      'Finance'
    ],
    tags: [
      'Web3',
      'React',
      'Blockchain',
      'Spring Boot'
    ],
    stackTags: [
      'React',
      'Spring Boot',
      'PostgreSQL',
      'Web3'
    ],
    detailTags: [
      'Blockchain',
      'Web3',
      'On-chain UX',
      'Wallets'
    ]
  },
  {
    title: 'DeFi Project',
    description: 'For DeFi Project, I prioritized community participation, on-chain coordination, and transparent governance flows within a project built for DAO governance. The experience is designed to stay modern, understandable, and easy to navigate.',
    imageFile: 'defi-project.png',
    href: 'https://dexfi.com/',
    badge: 'Web3',
    rating: 5,
    developmentDate: '2019',
    categories: [
      'Finance'
    ],
    tags: [
      'Web3',
      'DeFi',
      'Blockchain',
      'DAO'
    ],
    stackTags: [
      'Web3'
    ],
    detailTags: [
      'DAO',
      'Governance',
      'Web3',
      'DeFi'
    ]
  },
  {
    title: 'Pumpfun Wallet Tool',
    description: 'Pumpfun Wallet Tool brings together Solana wallet workflows and wallet-connected flows, smart-contract interactions, and a cleaner Web3 user journey. The experience is designed to stay modern, understandable, and easy to navigate.',
    imageFile: 'pumpfun-wallet-tool.png',
    href: 'https://app.pumpski.fun/',
    badge: 'Web3',
    rating: 5,
    developmentDate: '2017',
    categories: [
      'Finance'
    ],
    tags: [
      'TypeScript',
      'Bundler',
      'Anchor',
      'Web3',
      'Blockchain'
    ],
    stackTags: [
      'TypeScript',
      'Node.js',
      'PostgreSQL',
      'Anchor',
      'Web3'
    ],
    detailTags: [
      'Blockchain',
      'Web3',
      'On-chain UX',
      'Wallets'
    ]
  },
  {
    title: 'NFT Game Development',
    description: 'With NFT Game Development, the main priority was wallet-connected flows, smart-contract interactions, and a cleaner Web3 user journey for a product built around NFT gaming. The experience is designed to stay modern, understandable, and easy to navigate.',
    imageFile: 'nft-game-development.png',
    href: 'https://france-colombage.com/',
    badge: 'Web3',
    rating: 4.8,
    developmentDate: '2022',
    categories: [
      'Finance'
    ],
    tags: [
      'TypeScript',
      'Blockchain',
      'MongoDB',
      'Web3'
    ],
    stackTags: [
      'TypeScript',
      'Node.js',
      'MongoDB',
      'Web3'
    ],
    detailTags: [
      'Blockchain',
      'Web3',
      'On-chain UX',
      'Wallets'
    ]
  },
  {
    title: 'Token Launchpad',
    description: 'Token Launchpad is a project for token launches, focused on wallet-connected flows, smart-contract interactions, and a cleaner Web3 user journey. The goal was to turn technical depth into a smoother product experience.',
    imageFile: 'token-launchpad.png',
    href: 'https://boop.fun/',
    badge: 'Web3',
    rating: 5,
    developmentDate: '2022',
    categories: [
      'Finance'
    ],
    tags: [
      'Solana',
      'Rust',
      'Smart Contracts',
      'Web3',
      'Blockchain'
    ],
    stackTags: [
      'Solana',
      'Rust',
      'Smart Contracts',
      'Web3'
    ],
    detailTags: [
      'Blockchain',
      'Web3',
      'On-chain UX',
      'Wallets'
    ]
  },
  {
    title: 'Crypto gambling',
    description: 'For Crypto gambling, I prioritized wallet-connected flows, smart-contract interactions, and a cleaner Web3 user journey within a project built for crypto gaming. The goal was to turn technical depth into a smoother product experience.',
    imageFile: 'crypto-gambling.png',
    href: 'https://betpanda1.io/',
    badge: 'Web3',
    rating: 5,
    developmentDate: '2016',
    categories: [
      'Finance'
    ],
    tags: [
      'Web3',
      'Game Development',
      'Blockchain',
      'Next.js'
    ],
    stackTags: [
      'Next.js',
      'Node.js',
      'MongoDB',
      'Web3'
    ],
    detailTags: [
      'Blockchain',
      'Web3',
      'On-chain UX',
      'Wallets'
    ]
  },
  {
    title: 'NFT Project',
    description: 'NFT Project brings together digital collectibles and wallet-connected flows, smart-contract interactions, and a cleaner Web3 user journey. The goal was to turn technical depth into a smoother product experience.',
    imageFile: 'nft-project.png',
    href: 'https://floppylabs.io/',
    badge: 'Web3',
    rating: 5,
    developmentDate: '2017',
    categories: [
      'Finance'
    ],
    tags: [
      'Web3',
      'NFT',
      'Blockchain',
      'Next.js'
    ],
    stackTags: [
      'Next.js',
      'Node.js',
      'MongoDB',
      'Web3'
    ],
    detailTags: [
      'Blockchain',
      'Web3',
      'On-chain UX',
      'Wallets'
    ]
  },
  {
    title: 'AI Agent Development',
    description: 'AI Agent Development is a project for conversational AI workflows, focused on voice-ready conversations, LLM orchestration, and user journeys that feel natural instead of robotic. I focused on making the assistant feel useful in production, not just impressive in a demo.',
    imageFile: 'ai-agent-development.png',
    href: 'https://skit.ai/',
    badge: 'Automation',
    rating: 5,
    developmentDate: '2023',
    categories: [
      'AI'
    ],
    tags: [
      'AI Development',
      'AI Agent',
      'Next.js',
      'LLM'
    ],
    stackTags: [
      'Next.js',
      'Node.js',
      'MongoDB'
    ],
    detailTags: [
      'AI Agents',
      'Automation',
      'Conversational UX'
    ]
  },
  {
    title: 'AI Agent, Full stack Development',
    description: 'For AI Agent, Full stack Development, I prioritized clear medical guidance flows, conversational UX, and trust-first interaction design within a project built for healthcare conversations. I focused on making the assistant feel useful in production, not just impressive in a demo.',
    imageFile: 'ai-agent-full-stack-development.png',
    href: 'https://talkie.ai/',
    badge: 'AI',
    rating: 5,
    developmentDate: '2018',
    categories: [
      'AI'
    ],
    tags: [
      'AI Development',
      'Healthcare',
      'AI Agent',
      'Next.js'
    ],
    stackTags: [
      'Next.js',
      'Node.js',
      'MongoDB'
    ],
    detailTags: [
      'AI Agents',
      'Automation',
      'Conversational UX',
      'Healthcare'
    ]
  },
  {
    title: 'AI Agent Development',
    description: 'AI Agent Development brings together sales and support assistance and real-time guidance, fast agent workflows, and AI support that stays grounded in the task. I focused on making the assistant feel useful in production, not just impressive in a demo.',
    imageFile: 'ai-agent-development-2.png',
    href: 'https://www.balto.ai/',
    badge: 'Automation',
    rating: 5,
    developmentDate: '2023',
    categories: [
      'AI'
    ],
    tags: [
      'AI Development',
      'AI Agent',
      'Next.js',
      'LLM'
    ],
    stackTags: [
      'Next.js',
      'Node.js',
      'MongoDB'
    ],
    detailTags: [
      'AI Agents',
      'Automation',
      'Conversational UX'
    ]
  },
  {
    title: 'AI Agent, Full stack development',
    description: 'With AI Agent, Full stack development, the main priority was property discovery, guided recommendations, and lead-friendly conversational flows for a product built around real-estate AI guidance. I focused on making the assistant feel useful in production, not just impressive in a demo.',
    imageFile: 'ai-agent-full-stack-development-2.png',
    href: 'https://realtyaiexperts.com/',
    badge: 'AI',
    rating: 5,
    developmentDate: '2022',
    categories: [
      'AI'
    ],
    tags: [
      'AI Development',
      'AI Agent',
      'Next.js',
      'LLM'
    ],
    stackTags: [
      'Next.js',
      'Node.js',
      'MongoDB'
    ],
    detailTags: [
      'AI Agents',
      'Automation',
      'Conversational UX',
      'Property'
    ]
  },
  {
    title: 'AI Agent Development',
    description: 'AI Agent Development is presented here as a UI/UX-focused support experience, centered on conversational flows, guided self-service, and cleaner task completion across a modern SaaS interface.',
    imageFile: 'ai-agent-development-3.png',
    href: 'https://www.intercom.com/',
    badge: 'Automation',
    rating: 5,
    developmentDate: '2015',
    categories: [
      'AI'
    ],
    tags: [
      'UI/UX',
      'Chat UX',
      'SaaS Design',
      'Support Platform'
    ],
    stackTags: [
      'Next.js',
      'Node.js',
      'MongoDB'
    ],
    detailTags: [
      'AI Agents',
      'Automation',
      'Conversational UX',
      'Customer Support'
    ]
  },
  {
    title: 'Trip & Road Planner: Triplix',
    description: 'Trip & Road Planner: Triplix is a project for trip planning, focused on itineraries, recommendations, and trip organization in one mobile flow. I kept the AI layer helpful without making the app feel heavy or overcomplicated.',
    imageFile: 'trip-road-planner-triplix.png',
    iosUrl: 'https://apps.apple.com/us/app/trip-road-planner-triplix/id6739223248',
    badge: 'UI/UX',
    rating: 5,
    developmentDate: '2025',
    categories: [
      'Mobile',
      'AI'
    ],
    tags: [
      'iOS',
      'Mobile App',
      'Travel Planning',
      'AI Assistant'
    ],
    stackTags: [
      'iOS',
      'Node.js',
      'MongoDB'
    ],
    detailTags: [
      'Travel',
      'Trip Planning',
      'AI Itineraries',
      'Expense Tracking'
    ]
  },
  {
    title: 'Steller: Travel & Trip Planner',
    description: 'Steller: Travel & Trip Planner is a project for trip planning, focused on itineraries, recommendations, and trip organization in one mobile flow. I kept the flow light, intuitive, and well suited to repeat use on mobile.',
    imageFile: 'steller-travel-trip-planner.png',
    iosUrl: 'https://apps.apple.com/gb/app/steller-travel-trip-planner/id785128002',
    badge: 'UI/UX',
    rating: 4.7,
    developmentDate: '2015',
    categories: [
      'Mobile'
    ],
    tags: [
      'iOS',
      'Mobile App',
      'Travel Planning',
      'Itinerary'
    ],
    stackTags: [
      'iOS',
      'Node.js',
      'MongoDB'
    ],
    detailTags: [
      'Travel',
      'Trip Planning',
      'Bookings',
      'Video Guides'
    ]
  },
  {
    title: 'Marketplace: Buy and Sell',
    description: 'For Marketplace: Buy and Sell, I prioritized search, filters, and trust-building flows for buyers and sellers within a project built for peer-to-peer commerce. I kept the flow light, intuitive, and well suited to repeat use on mobile.',
    imageFile: 'marketplace-buy-and-sell.png',
    iosUrl: 'https://apps.apple.com/gb/app/marketplace-buy-and-sell/id1212024479',
    badge: 'Marketplace',
    rating: 5,
    developmentDate: '2021',
    categories: [
      'Mobile',
      'E-commerce'
    ],
    tags: [
      'iOS',
      'Mobile App',
      'E-commerce',
      'Marketplace'
    ],
    stackTags: [
      'iOS',
      'Node.js',
      'MongoDB'
    ],
    detailTags: [
      'Marketplace',
      'Buy & Sell',
      'Local Commerce',
      'Classifieds'
    ]
  },
  {
    title: 'Rightmove: Property Search',
    description: 'Rightmove: Property Search brings together property search and listing discovery, map browsing, and fast paths to property inquiries. I kept the flow light, intuitive, and well suited to repeat use on mobile.',
    imageFile: 'rightmove-property-search.png',
    iosUrl: 'https://apps.apple.com/us/app/rightmove-property-search/id323822803',
    androidUrl: 'https://play.google.com/store/apps/details?id=com.rightmove.android',
    badge: 'UI/UX',
    rating: 5,
    developmentDate: '2015',
    categories: [
      'Mobile',
      'Real Estate'
    ],
    tags: [
      'iOS',
      'Mobile App',
      'Real Estate',
      'Property Search'
    ],
    stackTags: [
      'iOS',
      'Node.js',
      'MongoDB',
      'Android'
    ],
    detailTags: [
      'Property Search',
      'Real Estate',
      'Rentals',
      'Home Buying'
    ]
  },
  {
    title: 'Zoopla: Home Property Search UK',
    description: 'With Zoopla: Home Property Search UK, the main priority was listing discovery, map browsing, and fast paths to property inquiries for a product built around property search. I kept the flow light, intuitive, and well suited to repeat use on mobile.',
    imageFile: 'zoopla-home-property-search-uk.png',
    iosUrl: 'https://apps.apple.com/us/app/zoopla-home-property-search-uk/id380932800',
    androidUrl: 'https://play.google.com/store/apps/details?id=com.zoopla.activity',
    badge: 'UI/UX',
    rating: 5,
    developmentDate: '2015',
    categories: [
      'Mobile',
      'Real Estate'
    ],
    tags: [
      'iOS',
      'Mobile App',
      'Real Estate',
      'Property Search'
    ],
    stackTags: [
      'iOS',
      'Node.js',
      'MongoDB',
      'Android'
    ],
    detailTags: [
      'Property Search',
      'Real Estate',
      'UK Housing',
      'Market Data'
    ]
  },
  {
    title: 'Sports Tracker: Run Bike Hike',
    description: 'Sports Tracker: Run Bike Hike is a project for activity tracking, focused on GPS-backed activity logging, progress visibility, and habit-friendly UX. The app experience is built to feel fast, clear, and easy to use on the go.',
    imageFile: 'sports-tracker-run-bike-hike.png',
    iosUrl: 'https://apps.apple.com/gb/app/sports-tracker-run-bike-hike/id426684873',
    androidUrl: 'https://play.google.com/store/apps/details?id=com.stt.android',
    badge: 'HealthTech',
    rating: 5,
    developmentDate: '2015',
    categories: [
      'Mobile',
      'Health'
    ],
    tags: [
      'iOS',
      'Mobile App',
      'Fitness Tracking',
      'GPS'
    ],
    stackTags: [
      'iOS',
      'Node.js',
      'MongoDB',
      'Android'
    ],
    detailTags: [
      'Fitness Tracking',
      'Running',
      'Cycling',
      'Hiking'
    ]
  },
  {
    title: 'DeliveryApp: Courier Delivery',
    description: 'For DeliveryApp: Courier Delivery, I prioritized real-time tracking, operational clarity, and simpler fulfillment journeys within a project built for delivery logistics. The app experience is built to feel fast, clear, and easy to use on the go.',
    imageFile: 'deliveryapp-courier-delivery.png',
    iosUrl: 'https://apps.apple.com/gb/app/deliveryapp-courier-delivery/id1309637944',
    badge: 'Mobile App',
    rating: 5,
    developmentDate: '2019',
    categories: [
      'Mobile',
      'Business'
    ],
    tags: [
      'iOS',
      'Mobile App',
      'Delivery',
      'Logistics'
    ],
    stackTags: [
      'iOS',
      'Node.js',
      'MongoDB'
    ],
    detailTags: [
      'Courier Delivery',
      'On-demand Delivery',
      'Logistics'
    ]
  },
  {
    title: 'Swiftee: Instant Courier',
    description: 'Swiftee: Instant Courier brings together delivery logistics and real-time tracking, operational clarity, and simpler fulfillment journeys. The app experience is built to feel fast, clear, and easy to use on the go.',
    imageFile: 'swiftee-instant-courier.png',
    iosUrl: 'https://apps.apple.com/gb/app/swiftee-instant-courier/id1333513159',
    badge: 'Mobile App',
    rating: 5,
    developmentDate: '2015',
    categories: [
      'Mobile',
      'Business'
    ],
    tags: [
      'iOS',
      'Mobile App',
      'Delivery',
      'Instant Courier'
    ],
    stackTags: [
      'iOS',
      'Node.js',
      'MongoDB'
    ],
    detailTags: [
      'Courier Delivery',
      'Same-day Delivery',
      'Logistics'
    ]
  },
  {
    title: 'Snappy Shopper: Grocery Delivery',
    description: 'With Snappy Shopper: Grocery Delivery, the main priority was real-time tracking, operational clarity, and simpler fulfillment journeys for a product built around delivery logistics. The app experience is built to feel fast, clear, and easy to use on the go.',
    imageFile: 'snappy-shopper-grocery-delivery.png',
    iosUrl: 'https://apps.apple.com/gb/app/snappyshopper-grocery-delivery/id1089652370',
    badge: 'Mobile App',
    rating: 5,
    developmentDate: '2017',
    categories: [
      'Mobile',
      'E-commerce'
    ],
    tags: [
      'iOS',
      'Mobile App',
      'Grocery Delivery',
      'Food & Drink'
    ],
    stackTags: [
      'iOS',
      'Node.js',
      'MongoDB'
    ],
    detailTags: [
      'Grocery Delivery',
      'Convenience Retail',
      'Local Shopping'
    ]
  },
  {
    title: 'TradingVPS: VPS Hosting for Trading',
    description: 'With TradingVPS: VPS Hosting for Trading, the main priority was speed, uptime, and infrastructure built for latency-sensitive execution for a product built around low-latency trading infrastructure. The goal was to turn technical depth into a smoother product experience.',
    imageFile: 'tradingvps-vps-hosting-for-trading.png',
    href: 'https://tradingvps.io/',
    rating: 5,
    developmentDate: '2023',
    categories: [
      'Finance'
    ],
    tags: [
      'VPS Hosting',
      'Trading Infrastructure',
      'Low Latency',
      'Windows Server'
    ],
    stackTags: [
      'VPS Hosting',
      'Windows Server'
    ],
    detailTags: [
      'Trading Infrastructure',
      'Hosting',
      'Low Latency'
    ]
  },
  {
    title: 'TurboTrade: Trading Platform',
    description: 'TurboTrade: Trading Platform is a project for active trading, focused on fast data handling, execution visibility, and interfaces tuned for active traders. It is built to feel fast, credible, and approachable for end users.',
    imageFile: 'turbotrade-trading-platform.png',
    href: 'https://turbotrade.tech/',
    rating: 5,
    developmentDate: '2017',
    categories: [
      'Finance'
    ],
    tags: [
      'Trading Platform',
      'Financial Technology',
      'Real-time Trading',
      'Web Application'
    ],
    stackTags: [
      'Web Application',
      'Node.js',
      'PostgreSQL'
    ],
    detailTags: [
      'Trading',
      'Finance',
      'Execution'
    ]
  },
  {
    title: 'Spaace: Trading Platform',
    description: 'For Spaace: Trading Platform, I prioritized fast data handling, execution visibility, and interfaces tuned for active traders within a project built for active trading. It is built to feel fast, credible, and approachable for end users.',
    imageFile: 'spaace-trading-platform.png',
    href: 'https://spaace.io/',
    rating: 4.9,
    developmentDate: '2025',
    categories: [
      'Finance'
    ],
    tags: [
      'Trading Platform',
      'Financial Technology',
      'Trading Tools',
      'Web Application'
    ],
    stackTags: [
      'Web Application',
      'Node.js',
      'PostgreSQL'
    ],
    detailTags: [
      'Trading',
      'Finance',
      'Execution'
    ]
  },
  {
    title: 'TradoxVPS: VPS for Trading',
    description: 'TradoxVPS: VPS for Trading brings together low-latency trading infrastructure and speed, uptime, and infrastructure built for latency-sensitive execution. It is built to feel fast, credible, and approachable for end users.',
    imageFile: 'tradoxvps-vps-for-trading.png',
    href: 'https://tradoxvps.com/',
    rating: 5,
    developmentDate: '2017',
    categories: [
      'Finance'
    ],
    tags: [
      'VPS Hosting',
      'Trading Infrastructure',
      'Low Latency',
      'Trading Servers'
    ],
    stackTags: [
      'VPS Hosting'
    ],
    detailTags: [
      'Trading Infrastructure',
      'Hosting',
      'Low Latency'
    ]
  },
  {
    title: 'Solana Sniper Bot',
    description: 'Solana Sniper Bot is a project for high-speed Solana execution, focused on wallet-connected flows, smart-contract interactions, and a cleaner Web3 user journey. I prioritized speed and reliability without turning the workflow into a black box.',
    imageFile: 'solana-sniper-bot.png',
    badge: 'Web3',
    rating: 5,
    developmentDate: '2016',
    categories: [
      'Automation',
      'Finance'
    ],
    tags: [
      'Automation',
      'Solana',
      'Trading Bot',
      'Sniper Bot',
      'Web3',
      'Blockchain'
    ],
    stackTags: [
      'Solana',
      'Web3'
    ],
    detailTags: [
      'Blockchain',
      'Web3',
      'On-chain UX',
      'Wallets',
      'Private workflow'
    ],
    overview: 'Internal workflow example prepared for portfolio presentation without a public live URL.',
    contribution: 'Built as a reusable automation concept showing orchestration logic, system flows, and production-minded backend thinking.'
  },
  {
    title: 'Arbitrage Bot',
    description: 'For Arbitrage Bot, I prioritized wallet-connected flows, smart-contract interactions, and a cleaner Web3 user journey within a project built for DEX arbitrage. I prioritized speed and reliability without turning the workflow into a black box.',
    imageFile: 'arbitrage-bot.png',
    badge: 'Web3',
    rating: 5,
    developmentDate: '2016',
    categories: [
      'Automation',
      'Finance'
    ],
    tags: [
      'Automation',
      'Arbitrage Trading',
      'Trading Bot',
      'Solana',
      'DEX Arbitrage',
      'Blockchain'
    ],
    stackTags: [
      'Solana'
    ],
    detailTags: [
      'Blockchain',
      'Web3',
      'On-chain UX',
      'Wallets',
      'Private workflow'
    ],
    overview: 'Internal workflow example prepared for portfolio presentation without a public live URL.',
    contribution: 'Built as a reusable automation concept showing orchestration logic, system flows, and production-minded backend thinking.'
  },
  {
    title: 'Nordic Rooms: Scandinavian Homewares',
    description: 'Nordic Rooms: Scandinavian Homewares is a project for homewares, focused on merchandising, mobile shopping, and a checkout experience with less friction. I shaped the store to support product discovery, trust, and smoother conversions.',
    imageFile: 'nordicrooms-shop.png',
    href: 'https://www.nordicrooms.com.au/',
    badge: 'Branding',
    rating: 5,
    developmentDate: '2020',
    categories: [
      'E-commerce'
    ],
    tags: [
      'Shopify',
      'E-commerce',
      'Homewares',
      'nordicrooms'
    ],
    stackTags: [
      'Shopify'
    ],
    detailTags: [
      'DTC',
      'Online Store',
      'Conversion-Focused'
    ]
  },
  {
    title: 'Shark Eyes Global: Swimming Gear & B2B Platform',
    description: 'For Shark Eyes Global: Swimming Gear & B2B Platform, I prioritized merchandising, mobile shopping, and a checkout experience with less friction within a project built for swimming gear. I shaped the store to support product discovery, trust, and smoother conversions.',
    imageFile: 'sharkeyes-shop.png',
    href: 'https://www.sharkeyesglobal.com/',
    badge: 'B2B',
    rating: 5,
    developmentDate: '2020',
    categories: [
      'E-commerce'
    ],
    tags: [
      'Vue.js',
      'React',
      'Shopify',
      'Swimming Gear',
      'B2B'
    ],
    stackTags: [
      'Vue.js',
      'React',
      'Shopify'
    ],
    detailTags: [
      'DTC',
      'Online Store',
      'Conversion-Focused'
    ]
  },
  {
    title: 'Topify Store: Canadian Online Retail',
    description: 'Topify Store: Canadian Online Retail brings together online retail and merchandising, mobile shopping, and a checkout experience with less friction. I shaped the store to support product discovery, trust, and smoother conversions.',
    imageFile: 'topifystore-shop.png',
    href: 'https://topifystore.ca/',
    badge: 'Branding',
    rating: 5,
    developmentDate: '2018',
    categories: [
      'E-commerce'
    ],
    tags: [
      'Shopify',
      'E-commerce',
      'Online Retail',
      'topifystore'
    ],
    stackTags: [
      'Shopify'
    ],
    detailTags: [
      'DTC',
      'Online Store',
      'Conversion-Focused'
    ]
  },
  {
    title: 'RSChrono: Precision Timepieces & Accessories',
    description: 'RSChrono: Precision Timepieces & Accessories is a project for premium watches, focused on merchandising, mobile shopping, and a checkout experience with less friction. The storefront is designed to balance brand presentation with a faster path to purchase.',
    imageFile: 'rschrono-shop.png',
    href: 'https://www.rschrono.com/',
    badge: 'Branding',
    rating: 5,
    developmentDate: '2021',
    categories: [
      'E-commerce'
    ],
    tags: [
      'Shopify',
      'E‑commerce',
      'Watches',
      'Accessories',
      'rschrono'
    ],
    stackTags: [
      'Shopify'
    ],
    detailTags: [
      'DTC',
      'Online Store',
      'Conversion-Focused'
    ]
  },
  {
    title: 'Ultima Peak: Adventure & Travel',
    description: 'For Ultima Peak: Adventure & Travel, I prioritized merchandising, mobile shopping, and a checkout experience with less friction within a project built for adventure travel. The storefront is designed to balance brand presentation with a faster path to purchase.',
    imageFile: 'ultimapeak-travel.png',
    href: 'https://ultimapeak.com/',
    badge: 'UI/UX',
    rating: 5,
    developmentDate: '2024',
    categories: [
      'E-commerce'
    ],
    tags: [
      'Shopify',
      'E-commerce',
      'Adventure',
      'UltimaPeak',
      'Payment',
      'SEO'
    ],
    stackTags: [
      'Shopify'
    ],
    detailTags: [
      'Travel',
      'Planning',
      'Bookings'
    ]
  },
  {
    title: "9Teen Boutique: Women's Fashion",
    description: "9Teen Boutique: Women's Fashion brings together women's fashion and merchandising, mobile shopping, and a checkout experience with less friction. The storefront is designed to balance brand presentation with a faster path to purchase.",
    imageFile: '9teenboutique-shop.png',
    href: 'https://9teenboutique.com/',
    badge: 'Branding',
    rating: 5,
    developmentDate: '2025',
    categories: [
      'E-commerce'
    ],
    tags: [
      'Shopify',
      'E-commerce',
      "Women's Fashion",
      'Amazon Web services',
      'Shop Pay',
      'Apple Pay',
      'Conversion Bear theme'
    ],
    stackTags: [
      'Shopify'
    ],
    detailTags: [
      'DTC',
      'Online Store',
      'Conversion-Focused'
    ]
  },
  {
    title: "Shop Ambiance: Women's Fashion Boutique",
    description: "With Shop Ambiance: Women's Fashion Boutique, the main priority was merchandising, mobile shopping, and a checkout experience with less friction for a product built around women's fashion. The storefront is designed to balance brand presentation with a faster path to purchase.",
    imageFile: 'shopambiance-shop.png',
    href: 'https://www.shopambiance.com/',
    badge: 'Branding',
    rating: 5,
    developmentDate: '2021',
    categories: [
      'E-commerce'
    ],
    tags: [
      'Shopify',
      'E-commerce',
      "Women's Fashion",
      'shopambiance'
    ],
    stackTags: [
      'Shopify'
    ],
    detailTags: [
      'DTC',
      'Online Store',
      'Conversion-Focused'
    ]
  },
  {
    title: 'Knee Brace Australia: Ergonomic Knee Braces',
    description: 'Knee Brace Australia: Ergonomic Knee Braces is a project for orthopedic support products, focused on merchandising, mobile shopping, and a checkout experience with less friction. The result is a shopping journey that feels more polished from landing page to checkout.',
    imageFile: 'kneebrace-shop.png',
    href: 'https://kneebraceaustralia.com.au/',
    badge: 'Branding',
    rating: 5,
    developmentDate: '2017',
    categories: [
      'E-commerce'
    ],
    tags: [
      'Shopify',
      'E-commerce',
      'kneebraceaustralia',
      'Health',
      'Wellness'
    ],
    stackTags: [
      'Shopify'
    ],
    detailTags: [
      'DTC',
      'Online Store',
      'Conversion-Focused'
    ]
  },
  {
    title: 'Fragrance.one: Premium Fragrances',
    description: 'For Fragrance.one: Premium Fragrances, I prioritized merchandising, mobile shopping, and a checkout experience with less friction within a project built for premium fragrances. The result is a shopping journey that feels more polished from landing page to checkout.',
    imageFile: 'fragranceone-shop.png',
    href: 'https://www.fragrance.one/',
    badge: 'Branding',
    rating: 5,
    developmentDate: '2021',
    categories: [
      'E-commerce'
    ],
    tags: [
      'Shopify',
      'E-commerce',
      'Premium Fragrances',
      'fragrance'
    ],
    stackTags: [
      'Shopify'
    ],
    detailTags: [
      'DTC',
      'Online Store',
      'Conversion-Focused'
    ]
  },
  {
    title: 'Gymshark: Fitness Apparel & Accessories',
    description: 'Gymshark: Fitness Apparel & Accessories brings together fitness apparel and merchandising, mobile shopping, and a checkout experience with less friction. The result is a shopping journey that feels more polished from landing page to checkout.',
    imageFile: 'gymshark-shop.png',
    href: 'https://www.gymshark.com/',
    badge: 'SEO',
    rating: 5,
    developmentDate: '2015',
    categories: [
      'E-commerce'
    ],
    tags: [
      'Shopify',
      'E-commerce',
      'Fitness Apparel & Accessories',
      'gymshark'
    ],
    stackTags: [
      'Shopify'
    ],
    detailTags: [
      'Fitness',
      'Tracking',
      'Outdoor Sports'
    ]
  },
  {
    title: 'Ruggable: Washable Rugs',
    description: 'With Ruggable: Washable Rugs, the main priority was merchandising, mobile shopping, and a checkout experience with less friction for a product built around home decor. The result is a shopping journey that feels more polished from landing page to checkout.',
    imageFile: 'ruggable-washable-rugs.png',
    href: 'https://ruggable.com/',
    badge: 'SEO',
    rating: 5,
    developmentDate: '2015',
    categories: [
      'E-commerce'
    ],
    tags: [
      'Shopify',
      'E-commerce',
      'Home Decor',
      'Washable Rugs'
    ],
    stackTags: [
      'Shopify'
    ],
    detailTags: [
      'DTC',
      'Online Store',
      'Conversion-Focused'
    ]
  },
  {
    title: 'Tiny Organics: Organic Baby Food',
    description: 'Tiny Organics: Organic Baby Food is a project for baby nutrition, focused on merchandising, mobile shopping, and a checkout experience with less friction. It is built to improve browsing, mobile performance, and buying confidence.',
    imageFile: 'tiny-organics-organic-baby-food.png',
    href: 'https://www.tinyorganics.com/',
    badge: 'Branding',
    rating: 5,
    developmentDate: '2018',
    categories: [
      'E-commerce'
    ],
    tags: [
      'Shopify',
      'E-commerce',
      'Organic Food',
      'Baby Products'
    ],
    stackTags: [
      'Shopify'
    ],
    detailTags: [
      'DTC',
      'Online Store',
      'Conversion-Focused'
    ]
  },
  {
    title: 'Cheekbone Beauty: Indigenous Beauty Brand',
    description: 'For Cheekbone Beauty: Indigenous Beauty Brand, I prioritized merchandising, mobile shopping, and a checkout experience with less friction within a project built for beauty products. It is built to improve browsing, mobile performance, and buying confidence.',
    imageFile: 'cheekbone-beauty-indigenous-beauty-brand.png',
    href: 'https://www.cheekbonebeauty.com/',
    badge: 'Branding',
    rating: 5,
    developmentDate: '2016',
    categories: [
      'E-commerce'
    ],
    tags: [
      'Shopify',
      'E-commerce',
      'Beauty Products',
      'Cosmetics'
    ],
    stackTags: [
      'Shopify'
    ],
    detailTags: [
      'DTC',
      'Online Store',
      'Conversion-Focused'
    ]
  },
  {
    title: 'Pip Snacks: Premium Snacks',
    description: 'Pip Snacks: Premium Snacks brings together snack products and merchandising, mobile shopping, and a checkout experience with less friction. It is built to improve browsing, mobile performance, and buying confidence.',
    imageFile: 'pip-snacks-premium-snacks.png',
    href: 'https://www.pipsnacks.com/',
    badge: 'Branding',
    rating: 5,
    developmentDate: '2015',
    categories: [
      'E-commerce'
    ],
    tags: [
      'Shopify',
      'E-commerce',
      'Food & Beverage',
      'Snacks'
    ],
    stackTags: [
      'Shopify'
    ],
    detailTags: [
      'DTC',
      'Online Store',
      'Conversion-Focused'
    ]
  },
  {
    title: 'Houseplant: Cannabis Lifestyle Brand',
    description: 'With Houseplant: Cannabis Lifestyle Brand, the main priority was merchandising, mobile shopping, and a checkout experience with less friction for a product built around lifestyle products. It is built to improve browsing, mobile performance, and buying confidence.',
    imageFile: 'houseplant-cannabis-lifestyle-brand.png',
    href: 'https://www.houseplant.com/',
    badge: 'Branding',
    rating: 5,
    developmentDate: '2019',
    categories: [
      'E-commerce'
    ],
    tags: [
      'Shopify',
      'E-commerce',
      'Lifestyle Brand',
      'Cannabis'
    ],
    stackTags: [
      'Shopify'
    ],
    detailTags: [
      'DTC',
      'Online Store',
      'Conversion-Focused'
    ]
  },
  {
    title: 'Luxy Hair: Hair Extensions',
    description: 'Luxy Hair: Hair Extensions is a project for beauty products, focused on merchandising, mobile shopping, and a checkout experience with less friction. I shaped the store to support product discovery, trust, and smoother conversions.',
    imageFile: 'luxy-hair-hair-extensions.png',
    href: 'https://www.luxyhair.com/',
    badge: 'Branding',
    rating: 4.8,
    developmentDate: '2015',
    categories: [
      'E-commerce'
    ],
    tags: [
      'Shopify',
      'E-commerce',
      'Beauty Products',
      'Hair Extensions'
    ],
    stackTags: [
      'Shopify'
    ],
    detailTags: [
      'DTC',
      'Online Store',
      'Conversion-Focused'
    ]
  },
  {
    title: 'E-commerce Order Processing Automation',
    description: 'E-commerce Order Processing Automation is a project for order operations, focused on order intake, fulfillment handoffs, and fewer delays between customer action and back-office processing. It helps teams move faster by turning repetitive decisions into structured workflows.',
    imageFile: 'e-commerce-order-processing-automation.png',
    badge: 'Automation',
    rating: 5,
    developmentDate: '2016',
    categories: [
      'AI',
      'Automation'
    ],
    tags: [
      'AI Development',
      'Automation',
      'make.com',
      'API Integration',
      'Webhooks',
      'Data Transformation'
    ],
    stackTags: [
      'Make',
      'Webhooks'
    ],
    detailTags: [
      'AI Product',
      'Automation',
      'Conversational UX',
      'Workflow Automation',
      'Private workflow'
    ],
    overview: 'Internal workflow example prepared for portfolio presentation without a public live URL.',
    contribution: 'Built as a reusable automation concept showing orchestration logic, system flows, and production-minded backend thinking.'
  },
  {
    title: 'Customer Support Ticket Routing System',
    description: 'For Customer Support Ticket Routing System, I prioritized ticket classification, routing logic, and shorter response times for support teams within a project built for support triage. It helps teams move faster by turning repetitive decisions into structured workflows.',
    imageFile: 'customer-support-ticket-routing-system.png',
    badge: 'Automation',
    rating: 5,
    developmentDate: '2016',
    categories: [
      'AI',
      'Automation'
    ],
    tags: [
      'AI Development',
      'Automation',
      'n8n',
      'Workflow Automation',
      'Conditional Logic',
      'Email Integration'
    ],
    stackTags: [
      'n8n'
    ],
    detailTags: [
      'AI Product',
      'Automation',
      'Conversational UX',
      'Workflow Automation',
      'Private workflow'
    ],
    overview: 'Internal workflow example prepared for portfolio presentation without a public live URL.',
    contribution: 'Built as a reusable automation concept showing orchestration logic, system flows, and production-minded backend thinking.'
  },
  {
    title: 'Social Media Content Scheduler',
    description: 'Social Media Content Scheduler is a project for content publishing, focused on planning, scheduling, and consistent publishing across connected channels. The workflow reduces manual effort and makes handoffs between systems more dependable.',
    imageFile: 'social-media-content-scheduler.png',
    rating: 5,
    developmentDate: '2016',
    categories: [
      'Automation'
    ],
    tags: [
      'Automation',
      'make.com',
      'Social Media API',
      'Content Management',
      'Scheduling'
    ],
    stackTags: [
      'Make'
    ],
    detailTags: [
      'Automation',
      'Workflow Automation',
      'Integrations',
      'Private workflow'
    ],
    overview: 'Internal workflow example prepared for portfolio presentation without a public live URL.',
    contribution: 'Built as a reusable automation concept showing orchestration logic, system flows, and production-minded backend thinking.'
  },
  {
    title: 'Lead Generation & CRM Sync',
    description: 'For Lead Generation & CRM Sync, I prioritized capture forms, lead scoring, and reliable handoffs into the CRM within a project built for lead capture and CRM syncing. The workflow reduces manual effort and makes handoffs between systems more dependable.',
    imageFile: 'lead-generation-crm-sync.png',
    rating: 5,
    developmentDate: '2016',
    categories: [
      'Automation'
    ],
    tags: [
      'Automation',
      'n8n',
      'CRM Integration',
      'Lead Scoring',
      'Data Enrichment'
    ],
    stackTags: [
      'n8n'
    ],
    detailTags: [
      'Automation',
      'Workflow Automation',
      'Integrations',
      'Private workflow'
    ],
    overview: 'Internal workflow example prepared for portfolio presentation without a public live URL.',
    contribution: 'Built as a reusable automation concept showing orchestration logic, system flows, and production-minded backend thinking.'
  },
  {
    title: 'Invoice & Payment Processing Automation',
    description: 'Invoice & Payment Processing Automation brings together billing operations and invoice creation, payment updates, and cleaner accounting handoffs. The workflow reduces manual effort and makes handoffs between systems more dependable.',
    imageFile: 'invoice-payment-processing-automation.png',
    rating: 5,
    developmentDate: '2016',
    categories: [
      'Automation'
    ],
    tags: [
      'make.com',
      'Payment Gateway',
      'Accounting Software',
      'Invoice Generation'
    ],
    stackTags: [
      'Make'
    ],
    detailTags: [
      'Crypto Payments',
      'Fintech',
      'Transactions',
      'Private workflow'
    ],
    overview: 'Internal workflow example prepared for portfolio presentation without a public live URL.',
    contribution: 'Built as a reusable automation concept showing orchestration logic, system flows, and production-minded backend thinking.'
  },
  {
    title: 'Data Migration & ETL Pipeline',
    description: 'With Data Migration & ETL Pipeline, the main priority was data mapping, transformation rules, and dependable movement between systems for a product built around data migration. The workflow reduces manual effort and makes handoffs between systems more dependable.',
    imageFile: 'data-migration-etl-pipeline.png',
    rating: 5,
    developmentDate: '2016',
    categories: [
      'Automation'
    ],
    tags: [
      'n8n',
      'ETL',
      'Data Pipeline',
      'Database Integration'
    ],
    stackTags: [
      'n8n'
    ],
    detailTags: [
      'Automation',
      'Workflow Automation',
      'Integrations',
      'Private workflow'
    ],
    overview: 'Internal workflow example prepared for portfolio presentation without a public live URL.',
    contribution: 'Built as a reusable automation concept showing orchestration logic, system flows, and production-minded backend thinking.'
  },
  {
    title: 'Email Marketing Campaign Automation',
    description: 'Email Marketing Campaign Automation is a project for campaign delivery, focused on segmentation, trigger-based sends, and measurable campaign execution. I built it to remove repetitive work while keeping the process visible and traceable.',
    imageFile: 'email-marketing-campaign-automation.png',
    rating: 5,
    developmentDate: '2016',
    categories: [
      'Automation'
    ],
    tags: [
      'make.com',
      'Email Marketing',
      'Segmentation',
      'A/B Testing'
    ],
    stackTags: [
      'Make'
    ],
    detailTags: [
      'Delivery',
      'Logistics',
      'Mobile',
      'Live Streaming',
      'Private workflow'
    ],
    overview: 'Internal workflow example prepared for portfolio presentation without a public live URL.',
    contribution: 'Built as a reusable automation concept showing orchestration logic, system flows, and production-minded backend thinking.'
  },
  {
    title: 'Inventory Management & Reordering System',
    description: 'For Inventory Management & Reordering System, I prioritized stock visibility, reorder triggers, and fewer avoidable supply gaps within a project built for inventory control. I built it to remove repetitive work while keeping the process visible and traceable.',
    imageFile: 'inventory-management-reordering-system.png',
    badge: 'Dashboard',
    rating: 5,
    developmentDate: '2016',
    categories: [
      'Automation'
    ],
    tags: [
      'n8n',
      'Inventory Management',
      'Supply Chain',
      'Alert System'
    ],
    stackTags: [
      'n8n'
    ],
    detailTags: [
      'Automation',
      'Workflow Automation',
      'Integrations',
      'Private workflow'
    ],
    overview: 'Internal workflow example prepared for portfolio presentation without a public live URL.',
    contribution: 'Built as a reusable automation concept showing orchestration logic, system flows, and production-minded backend thinking.'
  },
  {
    title: 'HR Onboarding & Employee Management',
    description: 'With HR Onboarding & Employee Management, the main priority was task sequencing, document collection, and smoother handoffs across HR steps for a product built around employee onboarding. I built it to remove repetitive work while keeping the process visible and traceable.',
    imageFile: 'hr-onboarding-employee-management.png',
    rating: 4.7,
    developmentDate: '2016',
    categories: [
      'Automation'
    ],
    tags: [
      'n8n',
      'HR Automation',
      'Employee Onboarding',
      'Task Management'
    ],
    stackTags: [
      'n8n'
    ],
    detailTags: [
      'Automation',
      'Workflow Automation',
      'Integrations',
      'Private workflow'
    ],
    overview: 'Internal workflow example prepared for portfolio presentation without a public live URL.',
    contribution: 'Built as a reusable automation concept showing orchestration logic, system flows, and production-minded backend thinking.'
  },
  {
    title: 'API Monitoring & Alert System',
    description: 'API Monitoring & Alert System is a project for API reliability, focused on status checks, error detection, and actionable alerts before issues escalate. The result is a more efficient operation with fewer avoidable bottlenecks.',
    imageFile: 'api-monitoring-alert-system.png',
    badge: 'Dashboard',
    rating: 5,
    developmentDate: '2016',
    categories: [
      'Automation'
    ],
    tags: [
      'make.com',
      'API Monitoring',
      'Error Tracking',
      'Notification System'
    ],
    stackTags: [
      'Make'
    ],
    detailTags: [
      'Automation',
      'Workflow Automation',
      'Integrations',
      'Private workflow'
    ],
    overview: 'Internal workflow example prepared for portfolio presentation without a public live URL.',
    contribution: 'Built as a reusable automation concept showing orchestration logic, system flows, and production-minded backend thinking.'
  },
  {
    title: 'NextCare Health Platform',
    description: 'A UAE-based health insurance and healthcare platform optimized for claims, appointments, and telehealth services.',
    imageFile: 'nextcare-health-platform.png',
    href: 'https://www.nextcarehealth.com/',
    badge: 'HealthTech',
    rating: 5,
    developmentDate: '2020',
    categories: [
      'Health',
      'Business'
    ],
    tags: [
      'WordPress',
      'PHP',
      'MySQL',
      'JavaScript',
      'jQuery',
      'FancyBox',
      'Swiper',
      'Contact Form 7',
      'Polylang',
      'Yoast SEO',
      'Verloop Chat',
      'Google Analytics (GA4)',
    ],
    stackTags: [
      'WordPress',
      'PHP',
      'MySQL',
      'JavaScript'
    ],
    detailTags: [
      'Healthcare',
      'Patient Experience',
      'Wellness'
    ]
  },
  {
    title: 'VendiBean: Smart Coffee Platform',
    description: 'For VendiBean: Smart Coffee Platform, I prioritized merchandising, mobile shopping, and a checkout experience with less friction within a project built for smart coffee ordering. I shaped the store to support product discovery, trust, and smoother conversions.',
    imageFile: 'vendibean-smart-coffee.png',
    href: 'https://www.vendibean.com/',
    badge: 'UI/UX',
    rating: 5,
    developmentDate: '2023',
    categories: [
      'E-commerce'
    ],
    tags: [
      'React',
      'Interactive UI',
      'Smart Coffee',
      'Real-time Management'
    ],
    stackTags: [
      'React',
      'Node.js',
      'MongoDB'
    ],
    detailTags: [
      'DTC',
      'Online Store',
      'Conversion-Focused'
    ]
  },
  {
    title: 'Energym: Smart Fitness & Clean Energy',
    description: 'Energym: Smart Fitness & Clean Energy brings together fitness and clean-energy products and merchandising, mobile shopping, and a checkout experience with less friction. I shaped the store to support product discovery, trust, and smoother conversions.',
    imageFile: 'energym-smart-fitness.png',
    href: 'https://energym.io/',
    badge: 'SEO',
    rating: 5,
    developmentDate: '2023',
    categories: [
      'E-commerce'
    ],
    tags: [
      'E-commerce',
      'Shopify',
      'Sports',
      'Clean Energy',
      'paypal'
    ],
    stackTags: [
      'Shopify',
      'PayPal'
    ],
    detailTags: [
      'Fitness',
      'Tracking',
      'Outdoor Sports'
    ]
  },
  {
    title: 'Jontom: Fashion & Apparel',
    description: 'With Jontom: Fashion & Apparel, the main priority was merchandising, mobile shopping, and a checkout experience with less friction for a product built around fashion retail. I shaped the store to support product discovery, trust, and smoother conversions.',
    imageFile: 'jontom-fashion-apparel.png',
    href: 'https://jontom.co.uk/new/',
    badge: 'UI/UX',
    rating: 5,
    developmentDate: '2019',
    categories: [
      'E-commerce'
    ],
    tags: [
      'Wordpress',
      'WooCommerce',
      'React',
      'E-commerce',
      'Elementor',
      'LiteSpeed',
      'Fashion',
      'Apparel'
    ],
    stackTags: [
      'WordPress',
      'WooCommerce',
      'React',
      'Elementor',
      'LiteSpeed'
    ],
    detailTags: [
      'DTC',
      'Online Store',
      'Conversion-Focused'
    ]
  },
  {
    title: '8Hearts: Luxury Diamond Jewelry',
    description: '8Hearts: Luxury Diamond Jewelry is a project for fine jewelry, focused on merchandising, mobile shopping, and a checkout experience with less friction. The storefront is designed to balance brand presentation with a faster path to purchase.',
    imageFile: '8hearts-luxury-jewelry.png',
    href: 'https://8hearts.com/',
    badge: 'Branding',
    rating: 5,
    developmentDate: '2022',
    categories: [
      'E-commerce'
    ],
    tags: [
      'Wordpress',
      'E-commerce',
      'Luxury Jewelry',
      'Diamonds',
      'LiteSpeed',
      'Yoast SEO',
      'Hostinger',
      'Divi',
      'Yoast SEO',
      'Site Kit',
      'TablePress'
    ],
    stackTags: [
      'WordPress',
      'Woocommerce'
    ],
    detailTags: [
      'DTC',
      'Online Store',
      'Conversion-Focused'
    ]
  },
  {
    title: 'Gorilla Competitions: Prize Draw Platform',
    description: 'For Gorilla Competitions: Prize Draw Platform, I prioritized merchandising, mobile shopping, and a checkout experience with less friction within a project built for crypto gaming. The storefront is designed to balance brand presentation with a faster path to purchase.',
    imageFile: 'gorilla-prize-draw.png',
    href: 'https://www.gorillacompetitions.co.uk/',
    badge: 'Fintech',
    rating: 5,
    developmentDate: '2021',
    categories: [
      'E-commerce'
    ],
    tags: [
      'Vue.js',
      'Nuxt.js',
      'Tailwind CSS',
      'Betting',
      'Game',
      'Prize Draws',
      'E-commerce'
    ],
    stackTags: [
      'Vue.js',
      'Node.js',
      'MongoDB',
      'Nuxt.js',
      'Tailwind CSS'
    ],
    detailTags: [
      'Crypto Payments',
      'Fintech',
      'Transactions'
    ]
  },
  {
    title: 'HeraldLenders: Financial Services Platform',
    description: 'With HeraldLenders: Financial Services Platform, the main priority was performance, clarity, and a smoother end-to-end user experience for a product built around digital lending. It is built to feel fast, credible, and approachable for end users.',
    imageFile: 'heraldlenders-finance.png',
    href: 'https://heraldlenders.com/',
    badge: 'Fintech',
    rating: 5,
    developmentDate: '2024',
    categories: [
      'Finance'
    ],
    tags: [
      'React',
      'Tailwind CSS',
      'Financial Services',
      'Loan Platform',
      'Interactive UI'
    ],
    stackTags: [
      'React',
      'Node.js',
      'PostgreSQL',
      'Tailwind CSS'
    ],
    detailTags: [
      'Fintech',
      'Financial Services',
      'Transactions'
    ]
  },
  {
    title: 'GAIL: AI Leadership Network',
    description: 'GAIL: AI Leadership Network is a project for AI leadership networking, focused on message clarity, stronger credibility, and smoother paths to inquiry. I treated it as a lead-generation tool, not just a brochure site.',
    imageFile: 'gail-ai-network.png',
    href: 'https://www.gailnetwork.com/',
    badge: 'Branding',
    rating: 5,
    developmentDate: '2020',
    categories: [
      'Business'
    ],
    tags: [
      'React',
      'AI Platform',
      'Community',
      'Leadership Network'
    ],
    stackTags: [
      'React',
      'Node.js',
      'MongoDB'
    ],
    detailTags: [
      'Marketing Site',
      'Lead Generation',
      'Service Business'
    ]
  },
  {
    title: 'D2 Trading',
    description: 'D2 Trading is a project for a bold company presence, focused on performance, clarity, and a smoother end-to-end user experience. I used React, Next.js, and TailwindCSS to make complex financial flows feel clearer and more trustworthy.',
    imageFile: 'd2trading.png',
    href: 'https://www.d2trading.com/',
    badge: 'Fintech',
    rating: 4.9,
    developmentDate: '2017',
    categories: [
      'Finance'
    ],
    tags: [
      'React',
      'Next.js',
      'Tailwind CSS',
      'Fashion Retail',
      'Authentication'
    ],
    stackTags: [
      'Next.js',
      'Node.js',
      'PostgreSQL',
      'React',
      'Tailwind CSS'
    ],
    detailTags: [
      'Fintech',
      'Financial Services',
      'Transactions'
    ]
  },
  {
    title: 'Kunal Jewels',
    description: 'Kunal Jewels brings together online retail and merchandising, mobile shopping, and a checkout experience with less friction. The storefront is designed to balance brand presentation with a faster path to purchase.',
    imageFile: 'kunaljewels.png',
    href: 'https://kunaljewels.com/',
    badge: 'Branding',
    rating: 5,
    developmentDate: '2016',
    categories: [
      'E-commerce'
    ],
    tags: [
      'WooCommerce',
      'UI/UX',
      'Luxury Shopify',
      'Beauty'
    ],
    stackTags: [
      'WooCommerce'
    ],
    detailTags: [
      'DTC',
      'Online Store',
      'Conversion-Focused'
    ]
  },
  {
    title: 'Shark Eyes',
    description: 'With Shark Eyes, the main priority was merchandising, mobile shopping, and a checkout experience with less friction for a product built around online retail. The storefront is designed to balance brand presentation with a faster path to purchase.',
    imageFile: 'sharkeyes-shop.png',
    href: 'https://www.sharkeyes.com.au/',
    badge: 'AI',
    rating: 5,
    developmentDate: '2019',
    categories: [
      'E-commerce',
      'AI'
    ],
    tags: [
      'Shopify',
      'Ai',
      'Traffic',
      'UI/UX',
      'Live Chat'
    ],
    stackTags: [
      'Shopify'
    ],
    detailTags: [
      'DTC',
      'Online Store',
      'Conversion-Focused',
      'AI Product'
    ]
  },
  {
    title: 'The Things Between',
    description: 'The Things Between is a project for fashion retail, focused on merchandising, mobile shopping, and a checkout experience with less friction. The result is a shopping journey that feels more polished from landing page to checkout.',
    imageFile: 'thingsbetween-shop.png',
    href: 'https://thethingsbetween.com/',
    badge: 'Branding',
    rating: 5,
    developmentDate: '2024',
    categories: [
      'E-commerce'
    ],
    tags: [
      'Shopify',
      'Fashion Retail'
    ],
    stackTags: [
      'Shopify'
    ],
    detailTags: [
      'DTC',
      'Online Store',
      'Conversion-Focused'
    ]
  },
  {
    title: 'Worx',
    description: 'For Worx, I prioritized merchandising, mobile shopping, and a checkout experience with less friction within a project built for online retail. The result is a shopping journey that feels more polished from landing page to checkout.',
    imageFile: 'worx.png',
    href: 'https://www.worx.com',
    badge: 'Branding',
    rating: 5,
    developmentDate: '2024',
    categories: [
      'E-commerce'
    ],
    tags: [
      'Magento',
      'Design',
      'Eco Brand',
      'Garden Tools',
      'Shop'
    ],
    stackTags: [
      'Magento'
    ],
    detailTags: [
      'DTC',
      'Online Store',
      'Conversion-Focused'
    ]
  },
  {
    title: '8Elements Technologies',
    description: 'For 8Elements Technologies, I prioritized service clarity, credibility signals, and easier paths for inbound inquiries within a project built for technology services. I treated it as a lead-generation tool, not just a brochure site.',
    imageFile: '8elementstech.png',
    href: 'https://8elementstech.com/',
    rating: 5,
    developmentDate: '2017',
    categories: [
      'Business'
    ],
    tags: [
      'WooCommerce'
    ],
    stackTags: [
      'WooCommerce'
    ],
    detailTags: [
      'Marketing Site',
      'Lead Generation',
      'Service Business'
    ]
  },
  {
    title: 'Comfort Funhouse',
    description: 'Comfort Funhouse brings together map-based workflows and message clarity, stronger credibility, and smoother paths to inquiry. I treated it as a lead-generation tool, not just a brochure site.',
    imageFile: 'comfortfunhouse.png',
    href: 'https://comfortfunhouse.com/',
    rating: 5,
    developmentDate: '2019',
    categories: [
      'Business'
    ],
    tags: [
      'WordPress',
      'Google Maps',
      'Hostinger CDN',
      'Hello Elementor',
      'Elememtor Plugin'
    ],
    stackTags: [
      'WordPress'
    ],
    detailTags: [
      'Marketing Site',
      'Lead Generation',
      'Service Business'
    ]
  },
  {
    title: 'Endorse Learning',
    description: 'With Endorse Learning, the main priority was structured content, learner-friendly navigation, and stronger conversion into action for a product built around education. I treated it as a lead-generation tool, not just a brochure site.',
    imageFile: 'endorselearning.png',
    href: 'https://endorselearning.co.uk/',
    badge: 'UI/UX',
    rating: 5,
    developmentDate: '2021',
    categories: [
      'Business'
    ],
    tags: [
      'React',
      'Bootstrap',
      'UI/UX',
      'Education'
    ],
    stackTags: [
      'React',
      'Node.js',
      'MongoDB',
      'Bootstrap'
    ],
    detailTags: [
      'Marketing Site',
      'Lead Generation',
      'Service Business'
    ]
  },
  {
    title: 'Euro Park Hotel Bursa',
    description: 'Euro Park Hotel Bursa is a project for hospitality, focused on clear booking journeys, trust signals, and a polished presentation of the property. The structure is designed to communicate value quickly and move visitors toward inquiry.',
    imageFile: 'europarkhotelbursa.png',
    href: 'https://www.europarkhotelbursa.com/',
    badge: 'UI/UX',
    rating: 5,
    developmentDate: '2016',
    categories: [
      'Business'
    ],
    tags: [
      'UI/UX',
      'WordPress',
      'Animation',
      'Google Maps',
      'Icon'
    ],
    stackTags: [
      'WordPress'
    ],
    detailTags: [
      'Property',
      'Real Estate',
      'Lead Capture'
    ]
  },
  {
    title: 'High Ticket Solutions',
    description: 'For High Ticket Solutions, I prioritized authority-building messaging, conversion-focused layouts, and premium lead capture within a project built for premium consulting funnels. The structure is designed to communicate value quickly and move visitors toward inquiry.',
    imageFile: 'highticketsolutions.png',
    href: 'https://www.highticketsolutions.com/',
    badge: 'UI/UX',
    rating: 5,
    developmentDate: '2023',
    categories: [
      'Business'
    ],
    tags: [
      'Webflow',
      'Dark Mode',
      'Animation',
      'UI/UX',
      'Business'
    ],
    stackTags: [
      'Webflow'
    ],
    detailTags: [
      'Marketing Site',
      'Lead Generation',
      'Service Business'
    ]
  },
  {
    title: 'IT-World',
    description: 'IT-World brings together IT services and clear service presentation, stronger SEO structure, and easier lead generation. The structure is designed to communicate value quickly and move visitors toward inquiry.',
    imageFile: 'it-world.png',
    href: 'https://it-world.ae/',
    rating: 4.6,
    developmentDate: '2018',
    categories: [
      'Business'
    ],
    tags: [
      'WordPress',
      'Bootstrap',
      'SEO',
      'UI/UX',
      'Animation'
    ],
    stackTags: [
      'WordPress',
      'Bootstrap'
    ],
    detailTags: [
      'Marketing Site',
      'Lead Generation',
      'Service Business'
    ]
  },
  {
    title: 'NABA Digital',
    description: 'With NABA Digital, the main priority was animated storytelling, service clarity, and a cleaner route to inquiry for a product built around digital agency services. The structure is designed to communicate value quickly and move visitors toward inquiry.',
    imageFile: 'nabadigital.png',
    href: 'https://nabadigital.com/',
    badge: 'SEO',
    rating: 5,
    developmentDate: '2017',
    categories: [
      'Business'
    ],
    tags: [
      'WordPress',
      'Elementor',
      'UI/UX',
      'Animation'
    ],
    stackTags: [
      'WordPress',
      'Elementor'
    ],
    detailTags: [
      'Marketing Site',
      'Lead Generation',
      'Service Business'
    ]
  },
  {
    title: 'NexMuv',
    description: 'NexMuv is a project for moving services, focused on message clarity, stronger credibility, and smoother paths to inquiry. The result is a stronger first impression with clearer next steps for prospects.',
    imageFile: 'nexmuv.png',
    href: 'https://nexmuv.com/',
    badge: 'UI/UX',
    rating: 5,
    developmentDate: '2024',
    categories: [
      'Business'
    ],
    tags: [
      'React',
      'Tailwind CSS',
      'Responsive Design',
      'Moving',
      'Business'
    ],
    stackTags: [
      'React',
      'Node.js',
      'MongoDB',
      'Tailwind CSS'
    ],
    detailTags: [
      'Marketing Site',
      'Lead Generation',
      'Service Business'
    ]
  },
  {
    title: 'Northwick Cyber',
    description: 'For Northwick Cyber, I prioritized service clarity, trust-building content, and lead-ready contact flows within a project built for cybersecurity services. The result is a stronger first impression with clearer next steps for prospects.',
    imageFile: 'northwickcyber.png',
    href: 'https://northwickcyber.com/',
    badge: 'Enterprise',
    rating: 5,
    developmentDate: '2022',
    categories: [
      'Business'
    ],
    tags: [
      'WooCommerce',
      'Elementor',
      'UI/UX',
      'Live Chat',
      'Information Services'
    ],
    stackTags: [
      'WooCommerce',
      'Elementor'
    ],
    detailTags: [
      'Marketing Site',
      'Lead Generation',
      'Service Business'
    ]
  },
  {
    title: 'Odyssey Ha Giang Loop',
    description: 'Odyssey Ha Giang Loop brings together travel experiences and clear storytelling, practical trip information, and smoother inquiry flows. The result is a stronger first impression with clearer next steps for prospects.',
    imageFile: 'odysseyhagiangloop.png',
    href: 'https://www.odysseyhagiangloop.com/',
    badge: 'UI/UX',
    rating: 5,
    developmentDate: '2016',
    categories: [
      'Business'
    ],
    tags: [
      'Open Graph',
      'UI/UX',
      'Travel',
      'Live Chat',
      'Live Call'
    ],
    stackTags: [
      'React',
      'Node.js',
      'MongoDB'
    ],
    detailTags: [
      'Travel',
      'Planning',
      'Bookings'
    ]
  },
  {
    title: 'Rolls Right Driving School',
    description: 'With Rolls Right Driving School, the main priority was message clarity, stronger credibility, and smoother paths to inquiry for a product built around driving lessons. The result is a stronger first impression with clearer next steps for prospects.',
    imageFile: 'rollsrightdrivingschool.png',
    href: 'https://rollsrightdrivingschool.ca/',
    badge: 'Branding',
    rating: 5,
    developmentDate: '2017',
    categories: [
      'Business'
    ],
    tags: [
      'WordPress',
      'Driving School',
      'Car',
      'Animation',
      'Responsive Design'
    ],
    stackTags: [
      'WordPress'
    ],
    detailTags: [
      'Marketing Site',
      'Lead Generation',
      'Service Business'
    ]
  },
  {
    title: 'Sea Green Hotel',
    description: 'Sea Green Hotel is a project for hospitality, focused on clear booking journeys, trust signals, and a polished presentation of the property. It is built to look polished while quietly doing the job of selling the service.',
    imageFile: 'seagreenhotel.png',
    href: 'https://www.seagreenhotel.com/',
    badge: 'UI/UX',
    rating: 5,
    developmentDate: '2021',
    categories: [
      'Business'
    ],
    tags: [
      'Hotel Booking',
      'Laravel',
      'Php'
    ],
    stackTags: [
      'Laravel',
      'PHP',
      'MySQL'
    ],
    detailTags: [
      'Property',
      'Real Estate',
      'Lead Capture'
    ]
  },
  {
    title: 'Universal Basic Income',
    description: 'For Universal Basic Income, I prioritized message clarity, public-facing credibility, and thoughtful content presentation within a project built for thought-leadership content. It is built to look polished while quietly doing the job of selling the service.',
    imageFile: 'universalbasicincome.png',
    href: 'https://universalbasicincome.com/',
    badge: 'UI/UX',
    rating: 5,
    developmentDate: '2017',
    categories: [
      'Business'
    ],
    tags: [
      'UI/UX',
      'Business Site'
    ],
    stackTags: [
      'React',
      'Node.js',
      'MongoDB'
    ],
    detailTags: [
      'Marketing Site',
      'Lead Generation',
      'Service Business'
    ]
  },
  {
    title: 'WebRowdy',
    description: 'WebRowdy brings together marketing services and message clarity, stronger credibility, and smoother paths to inquiry. It is built to look polished while quietly doing the job of selling the service.',
    imageFile: 'webrowdy.png',
    href: 'https://webrowdy.com/',
    rating: 5,
    developmentDate: '2025',
    categories: [
      'Business'
    ],
    tags: [
      'WordPress',
      'LiteSpeed',
      'Digital Marketing',
      'UI/UX'
    ],
    stackTags: [
      'WordPress',
      'LiteSpeed'
    ],
    detailTags: [
      'Marketing Site',
      'Lead Generation',
      'Service Business'
    ]
  },
  {
    title: 'MeetWithMe.ai',
    description: 'For MeetWithMe.ai, I prioritized guided chat flows, booking intent, and cleaner conversion from conversation to action within a project built for AI chat and booking workflows. The interface is designed to guide users quickly toward the next useful action.',
    imageFile: 'MeetWithMe.png',
    href: 'https://www.meetwithme.ai/',
    badge: 'AI',
    rating: 4.8,
    developmentDate: '2022',
    categories: [
      'AI',
      'Web Apps'
    ],
    tags: [
      'UI/UX',
      'Chat Platform',
      'AI Chatbot'
    ],
    stackTags: [
      'React',
      'Node.js',
      'MongoDB',
      'OpenAI'
    ],
    detailTags: [
      'AI Product',
      'Automation',
      'Conversational UX',
      'SaaS'
    ]
  },
  {
    title: 'Twym',
    description: 'Twym brings together AI-powered communication and brand storytelling, polished UI, and communication flows that feel direct and modern. The interface is designed to guide users quickly toward the next useful action.',
    imageFile: 'twym.png',
    href: 'https://www.twym.com/',
    badge: 'Automation',
    rating: 5,
    developmentDate: '2023',
    categories: [
      'AI',
      'Business'
    ],
    tags: [
      'React',
      'Next.js',
      'UI/UX',
      'Custom Theme'
    ],
    stackTags: [
      'Next.js',
      'Node.js',
      'MongoDB',
      'React'
    ],
    detailTags: [
      'AI Product',
      'Automation',
      'Conversational UX',
      'Marketing Site'
    ]
  },
  {
    title: '10X Traders',
    description: 'For 10X Traders, I prioritized fast data handling, execution visibility, and interfaces tuned for active traders within a project built for financial products. I used React to make complex financial flows feel clearer and more trustworthy.',
    imageFile: '10xtraders.png',
    href: 'https://10xtraders.ai/',
    badge: 'Fintech',
    rating: 5,
    developmentDate: '2018',
    categories: [
      'Finance',
      'Business'
    ],
    tags: [
      'React',
      'Dark Mode',
      'UI/UX',
      'Ai',
      'Invest'
    ],
    stackTags: [
      'React',
      'Node.js',
      'PostgreSQL'
    ],
    detailTags: [
      'Trading',
      'Finance',
      'Execution'
    ]
  },
  {
    title: 'Coast',
    description: 'Coast brings together payments and spend management and clean product communication, intuitive account flows, and a stronger fintech UX layer. I used React, Next.js, and TailwindCSS to make complex financial flows feel clearer and more trustworthy.',
    imageFile: 'coastpay.png',
    href: 'https://coastpay.com/',
    badge: 'Dashboard',
    rating: 5,
    developmentDate: '2020',
    categories: [
      'Finance',
      'Web Apps'
    ],
    tags: [
      'React',
      'Next.js',
      'Tailwind CSS',
      'Business',
      'Chat'
    ],
    stackTags: [
      'Next.js',
      'Node.js',
      'PostgreSQL',
      'React',
      'Stripe',
      'AWS'
    ],
    detailTags: [
      'B2B Fintech',
      'Expense Management',
      'Fuel Cards',
      'Fleet Operations'
    ]
  },
  {
    title: 'Emergent Ventures',
    description: 'Emergent Ventures is a project for map-based workflows, focused on message clarity, stronger credibility, and smoother paths to inquiry. I used the layout to make the work feel memorable while keeping inquiries easy to start.',
    imageFile: 'emergentventures.png',
    href: 'https://emergentventures.vc/',
    badge: 'Branding',
    rating: 5,
    developmentDate: '2016',
    categories: [
      'Finance',
      'Business'
    ],
    tags: [
      'WordPress',
      'Astra',
      'Elementor',
      'Google Maps',
      'UI/UX'
    ],
    stackTags: [
      'Bootstrap',
      'jQuery',
      'Nginx'
    ],
    detailTags: [
      'Corporate Venture Capital',
      'Startup Investment',
      'AI Investment'
    ]
  },
  {
    title: 'Option Premium',
    description: 'With Option Premium, the main priority was service positioning, trust-building structure, and better inquiry flows for a product built around financial consulting. I used WordPress to make complex financial flows feel clearer and more trustworthy.',
    imageFile: 'optionpremium.png',
    href: 'https://optionpremium.llc/',
    rating: 5,
    developmentDate: '2017',
    categories: [
      'Finance',
      'Business'
    ],
    tags: [
      'WordPress',
      'Elementor',
      'Graphic Design',
      'Business',
      'Video Calls'
    ],
    stackTags: [
      'WordPress',
      'Elementor'
    ],
    detailTags: [
      'Fintech',
      'Financial Services',
      'Transactions',
      'Marketing Site'
    ]
  },
  {
    title: 'Become Unbreakable',
    description: 'Become Unbreakable is a project for healthcare conversations, focused on performance, clarity, and a smoother end-to-end user experience. I paid close attention to tone, trust, and a calmer overall user journey.',
    imageFile: 'becomeunbreakable.png',
    href: 'https://becomeunbreakable.com',
    rating: 5,
    developmentDate: '2023',
    categories: [
      'Health'
    ],
    tags: [
      'Healthcare',
      'Live Chat',
      'Darkmode Ui/Ux',
      'Mobile App'
    ],
    stackTags: [
      'Mobile App',
      'Node.js',
      'MongoDB'
    ],
    detailTags: [
      'Healthcare',
      'Patient Experience',
      'Wellness'
    ]
  },
  {
    title: 'Jason Ruedy',
    description: 'For Jason Ruedy, I prioritized personal branding, credibility, and streamlined inquiry paths for coaching clients within a project built for health and performance coaching. I used the layout to make the work feel memorable while keeping inquiries easy to start.',
    imageFile: 'jasonruedy.png',
    href: 'https://jasonruedy.com/',
    badge: 'SEO',
    rating: 5,
    developmentDate: '2022',
    categories: [
      'Health',
      'Portfolio'
    ],
    tags: [
      'UI/UX',
      'Smart & Clean',
      'Portfolio',
      'WordPress',
      'Elementor'
    ],
    stackTags: [
      'WordPress',
      'Elementor'
    ],
    detailTags: [
      'Live Streaming',
      'Social',
      'Creators',
      'Healthcare'
    ]
  },
  {
    title: 'ERA Estate',
    description: 'ERA Estate is a project for luxury property branding, focused on cinematic presentation, premium brand cues, and strong lead capture for real-estate audiences. I emphasized presentation quality and lead capture without sacrificing performance.',
    imageFile: 'era-estate-real-estate-platform.png',
    href: 'https://era.estate/',
    badge: 'UI/UX',
    rating: 5,
    developmentDate: '2018',
    categories: [
      'Real Estate'
    ],
    tags: [
      'Open Graph',
      'Three.js',
      'Animation',
      'Real-Estate',
      'Housing'
    ],
    stackTags: [
      'Web Platform'
    ],
    detailTags: [
      'Luxury Residential Development',
      'Property Showcase',
      'Art Deco Residences'
    ]
  },
  {
    title: 'FazWaz Philippines',
    description: 'For FazWaz Philippines, I prioritized visual storytelling, lead capture, and a stronger presentation of properties or services within a project built for real estate marketing. I emphasized presentation quality and lead capture without sacrificing performance.',
    imageFile: 'fazwaz.png',
    href: 'https://www.fazwaz.ph/',
    badge: 'Marketplace',
    rating: 4.7,
    developmentDate: '2015',
    categories: [
      'Real Estate',
      'Web Apps'
    ],
    tags: [
      'Vue.js',
      'Laravel',
      'Real Estate',
      'UI/UX'
    ],
    stackTags: [
      'Laravel',
      'Livewire',
      'MySQL'
    ],
    detailTags: [
      'Property Marketplace',
      'PropTech',
      'Brokerage',
      'Market Data'
    ]
  },
  {
    title: 'Lumara',
    description: 'Lumara brings together real estate marketing and visual storytelling, lead capture, and a stronger presentation of properties or services. I emphasized presentation quality and lead capture without sacrificing performance.',
    imageFile: 'lumara.png',
    href: 'https://www.lumara.com/',
    rating: 5,
    developmentDate: '2018',
    categories: [
      'Real Estate',
      'Business'
    ],
    tags: [
      'Webflow',
      'Animation',
      'Housing',
      'Construction',
      'Real Estate'
    ],
    stackTags: [
      'Webflow'
    ],
    detailTags: [
      'Property',
      'Real Estate',
      'Lead Capture'
    ]
  },
  {
    title: 'Mea Suna',
    description: 'With Mea Suna, the main priority was visual storytelling, lead capture, and a stronger presentation of properties or services for a product built around hospitality. I emphasized presentation quality and lead capture without sacrificing performance.',
    imageFile: 'portrait.png',
    href: 'https://www.measuna.com/',
    rating: 5,
    developmentDate: '2016',
    categories: [
      'Real Estate',
      'Business'
    ],
    tags: [
      'Webflow',
      'UI/UX',
      'Animation',
      'Strong Advertise',
      'Hotel Booking'
    ],
    stackTags: [
      'Webflow'
    ],
    detailTags: [
      'Property Search',
      'Listings',
      'Lead Generation',
      'Marketing Site'
    ]
  },
  {
    title: 'Property Solutions Hua Hin',
    description: 'Property Solutions Hua Hin is a project for regional property brokerage, focused on listing visibility, WhatsApp-first contact flows, and clear inquiry paths for buyers. The experience is designed to guide visitors smoothly from browsing to inquiry.',
    imageFile: 'property-solutions-hua-hin.png',
    href: 'https://propertysolutionshuahin.com/',
    rating: 5,
    developmentDate: '2017',
    categories: [
      'Real Estate',
      'Business'
    ],
    tags: [
      'WordPress',
      'WhatsApp Chat',
      'Elementor',
      'Bootstrap',
      'Real-Estate'
    ],
    stackTags: [
      'WordPress',
      'Elementor',
      'Bootstrap'
    ],
    detailTags: [
      'Property',
      'Real Estate',
      'Lead Capture'
    ]
  },
  {
    title: 'Stay Parker Chase',
    description: 'For Stay Parker Chase, I prioritized visual storytelling, lead capture, and a stronger presentation of properties or services within a project built for hospitality. The experience is designed to guide visitors smoothly from browsing to inquiry.',
    imageFile: 'stayparkerchase.png',
    href: 'https://www.stayparkerchase.com/',
    rating: 5,
    developmentDate: '2019',
    categories: [
      'Real Estate',
      'Business'
    ],
    tags: [
      'Hotel Booking',
      'Squarespace',
      'UI/UX'
    ],
    stackTags: [
      'Squarespace'
    ],
    detailTags: [
      'Property Search',
      'Listings',
      'Lead Generation',
      'Marketing Site'
    ]
  },
  {
    title: 'VAM Construction',
    description: 'VAM Construction brings together construction portfolios and visual proof of work, project storytelling, and a more credible portfolio presentation. The experience is designed to guide visitors smoothly from browsing to inquiry.',
    imageFile: 'vam-construction-inc.png',
    href: 'https://vamconstructioninc.com/',
    badge: 'UI/UX',
    rating: 5,
    developmentDate: '2025',
    categories: [
      'Real Estate',
      'Portfolio'
    ],
    tags: [
      'Aipine.Js',
      'Real-Estate Business Company',
      'Portfolio'
    ],
    stackTags: [
      'React'
    ],
    detailTags: [
      'Portfolio',
      'Personal Brand',
      'Lead Generation',
      'Construction'
    ]
  },
  {
    title: 'Vita Architecture',
    description: 'With Vita Architecture, the main priority was typography-led presentation, visual pacing, and elegant project storytelling for a product built around architecture showcases. The experience is designed to guide visitors smoothly from browsing to inquiry.',
    imageFile: 'vitaarchitecture.png',
    href: 'https://vitaarchitecture.com/',
    badge: 'UI/UX',
    rating: 5,
    developmentDate: '2017',
    categories: [
      'Real Estate',
      'Portfolio'
    ],
    tags: [
      'Vue.js',
      'Nuxt.js',
      'Animation',
      'Typography',
      'Design Studio'
    ],
    stackTags: [
      'Vue.js',
      'Nuxt.js'
    ],
    detailTags: [
      'Architecture',
      'Design',
      'Showcase'
    ]
  },
  {
    title: 'Aqua Forge Buddy',
    description: 'Aqua Forge Buddy is a project for map-based workflows, focused on location-aware flows, clean navigation, and practical task support. I focused on making richer functionality feel simple at the point of use.',
    imageFile: 'Aqua Forge Buddy.png',
    href: 'https://aqua-forge-buddy.lovable.app/',
    badge: 'Dashboard',
    rating: 5,
    developmentDate: '2025',
    categories: [
      'Web Apps'
    ],
    tags: [
      'React',
      'Maps',
      'Smart Ui/Ux Design',
      'Localization',
      'Monitoring'
    ],
    stackTags: [
      'React',
      'Node.js',
      'MongoDB'
    ],
    detailTags: [
      'SaaS',
      'Workflow Tools',
      'Dashboard UX'
    ]
  },
  {
    title: 'IMVU Retro Server Platform',
    description: 'For IMVU Retro Server Platform, I prioritized performance, clarity, and a smoother end-to-end user experience within a project built for game community tools. I focused on making richer functionality feel simple at the point of use.',
    imageFile: 'imvu.png',
    href: 'https://secure.imvu.com',
    rating: 5,
    developmentDate: '2016',
    categories: [
      'Web Apps',
      'Business'
    ],
    tags: [
      'Oscommerce',
      'Svelte',
      'Game Server',
      'UI/UX',
      'Darkmode'
    ],
    stackTags: [
      'Svelte',
      'Node.js',
      'MongoDB',
      'osCommerce'
    ],
    detailTags: [
      'SaaS',
      'Workflow Tools',
      'Dashboard UX',
      'Marketing Site'
    ]
  },
  {
    title: 'SBX Cars',
    description: 'SBX Cars brings together automotive listings and performance, clarity, and a smoother end-to-end user experience. I focused on making richer functionality feel simple at the point of use.',
    imageFile: 'sbxcars.png',
    href: 'https://sbxcars.com/',
    badge: 'Marketplace',
    rating: 5,
    developmentDate: '2024',
    categories: [
      'Web Apps',
      'Business'
    ],
    tags: [
      'ASP.NET',
      'AWS',
      'React',
      'Next.js',
      'Tailwind CSS'
    ],
    stackTags: [
      'Web Platform',
      'Node.js',
      'PostgreSQL'
    ],
    detailTags: [
      'Online Auctions',
      'Automotive Marketplace',
      'Luxury Vehicles',
      'Collectibles'
    ]
  },
  {
    title: 'Volex',
    description: 'With Volex, the main priority was clear information architecture, product communication, and a stronger corporate web presence for a product built around corporate product communication. I focused on making richer functionality feel simple at the point of use.',
    imageFile: 'volex.png',
    href: 'https://www.volex.com/',
    badge: 'Enterprise',
    rating: 4.9,
    developmentDate: '2020',
    categories: [
      'Web Apps',
      'Business'
    ],
    tags: [
      'Umbraco CMS',
      'UI/UX',
      'Business Site'
    ],
    stackTags: [
      'Umbraco CMS'
    ],
    detailTags: [
      'Architecture',
      'Design',
      'Showcase'
    ]
  },
  {
    title: 'Watch Wise',
    description: 'Watch Wise is a project for watch tracking, focused on performance, clarity, and a smoother end-to-end user experience. The interface is designed to stay clean even as the workflow gets more capable.',
    imageFile: 'Watch Wise.png',
    href: 'https://watch-wise-7t72.vercel.app/',
    badge: 'Dashboard',
    rating: 5,
    developmentDate: '2018',
    categories: [
      'Web Apps'
    ],
    tags: [
      'React',
      'Next.js',
      'Tailwind CSS',
      'Dark Mode',
      'Marketing'
    ],
    stackTags: [
      'Next.js',
      'Node.js',
      'MongoDB',
      'React',
      'Tailwind CSS'
    ],
    detailTags: [
      'SaaS',
      'Workflow Tools',
      'Dashboard UX'
    ]
  },
  {
    title: '8 Ball Pool',
    description: '8 Ball Pool is a project for mobile gaming, focused on responsive play sessions, competitive features, and retention-oriented mobile UX. The result is a mobile journey that stays simple even when the workflow gets deeper.',
    imageFile: '8 Ball Pool.png',
    iosUrl: 'https://apps.apple.com/us/app/8-ball-pool/id543186831',
    androidUrl: 'https://play.google.com/store/apps/details?id=com.miniclip.eightballpool',
    badge: 'Gaming',
    rating: 5,
    developmentDate: '2015',
    categories: [
      'Mobile'
    ],
    tags: [
      'Mobile Game',
      'Multiplayer',
      'PvP',
      'Leaderboards',
      'Real-time'
    ],
    stackTags: [
      'iOS',
      'Android'
    ],
    detailTags: [
      'Sports Game',
      'Billiards',
      'Multiplayer',
      'Competitive Multiplayer'
    ]
  },
  {
    title: 'Bigo Live',
    description: 'For Bigo Live, I prioritized real-time communication, creator engagement, and stable cross-device interaction within a project built for live streaming. The result is a mobile journey that stays simple even when the workflow gets deeper.',
    imageFile: 'Bigo Live.png',
    iosUrl: 'https://apps.apple.com/us/app/bigo-live-live-stream-go-live/id1077137248',
    androidUrl: 'https://play.google.com/store/apps/details?id=sg.bigo.live&hl=en',
    badge: 'Social',
    rating: 5,
    developmentDate: '2016',
    categories: [
      'Mobile'
    ],
    tags: [
      'Mobile App',
      'Live Streaming',
      'Video',
      'Voice',
      'Real-time'
    ],
    stackTags: [
      'iOS',
      'Android'
    ],
    detailTags: [
      'Live Streaming',
      'Social',
      'Voice & Video',
      'Creator Platform'
    ]
  },
  {
    title: 'Chess.com',
    description: 'Chess.com brings together mobile gaming and responsive play sessions, competitive features, and retention-oriented mobile UX. The result is a mobile journey that stays simple even when the workflow gets deeper.',
    imageFile: 'Chess.com.png',
    iosUrl: 'https://apps.apple.com/us/app/chess-play-learn-online/id329218549',
    androidUrl: 'https://play.google.com/store/apps/details?id=com.chess',
    badge: 'Community',
    rating: 5,
    developmentDate: '2015',
    categories: [
      'Mobile'
    ],
    tags: [
      'Mobile Game',
      'Chess',
      'PvP',
      'Matchmaking',
      'Ranking'
    ],
    stackTags: [
      'iOS',
      'Android'
    ],
    detailTags: [
      'Board Game',
      'Chess',
      'Multiplayer',
      'Learning'
    ]
  },
  {
    title: 'Colorex Trade',
    description: 'With Colorex Trade, the main priority was catalog browsing, repeat ordering, and smoother logistics support for trade customers for a product built around mobile ordering. The result is a mobile journey that stays simple even when the workflow gets deeper.',
    imageFile: 'Colorex Trade.png',
    iosUrl: 'https://apps.apple.com/in/app/colorex-trade/id6474099865',
    badge: 'B2B',
    rating: 5,
    developmentDate: '2024',
    categories: [
      'Mobile',
      'E-commerce'
    ],
    tags: [
      'Mobile App',
      'Ordering',
      'Catalog',
      'Logistics',
      'E-commerce'
    ],
    stackTags: [
      'Flutter',
      'Node.js',
      'MongoDB',
      'iOS'
    ],
    detailTags: [
      'Shopping',
      'Trade Ordering',
      'Catalog',
      'Promotions'
    ]
  },
  {
    title: 'Mazoom',
    description: 'Mazoom is a project for event invitations, focused on performance, clarity, and a smoother end-to-end user experience. It is designed for everyday use, with speed and clarity doing most of the work.',
    imageFile: 'Mazoom.png',
    androidUrl: 'https://play.google.com/store/apps/details?id=com.app.mazoom',
    badge: 'UI/UX',
    rating: 5,
    developmentDate: '2016',
    categories: [
      'Mobile',
      'Business'
    ],
    tags: [
      'Flutter',
      'Mobile App',
      'Invitations',
      'RSVP',
      'Firebase'
    ],
    stackTags: [
      'Android',
      'Node.js',
      'MongoDB'
    ],
    detailTags: [
      'Events',
      'Invitations',
      'RSVP',
      'Guest Management'
    ]
  },
  {
    title: 'MemoNeet',
    description: 'For MemoNeet, I prioritized performance, clarity, and a smoother end-to-end user experience within a project built for education. It is designed for everyday use, with speed and clarity doing most of the work.',
    imageFile: 'MemoNeet.png',
    androidUrl: 'https://play.google.com/store/apps/details?id=com.adithya.memoneet&pcampaignid=web_share',
    badge: 'Community',
    rating: 5,
    developmentDate: '2021',
    categories: [
      'Mobile'
    ],
    tags: [
      'Mobile App',
      'Education',
      'Exam Prep',
      'Learning',
      'Flutter'
    ],
    stackTags: [
      'Android',
      'Node.js',
      'MongoDB'
    ],
    detailTags: [
      'Education',
      'NEET Prep',
      'Flashcards',
      'Test Practice'
    ]
  },
  {
    title: 'SUGO: Voice Chat Party',
    description: 'SUGO: Voice Chat Party brings together mobile experiences and real-time communication, creator engagement, and stable cross-device interaction. It is designed for everyday use, with speed and clarity doing most of the work.',
    imageFile: 'SUGO Voice Chat Party.png',
    androidUrl: 'https://play.google.com/store/apps/details?id=com.voicemaker.android&hl=en',
    badge: 'Social',
    rating: 5,
    developmentDate: '2025',
    categories: [
      'Mobile'
    ],
    tags: [
      'Flutter',
      'Mobile App',
      'Voice Chat',
      'Real-time',
      'Social'
    ],
    stackTags: [
      'Android',
      'Node.js',
      'MongoDB'
    ],
    detailTags: [
      'Social',
      'Voice Chat',
      'Community',
      'Video Calls'
    ]
  },
  {
    title: 'WhatSub',
    description: 'With WhatSub, the main priority was performance, clarity, and a smoother end-to-end user experience for a product built around subscription tracking. It is designed for everyday use, with speed and clarity doing most of the work.',
    imageFile: 'WhatSub.png',
    androidUrl: 'https://play.google.com/store/apps/details?id=org.grow90.whatsub',
    badge: 'UI/UX',
    rating: 5,
    developmentDate: '2025',
    categories: [
      'Mobile',
      'Finance'
    ],
    tags: [
      'Mobile App',
      'Subscriptions',
      'Reminders',
      'Finance',
      'Tracking'
    ],
    stackTags: [
      'Android',
      'Node.js',
      'MongoDB'
    ],
    detailTags: [
      'Subscriptions',
      'Cost Sharing',
      'Rentals',
      'Deals'
    ]
  },
  {
    title: 'Rev Video Productions',
    description: 'Rev Video Productions brings together creative portfolios and message clarity, stronger credibility, and smoother paths to inquiry. I used the layout to make the work feel memorable while keeping inquiries easy to start.',
    imageFile: 'revvideoproductions.png',
    href: 'https://www.revvideoproductions.com/',
    badge: 'Portfolio',
    rating: 4.6,
    developmentDate: '2023',
    categories: [
      'Portfolio',
      'Business'
    ],
    tags: [
      'Dark Mode UI',
      'Hostinger',
      'LiteSpeed',
      'Animation Effect',
      'Company portfolio'
    ],
    stackTags: [
      'React',
      'Next.js',
      'three.js'
    ],
    detailTags: [
      'Portfolio',
      'Personal Brand',
      'Lead Generation'
    ]
  },
  {
    title: 'Live Free Armory',
    description: 'Live Free Armory is a firearms manufacturer based in Palm Bay, Florida, USA, founded in 2014 and known for producing AR rifles, slides, and precision firearm components using advanced CNC machining. I developed and refined its product-focused website to clearly present firearm models, improve product navigation, and support customer engagement for direct sales and dealer discovery. (vue.js) rifle shop',
    imageFile: 'livefreearmory.png',
    href: 'https://livefreearmory.com',
    badge: 'Store',
    rating: 5,
    developmentDate: 'May 2024',
    categories: [
      'E-commerce',
      'Business',
      'Web Apps'
    ],
    tags: [
      'vue.js  rifle shop',
      'Florida',
      'USA',
      'slides'
    ],
    detailTags: [
      'vue.js  rifle shop',
      'Florida',
      'USA',
      'slides',
      'improve product navigation'
    ]
  },
  {
    title: 'MD Clinix',
    description: 'I developed the MD Clinix website (USA), a healthcare clinic providing medical consultations, diagnostics, and patient care services, designing a clean, responsive interface with easy appointment booking and clear service presentation. The updated site improved patient engagement, simplified appointment scheduling, and received positive client feedback for its professional, user-friendly design. (2025) + medical +google map + Top UI/UX design+ smart & clean',
    imageFile: 'mdclinix.png',
    href: 'https://www.mdclinix.us',
    badge: 'Hospitality',
    rating: 5,
    developmentDate: 'Jul 2022',
    categories: [
      'Health',
      'Hospitality',
      'Business'
    ],
    tags: [
      'diagnostics',
      'and patient care services',
      'designing a clean',
      'simplified appointment scheduling',
      'Google Maps'
    ],
    stackTags: [
      'Google Maps'
    ],
    detailTags: [
      'diagnostics',
      'and patient care services',
      'designing a clean',
      'simplified appointment scheduling',
      'user-friendly design.  2025'
    ]
  },
  {
    title: 'Luca Living',
    description: 'Luca Living is an Australian family-owned homewares and lifestyle brand offering innovative storage and décor solutions, where I developed and optimized their eCommerce website with dynamic product listings, filtering, and a clean UI to enhance user experience and online sales. (neto ecommerce + Angular.js) Top UI/UX shopify',
    imageFile: 'lucaliving.png',
    href: 'https://www.lucaliving.com.au',
    badge: 'Store',
    rating: 5,
    developmentDate: 'Feb 2022',
    categories: [
      'E-commerce',
      'Real Estate',
      'Business'
    ],
    tags: [
      'Angular.js  Top UI',
      'UX shopify',
      'filtering',
      'Neto'
    ],
    stackTags: [
      'Neto'
    ],
    detailTags: [
      'Angular.js  Top UI',
      'UX shopify',
      'filtering'
    ]
  },
  {
    title: 'Words With Friends 2',
    description: 'Words With Friends 2 is a turn-based multiplayer word game with asynchronous PvP matches, leaderboard systems, and long-term player retention features.',
    imageFile: 'Words With Friends 2.png',
    iosUrl: 'https://apps.apple.com/app/words-with-friends-2-word-game/id1196764367',
    badge: 'App',
    rating: 5,
    developmentDate: 'Feb 2022',
    categories: [
      'Mobile',
      'Gaming'
    ],
    tags: [
      'Gaming',
      'Word Game',
      'Leaderboards',
      'Flutter'
    ],
    stackTags: [
      'Flutter'
    ],
    detailTags: [
      'Gaming',
      'Word Game',
      'Leaderboards'
    ]
  },
  {
    title: 'Atlas Laravel Directory Demo',
    description: 'Atlas Laravel Directory Demo is a recommended admin/dashboard theme direction saved in my portfolio for inspiration and benchmarking. It is not presented as shipped client work — I keep it as a reference for stronger structure, polish, and reusable UX ideas.',
    imageFile: 'atlas-laravel.png',
    href: 'https://demo.creativeitem.com/atlas-laravel',
    badge: 'Theme',
    rating: 5,
    developmentDate: 'May 2025',
    entryType: 'theme',
    recommended: true,
    categories: [
      'Themes',
      'Hospitality',
      'Web Apps'
    ],
    tags: [
      'real‑estate',
      'beauty',
      'etc.'
    ],
    stackTags: [
      'Reference'
    ],
    detailTags: [
      'real‑estate',
      'beauty',
      'etc.',
      'etc. Top theme',
      'Reference',
      'Theme',
      'Admin UI'
    ],
    overview: 'This entry is a curated reference from demo.creativeitem.com, used to study information density, clear dashboard hierarchy, and reusable UI patterns. I use it as design direction when shaping similar portfolio work, especially where clean structure and reusable patterns matter.',
    contribution: 'I did not build this site as client work. I saved it as a recommended reference to analyze dashboard structure, component consistency, and admin UX inspiration before translating those ideas into my own implementations.',
    details: [
      'Reference type: recommended theme/demo entry, not shipped project work.',
      'Why it is useful: strong information density, clear dashboard hierarchy, and reusable UI patterns.',
      'How I use it: to benchmark dashboard structure, component consistency, and admin UX inspiration in future builds.'
    ]
  },
  {
    title: 'Elevate Marketplace Demo',
    description: 'Elevate Marketplace Demo is a recommended commerce layout direction saved in my portfolio for inspiration and benchmarking. It is not presented as shipped client work — I keep it as a reference for stronger structure, polish, and reusable UX ideas.',
    imageFile: 'Elevate Marketplace Demo.png',
    href: 'https://demo.creativeitem.com/index.php?marketplace=codecanyon&product=elevate',
    badge: 'Theme',
    rating: 5,
    developmentDate: 'Apr 2023',
    entryType: 'theme',
    recommended: true,
    categories: [
      'Themes',
      'E-commerce'
    ],
    tags: [
      'shopify Top theme',
      'Shopify'
    ],
    stackTags: [
      'Shopify',
      'Reference'
    ],
    detailTags: [
      'shopify Top theme',
      'Reference',
      'Theme',
      'E-commerce'
    ],
    overview: 'This entry is a curated reference from demo.creativeitem.com, used to study category navigation, merchandising hierarchy, and conversion-focused product pages. I use it as design direction when shaping similar portfolio work, especially where clean structure and reusable patterns matter.',
    contribution: 'I did not build this site as client work. I saved it as a recommended reference to analyze storefront patterns, product page structure, and shopping flow inspiration before translating those ideas into my own implementations.',
    details: [
      'Reference type: recommended theme/demo entry, not shipped project work.',
      'Why it is useful: strong category navigation, merchandising hierarchy, and conversion-focused product pages.',
      'How I use it: to benchmark storefront patterns, product page structure, and shopping flow inspiration in future builds.'
    ]
  },
  {
    title: 'Creative Tim Laravel Template',
    description: 'Creative Tim Laravel Template is a recommended admin/dashboard theme direction saved in my portfolio for inspiration and benchmarking. It is not presented as shipped client work — I keep it as a reference for stronger structure, polish, and reusable UX ideas.',
    imageFile: 'Creative Tim Laravel Template.png',
    href: 'https://creativetim.herokuapp.com/templates/laravel',
    badge: 'Theme',
    rating: 4.6,
    developmentDate: 'May 2022',
    entryType: 'theme',
    recommended: true,
    categories: [
      'Themes',
      'Web Apps'
    ],
    stackTags: [
      'Reference'
    ],
    detailTags: [
      'Reference',
      'Theme',
      'Admin UI'
    ],
    overview: 'This entry is a curated reference from creativetim.herokuapp.com, used to study information density, clear dashboard hierarchy, and reusable UI patterns. I use it as design direction when shaping similar portfolio work, especially where clean structure and reusable patterns matter.',
    contribution: 'I did not build this site as client work. I saved it as a recommended reference to analyze dashboard structure, component consistency, and admin UX inspiration before translating those ideas into my own implementations.',
    details: [
      'Reference type: recommended theme/demo entry, not shipped project work.',
      'Why it is useful: strong information density, clear dashboard hierarchy, and reusable UI patterns.',
      'How I use it: to benchmark dashboard structure, component consistency, and admin UX inspiration in future builds.'
    ]
  },
  {
    title: 'Darrel Wilson Reference Site',
    description: 'Darrel Wilson Reference Site is a recommended service and portfolio reference saved in my portfolio for inspiration and benchmarking. It is not presented as shipped client work — I keep it as a reference for stronger structure, polish, and reusable UX ideas.',
    imageFile: 'darrelwilson.png',
    href: 'https://darrelwilson.com',
    badge: 'Theme',
    rating: 5,
    developmentDate: 'Oct 2018',
    entryType: 'theme',
    recommended: true,
    categories: [
      'Themes'
    ],
    stackTags: [
      'Reference'
    ],
    detailTags: [
      'Reference',
      'Theme',
      'Portfolio'
    ],
    overview: 'This entry is a curated reference from darrelwilson.com, used to study content section clarity, lead-generation structure, and fast-loading layout decisions. I use it as design direction when shaping similar portfolio work, especially where clean structure and reusable patterns matter.',
    contribution: 'I did not build this site as client work. I saved it as a recommended reference to analyze portfolio inspiration, service page ideas, and content hierarchy before translating those ideas into my own implementations.',
    details: [
      'Reference type: recommended theme/demo entry, not shipped project work.',
      'Why it is useful: strong content section clarity, lead-generation structure, and fast-loading layout decisions.',
      'How I use it: to benchmark portfolio inspiration, service page ideas, and content hierarchy in future builds.'
    ]
  },
  {
    title: 'Device Master',
    description: 'Device Master is a recommended service and portfolio reference saved in my portfolio for inspiration and benchmarking. It is not presented as shipped client work — I keep it as a reference for stronger structure, polish, and reusable UX ideas.',
    imageFile: 'devicemaster.png',
    href: 'https://wordpress.zozothemes.com/devicemaster',
    badge: 'Theme',
    rating: 5,
    developmentDate: 'Feb 2024',
    entryType: 'theme',
    recommended: true,
    categories: [
      'Themes'
    ],
    stackTags: [
      'Reference'
    ],
    detailTags: [
      'Reference',
      'Theme',
      'Portfolio'
    ],
    overview: 'This entry is a curated reference from wordpress.zozothemes.com, used to study content section clarity, lead-generation structure, and fast-loading layout decisions. I use it as design direction when shaping similar portfolio work, especially where clean structure and reusable patterns matter.',
    contribution: 'I did not build this site as client work. I saved it as a recommended reference to analyze portfolio inspiration, service page ideas, and content hierarchy before translating those ideas into my own implementations.',
    details: [
      'Reference type: recommended theme/demo entry, not shipped project work.',
      'Why it is useful: strong content section clarity, lead-generation structure, and fast-loading layout decisions.',
      'How I use it: to benchmark portfolio inspiration, service page ideas, and content hierarchy in future builds.'
    ]
  },
  {
    title: 'Lancer',
    description: '(new freelancer.com_v2)',
    imageFile: 'Lancer.png',
    href: 'https://www.atom.com/name/Lancer',
    badge: 'Featured',
    rating: 5,
    developmentDate: 'Sep 2023',
    categories: [
      'Business'
    ],
    tags: [
      'new freelancer.com_v2'
    ],
    detailTags: [
      'new freelancer.com_v2'
    ]
  },
  {
    title: 'Dawn Shopify Demo Theme',
    description: 'Dawn Shopify Demo Theme is a recommended commerce layout direction saved in my portfolio for inspiration and benchmarking. It is not presented as shipped client work — I keep it as a reference for stronger structure, polish, and reusable UX ideas.',
    imageFile: 'theme-dawn-demo.myshopify.png',
    href: 'https://theme-dawn-demo.myshopify.com',
    badge: 'Theme',
    rating: 4.7,
    developmentDate: 'Aug 2023',
    entryType: 'theme',
    recommended: true,
    categories: [
      'Themes',
      'E-commerce'
    ],
    tags: [
      'demo shopify',
      'demo shopify General'
    ],
    stackTags: [
      'Reference'
    ],
    detailTags: [
      'demo shopify',
      'demo shopify General',
      'Reference',
      'Theme',
      'E-commerce'
    ],
    overview: 'This entry is a curated reference from theme-dawn-demo.myshopify.com, used to study category navigation, merchandising hierarchy, and conversion-focused product pages. I use it as design direction when shaping similar portfolio work, especially where clean structure and reusable patterns matter.',
    contribution: 'I did not build this site as client work. I saved it as a recommended reference to analyze storefront patterns, product page structure, and shopping flow inspiration before translating those ideas into my own implementations.',
    details: [
      'Reference type: recommended theme/demo entry, not shipped project work.',
      'Why it is useful: strong category navigation, merchandising hierarchy, and conversion-focused product pages.',
      'How I use it: to benchmark storefront patterns, product page structure, and shopping flow inspiration in future builds.'
    ]
  },
  {
    title: 'Porsche',
    description: 'Porsche is part of my portfolio as a commerce storefront project. I used Vue.js to shape a cleaner interface, stronger performance, and a more polished experience around car shop.',
    imageFile: 'porsche.png',
    href: 'https://www.porsche.com',
    badge: 'Store',
    rating: 5,
    developmentDate: 'Mar 2023',
    categories: [
      'E-commerce',
      'Web Apps'
    ],
    tags: [
      'car shop',
      'UX General',
      'Vue.js'
    ],
    stackTags: [
      'Vue.js'
    ],
    detailTags: [
      'car shop',
      'UX General'
    ]
  },
  {
    title: 'Covert Instruments',
    description: 'Covertinstruments is part of my portfolio as a commerce storefront project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around dark UI shopify.',
    imageFile: 'covertinstruments.png',
    href: 'https://covertinstruments.com',
    badge: 'Store',
    rating: 5,
    developmentDate: 'Nov 2016',
    categories: [
      'E-commerce'
    ],
    tags: [
      'dark UI shopify',
      'dark UI shopify General'
    ],
    detailTags: [
      'dark UI shopify',
      'dark UI shopify General'
    ]
  },
  {
    title: 'Muj Revizak',
    description: 'Mujrevizak is part of my portfolio as a digital experience project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around General.',
    imageFile: 'mujrevizak.png',
    href: 'https://www.mujrevizak.cz',
    badge: 'Featured',
    rating: 5,
    developmentDate: 'Jan 2025',
    categories: [
      'Business'
    ]
  },
  {
    title: 'Hany Elevate',
    description: 'Hanyelevate is part of my portfolio as a digital experience project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around General.',
    imageFile: 'hanyelevate.png',
    href: 'https://hanyelevate.com',
    badge: 'Featured',
    rating: 5,
    developmentDate: 'Aug 2020',
    categories: [
      'Business'
    ]
  },
  {
    title: 'Wholesalers Online',
    description: 'Wholesalersonline is part of my portfolio as a digital experience project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around General.',
    imageFile: 'wholesalersonline.png',
    href: 'https://wholesalersonline.com.au',
    badge: 'Featured',
    rating: 5,
    developmentDate: 'May 2021',
    categories: [
      'Business'
    ]
  },
  {
    title: 'Albion Shire',
    description: 'Albionshire is part of my portfolio as a digital experience project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around General.',
    imageFile: 'albionshire.png',
    href: 'https://albionshire.co.uk',
    badge: 'Featured',
    rating: 5,
    developmentDate: 'Oct 2018',
    categories: [
      'Business'
    ]
  },
  {
    title: 'Backcountry Digital',
    description: 'Top UI/UX + clean + smart + Business company',
    imageFile: 'backcountrydigital.png',
    href: 'https://backcountrydigital.com',
    badge: 'Featured',
    rating: 5,
    developmentDate: 'Feb 2023',
    categories: [
      'Business'
    ],
    tags: [
      'Business company',
      'Business company General'
    ],
    detailTags: [
      'Business company',
      'Business company General'
    ]
  },
  {
    title: 'Gold Coast Mackay',
    description: 'Goldcoastmackay is part of my portfolio as a digital experience project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around General.',
    imageFile: 'goldcoastmackay.png',
    href: 'https://goldcoastmackay.com',
    badge: 'Featured',
    rating: 5,
    developmentDate: 'Jul 2025',
    categories: [
      'Business'
    ]
  },
  {
    title: 'Sundayredgolf',
    description: '- A site designed for the golf community, blending sports with a strong community vibe.',
    imageFile: 'sundayredgolf.png',
    href: 'https://sundayredgolf.com',
    badge: 'Fintech',
    rating: 5,
    developmentDate: 'Aug 2019',
    categories: [
      'Finance',
      'Business'
    ]
  },
  {
    title: 'Gladiatorboost',
    description: '- Gaming services marketplace with engaging UI to captivate users similar to sports entertainment.',
    imageFile: 'gladiatorboost.png',
    href: 'https://gladiatorboost.com',
    badge: 'AI',
    rating: 5,
    developmentDate: 'Dec 2018',
    categories: [
      'Gaming',
      'AI',
      'SaaS'
    ]
  },
  {
    title: 'Volodarka',
    description: '- An online fashion store showcasing an invigorating design, pivotal for appealing merchandise presentation.',
    imageFile: 'volodarka.png',
    href: 'https://volodarka.com',
    badge: 'Store',
    rating: 5,
    developmentDate: 'Mar 2021',
    categories: [
      'E-commerce'
    ]
  },
  {
    title: 'En',
    description: 'En is part of my portfolio as a digital experience project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around General.',
    imageFile: 'iyelo.png',
    href: 'https://www.iyelo.com/en',
    badge: 'Featured',
    rating: 5,
    developmentDate: 'Jul 2021',
    categories: [
      'Business'
    ]
  },
  {
    title: 'Elvisvantomato',
    description: 'Elvisvantomato is part of my portfolio as a digital experience project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around General.',
    imageFile: 'elvisvantomato.png',
    href: 'https://elvisvantomato.com',
    badge: 'Featured',
    rating: 4.7,
    developmentDate: 'Feb 2022',
    categories: [
      'Business'
    ]
  },
  {
    title: 'Theterraliving',
    description: 'Theterraliving is part of my portfolio as a digital experience project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around General.',
    imageFile: 'theterraliving.png',
    href: 'https://www.theterraliving.com',
    badge: 'Featured',
    rating: 5,
    developmentDate: 'Nov 2023',
    categories: [
      'Business'
    ]
  },
  {
    title: 'Metensolutions',
    description: 'Metensolutions is part of my portfolio as a digital experience project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around General.',
    imageFile: 'metensolutions.png',
    href: 'https://metensolutions.com',
    badge: 'Featured',
    rating: 5,
    developmentDate: 'May 2020',
    categories: [
      'Business'
    ]
  },
  {
    title: 'Teacherink',
    description: 'Teacherink is part of my portfolio as a digital experience project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around General.',
    imageFile: 'teacherink.png',
    href: 'http://teacherink.in',
    badge: 'Featured',
    rating: 5,
    developmentDate: 'Mar 2017',
    categories: [
      'Business'
    ]
  },
  {
    title: 'En AU',
    description: 'En AU is part of my portfolio as a digital experience project. I used Tailwind CSS, React, Next.js to shape a cleaner interface, stronger performance, and a more polished experience around Saas.',
    imageFile: 'hipcamp.png',
    href: 'https://www.hipcamp.com/en-AU',
    badge: 'AI',
    rating: 4.9,
    developmentDate: 'Oct 2025',
    categories: [
      'AI',
      'SaaS',
      'Web Apps'
    ],
    tags: [
      'Saas',
      'Saas General',
      'Tailwind CSS',
      'React',
      'Next.js'
    ],
    stackTags: [
      'Tailwind CSS',
      'React',
      'Next.js'
    ],
    detailTags: [
      'Saas',
      'Saas General'
    ]
  },
  {
    title: 'Iamai',
    description: 'Iamai is part of my portfolio as a digital experience project. I used React to shape a cleaner interface, stronger performance, and a more polished experience around Amazon.',
    imageFile: 'iamai.png',
    href: 'https://iamai.co',
    badge: 'AI',
    rating: 5,
    developmentDate: 'Jul 2020',
    categories: [
      'AI',
      'Web Apps'
    ],
    tags: [
      'Amazon',
      'AI Based',
      'AI Based General',
      'React'
    ],
    stackTags: [
      'React'
    ],
    detailTags: [
      'Amazon',
      'AI Based',
      'AI Based General'
    ]
  },
  {
    title: 'Triyana',
    description: 'Triyana is part of my portfolio as a commerce storefront project. I used Shopify to shape a cleaner interface, stronger performance, and a more polished experience around shopify.',
    imageFile: 'triyana.png',
    href: 'https://www.triyana.in',
    badge: 'Store',
    rating: 5,
    developmentDate: 'Jan 2021',
    categories: [
      'E-commerce'
    ],
    tags: [
      'Shopify'
    ],
    stackTags: [
      'Shopify'
    ]
  },
  {
    title: 'Mardaz',
    description: 'Mardaz is part of my portfolio as a commerce storefront project. I used Shopify to shape a cleaner interface, stronger performance, and a more polished experience around shopify.',
    imageFile: 'mardaz.png',
    href: 'https://www.mardaz.com',
    badge: 'Store',
    rating: 5,
    developmentDate: 'Apr 2018',
    categories: [
      'E-commerce'
    ],
    tags: [
      'Shopify'
    ],
    stackTags: [
      'Shopify'
    ]
  },
  {
    title: 'Barafdesserts',
    description: 'Barafdesserts is part of my portfolio as a commerce storefront project. I used Shopify to shape a cleaner interface, stronger performance, and a more polished experience around shopify.',
    imageFile: 'barafdesserts.png',
    href: 'https://barafdesserts.com',
    badge: 'Store',
    rating: 5,
    developmentDate: 'Jun 2025',
    categories: [
      'E-commerce'
    ],
    tags: [
      'Shopify'
    ],
    stackTags: [
      'Shopify'
    ]
  },
  {
    title: 'Myplates',
    description: 'Myplates is part of my portfolio as a commerce storefront project. I used Shopify to shape a cleaner interface, stronger performance, and a more polished experience around shopify.',
    imageFile: 'myplates.png',
    href: 'https://myplates.ae',
    badge: 'Store',
    rating: 5,
    developmentDate: 'Jun 2023',
    categories: [
      'E-commerce'
    ],
    tags: [
      'Shopify'
    ],
    stackTags: [
      'Shopify'
    ]
  },
  {
    title: 'Turbulent',
    description: 'Turbulent is part of my portfolio as a commerce storefront project. I used Shopify to shape a cleaner interface, stronger performance, and a more polished experience around shopify.',
    imageFile: 'turbulent.png',
    href: 'https://turbulent.ca',
    badge: 'Store',
    rating: 5,
    developmentDate: 'Aug 2023',
    categories: [
      'E-commerce'
    ],
    tags: [
      'Shopify'
    ],
    stackTags: [
      'Shopify'
    ]
  },
  {
    title: 'Likes',
    description: 'Likes is part of my portfolio as a commerce storefront project. I used Shopify to shape a cleaner interface, stronger performance, and a more polished experience around shopify.',
    imageFile: 'likes.png',
    href: 'https://likes.io',
    badge: 'Store',
    rating: 5,
    developmentDate: 'Aug 2025',
    categories: [
      'E-commerce'
    ],
    tags: [
      'Shopify'
    ],
    stackTags: [
      'Shopify'
    ]
  },
  {
    title: 'sales-aida.com',
    description: 'sales-aida.com is part of my portfolio as a commerce storefront project. I used Shopify to shape a cleaner interface, stronger performance, and a more polished experience around sales-aida.com Shopify.',
    imageFile: 'sales-aida.png',
    href: 'https://sales-aida.com',
    badge: 'AI',
    rating: 4.9,
    developmentDate: 'Dec 2016',
    categories: [
      'E-commerce',
      'AI'
    ],
    tags: [
      'sales-aida.com Shopify',
      'Shopify'
    ],
    stackTags: [
      'Shopify'
    ],
    detailTags: [
      'sales-aida.com Shopify'
    ]
  },
  {
    title: 'fotoboxx.live',
    description: 'fotoboxx.live is part of my portfolio as a commerce storefront project. I used Shopify to shape a cleaner interface, stronger performance, and a more polished experience around fotoboxx.live Shopify.',
    imageFile: 'fotoboxx.png',
    href: 'https://fotoboxx.live',
    badge: 'Store',
    rating: 5,
    developmentDate: 'Jun 2017',
    categories: [
      'E-commerce'
    ],
    tags: [
      'fotoboxx.live Shopify',
      'Shopify'
    ],
    stackTags: [
      'Shopify'
    ],
    detailTags: [
      'fotoboxx.live Shopify'
    ]
  },
  {
    title: 'Wearandsmile',
    description: 'Wearandsmile is part of my portfolio as a commerce storefront project. I used Shopify to shape a cleaner interface, stronger performance, and a more polished experience around shopify.',
    imageFile: 'Wearandsmile.png',
    href: 'https://wearandsmile.com',
    badge: 'Store',
    rating: 5,
    developmentDate: 'Jul 2017',
    categories: [
      'E-commerce'
    ],
    tags: [
      'Shopify'
    ],
    stackTags: [
      'Shopify'
    ]
  },
  {
    title: 'Stampli',
    description: 'Stampli is part of my portfolio as a commerce storefront project. I used Shopify to shape a cleaner interface, stronger performance, and a more polished experience around shopify.',
    imageFile: 'stampli.png',
    href: 'https://www.stampli.com',
    badge: 'Store',
    rating: 5,
    developmentDate: 'Jan 2025',
    categories: [
      'E-commerce'
    ],
    tags: [
      'Shopify'
    ],
    stackTags: [
      'Shopify'
    ]
  },
  {
    title: 'Scdealer',
    description: 'Scdealer is part of my portfolio as a commerce storefront project. I used Shopify to shape a cleaner interface, stronger performance, and a more polished experience around shopify.',
    imageFile: 'scdealer.png',
    href: 'https://scdealer.com',
    badge: 'Store',
    rating: 5,
    developmentDate: 'Nov 2017',
    categories: [
      'E-commerce'
    ],
    tags: [
      'Shopify'
    ],
    stackTags: [
      'Shopify'
    ]
  },
  {
    title: 'Moonworks',
    description: 'Moonworks is part of my portfolio as a commerce storefront project. I used Shopify to shape a cleaner interface, stronger performance, and a more polished experience around shopify.',
    imageFile: 'moonworks.png',
    href: 'https://www.moonworks.be',
    badge: 'Store',
    rating: 5,
    developmentDate: 'Aug 2019',
    categories: [
      'E-commerce'
    ],
    tags: [
      'Shopify'
    ],
    stackTags: [
      'Shopify'
    ]
  },
  {
    title: 'Las',
    description: 'Las is part of my portfolio as a commerce storefront project. I used Shopify to shape a cleaner interface, stronger performance, and a more polished experience around shopify.',
    imageFile: 'Las.png',
    href: 'http://las.pp.ua',
    badge: 'Store',
    rating: 5,
    developmentDate: 'Jan 2022',
    categories: [
      'E-commerce'
    ],
    tags: [
      'Shopify'
    ],
    stackTags: [
      'Shopify'
    ]
  },
  {
    title: 'Juwelier Wagner',
    description: 'Juwelier Wagner is part of my portfolio as a commerce storefront project. I used Shopify to shape a cleaner interface, stronger performance, and a more polished experience around shopify.',
    imageFile: 'juwelier-wagner.png',
    href: 'https://www.juwelier-wagner.at',
    badge: 'Store',
    rating: 5,
    developmentDate: 'Jan 2024',
    categories: [
      'E-commerce'
    ],
    tags: [
      'Shopify'
    ],
    stackTags: [
      'Shopify'
    ]
  },
  {
    title: 'Virtualfi',
    description: 'Virtualfi is part of my portfolio as a commerce storefront project. I used Shopify to shape a cleaner interface, stronger performance, and a more polished experience around shopify.',
    imageFile: 'virtualfi.png',
    href: 'https://virtualfi.com',
    badge: 'Store',
    rating: 5,
    developmentDate: 'Sep 2018',
    categories: [
      'E-commerce'
    ],
    tags: [
      'Shopify'
    ],
    stackTags: [
      'Shopify'
    ]
  },
  {
    title: 'Thehomesteadberry',
    description: 'Thehomesteadberry is part of my portfolio as a commerce storefront project. I used Shopify to shape a cleaner interface, stronger performance, and a more polished experience around shopify.',
    imageFile: 'thehomesteadberry.png',
    href: 'https://thehomesteadberry.com',
    badge: 'Store',
    rating: 5,
    developmentDate: 'Feb 2017',
    categories: [
      'E-commerce'
    ],
    tags: [
      'Shopify'
    ],
    stackTags: [
      'Shopify'
    ]
  },
  {
    title: 'Maybecyprus',
    description: 'Maybecyprus is part of my portfolio as a commerce storefront project. I used Shopify to shape a cleaner interface, stronger performance, and a more polished experience around UX Shopify.',
    imageFile: 'maybecyprus.png',
    href: 'https://www.maybecyprus.com',
    badge: 'Store',
    rating: 5,
    developmentDate: 'Feb 2018',
    categories: [
      'E-commerce'
    ],
    tags: [
      'UX Shopify',
      'Shopify'
    ],
    stackTags: [
      'Shopify'
    ],
    detailTags: [
      'UX Shopify'
    ]
  },
  {
    title: 'Pactflow',
    description: 'Landing is part of my portfolio as a commerce storefront project. I used Shopify to shape a cleaner interface, stronger performance, and a more polished experience around shopify.',
    imageFile: 'pactflow.png',
    href: 'https://pactflow.it/landing',
    badge: 'Store',
    rating: 5,
    developmentDate: 'Oct 2017',
    categories: [
      'E-commerce'
    ],
    tags: [
      'Shopify'
    ],
    stackTags: [
      'Shopify'
    ]
  },
  {
    title: 'Floor Land',
    description: 'Floor Land is part of my portfolio as a commerce storefront project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around shopify Shopify.',
    imageFile: 'floor-land.png',
    href: 'https://www.floor-land.co.uk',
    badge: 'Store',
    rating: 5,
    developmentDate: 'Apr 2022',
    categories: [
      'E-commerce'
    ],
    tags: [
      'shopify Shopify'
    ],
    detailTags: [
      'shopify Shopify'
    ]
  },
  {
    title: 'Gludvin',
    description: 'Danish ecommerce store.',
    imageFile: 'gludvin.png',
    href: 'https://www.gludvin.dk',
    badge: 'Store',
    rating: 5,
    developmentDate: 'Jul 2016',
    categories: [
      'E-commerce'
    ]
  },
  {
    title: 'Vegamar Bodegas',
    description: ') is a Spanish winery and gourmet e‑commerce site offering a wide range of wines, cavas, and gourmet products, along with winery visit experiences and tastings. I developed this site on Odoo, managing the full e‑commerce setup, product catalog, multilingual support, order processing, and seamless checkout, while ensuring responsive design and smooth backend integrations.',
    imageFile: 'vegamar.png',
    href: 'https://vegamar.es/en',
    badge: 'Store',
    rating: 5,
    developmentDate: 'Nov 2021',
    categories: [
      'E-commerce',
      'Business'
    ],
    tags: [
      'cavas',
      'and gourmet products'
    ],
    detailTags: [
      'cavas',
      'and gourmet products',
      'product catalog',
      'multilingual support'
    ]
  },
  {
    title: 'Thescentstories Fragrance  shop.',
    description: 'thescentstories Fragrance  shop.',
    imageFile: 'thescentstories.png',
    href: 'https://thescentstories.com',
    badge: 'Store',
    rating: 5,
    developmentDate: 'Jul 2024',
    categories: [
      'E-commerce'
    ]
  },
  {
    title: 'Showaiterdelights',
    description: '  – Sweets & treats online store.',
    imageFile: 'showaiterdelights.png',
    href: 'https://www.showaiterdelights.com',
    badge: 'AI',
    rating: 5,
    developmentDate: 'Dec 2021',
    categories: [
      'E-commerce',
      'AI'
    ]
  },
  {
    title: 'JEPC online shop.',
    description: 'JEPC online shop.',
    imageFile: 'jepc_online_shop.png',
    href: 'https://ecommerce.jepc-import.com',
    badge: 'Store',
    rating: 5,
    developmentDate: 'Apr 2025',
    categories: [
      'E-commerce'
    ],
    tags: [
      '   Import',
      'export online shop. odoo'
    ],
    detailTags: [
      '   Import',
      'export online shop. odoo'
    ]
  },
  {
    title: '   – Outdoor gear & ecommerce.',
    description: '  – Outdoor gear & ecommerce.',
    imageFile: 'arabianhunter.png',
    href: 'https://www.arabianhunter.com',
    badge: 'Store',
    rating: 4.8,
    developmentDate: 'Aug 2021',
    categories: [
      'E-commerce'
    ]
  },
  {
    title: 'Loughercontemporary',
    description: 'Loughercontemporary is part of my portfolio as a digital experience project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around odoo.',
    imageFile: 'loughercontemporary.png',
    href: 'https://www.loughercontemporary.com',
    badge: 'Featured',
    rating: 5,
    developmentDate: 'Jul 2018',
    categories: [
      'Business'
    ],
    tags: [
      'odoo'
    ],
    detailTags: [
      'odoo'
    ]
  },
  {
    title: 'Nextdooragency',
    description: 'Nextdooragency is part of my portfolio as a digital experience project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around odoo.',
    imageFile: 'nextdooragency.png',
    href: 'https://www.nextdooragency.be',
    badge: 'Featured',
    rating: 5,
    developmentDate: 'Nov 2020',
    categories: [
      'Agency'
    ],
    tags: [
      'odoo'
    ],
    detailTags: [
      'odoo'
    ]
  },
  {
    title: 'Home',
    description: 'Home is part of my portfolio as a digital experience project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around odoo.',
    imageFile: 'kasino330.png',
    href: 'https://kasino323.com/home',
    badge: 'Featured',
    rating: 5,
    developmentDate: 'Jul 2019',
    categories: [
      'Business'
    ],
    tags: [
      'odoo'
    ],
    detailTags: [
      'odoo'
    ]
  },
  {
    title: 'Idealofsweden',
    description: 'Idealofsweden is part of my portfolio as a digital experience project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around odoo.',
    imageFile: 'idealofsweden.png',
    href: 'https://idealofsweden.us',
    badge: 'Featured',
    rating: 5,
    developmentDate: 'Oct 2022',
    categories: [
      'Business'
    ],
    tags: [
      'odoo'
    ],
    detailTags: [
      'odoo'
    ]
  },
  {
    title: 'Cleanwashlaundry',
    description: 'Cleanwashlaundry is part of my portfolio as a digital experience project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around UX odoo.',
    imageFile: 'cleanwashlaundry.png',
    href: 'https://cleanwashlaundry.com',
    badge: 'Featured',
    rating: 4.6,
    developmentDate: 'Jul 2025',
    categories: [
      'Business'
    ],
    tags: [
      'UX odoo'
    ],
    detailTags: [
      'UX odoo'
    ]
  },
  {
    title: 'Larkfunding',
    description: 'Larkfunding is part of my portfolio as a digital experience project. I used React, Tailwind CSS to shape a cleaner interface, stronger performance, and a more polished experience around tailwindcss  odoo.',
    imageFile: 'larkfunding.png',
    href: 'https://larkfunding.com',
    badge: 'AI',
    rating: 5,
    developmentDate: 'Mar 2018',
    categories: [
      'AI',
      'Web Apps'
    ],
    tags: [
      'tailwindcss odoo',
      'React',
      'Tailwind CSS'
    ],
    stackTags: [
      'React',
      'Tailwind CSS'
    ],
    detailTags: [
      'tailwindcss odoo'
    ]
  },
  {
    title: 'Dolinskigroup',
    description: 'Dolinskigroup is part of my portfolio as a digital experience project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around UX odoo.',
    imageFile: 'dolinskigroup.png',
    href: 'https://dolinskigroup.com',
    badge: 'Featured',
    rating: 5,
    developmentDate: 'Mar 2019',
    categories: [
      'Business'
    ],
    tags: [
      'UX odoo'
    ],
    detailTags: [
      'UX odoo'
    ]
  },
  {
    title: 'Pureliteelectrical',
    description: 'Pureliteelectrical is part of my portfolio as a digital experience project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around odoo.',
    imageFile: 'pureliteelectrical.png',
    href: 'https://pureliteelectrical.com',
    badge: 'Featured',
    rating: 5,
    developmentDate: 'Jan 2023',
    categories: [
      'Business'
    ],
    tags: [
      'odoo'
    ],
    detailTags: [
      'odoo'
    ]
  },
  {
    title: 'Firstforsupport',
    description: 'Firstforsupport is part of my portfolio as a digital experience project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around UX odoo.',
    imageFile: 'firstforsupport.png',
    href: 'https://firstforsupport.co.uk',
    badge: 'Featured',
    rating: 5,
    developmentDate: 'Jul 2023',
    categories: [
      'Business'
    ],
    tags: [
      'UX odoo'
    ],
    detailTags: [
      'UX odoo'
    ]
  },
  {
    title: 'Laborsolutionservices',
    description: 'Laborsolutionservices is part of my portfolio as a digital experience project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around odoo.',
    imageFile: 'laborsolutionservices.png',
    href: 'https://www.laborsolutionservices.ca',
    badge: 'Featured',
    rating: 5,
    developmentDate: 'Dec 2023',
    categories: [
      'Business'
    ],
    tags: [
      'odoo'
    ],
    detailTags: [
      'odoo'
    ]
  },
  {
    title: 'Arealhomeaway',
    description: 'Arealhomeaway is part of my portfolio as a digital experience project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around odoo.',
    imageFile: 'arealhomeaway.png',
    href: 'https://arealhomeaway.com',
    badge: 'Featured',
    rating: 5,
    developmentDate: 'Nov 2019',
    categories: [
      'Business'
    ],
    tags: [
      'odoo'
    ],
    detailTags: [
      'odoo'
    ]
  },
  {
    title: 'Buggy Dubrovnik Reference Site',
    description: 'Buggy Dubrovnik Reference Site is a recommended service and portfolio reference saved in my portfolio for inspiration and benchmarking. It is not presented as shipped client work — I keep it as a reference for stronger structure, polish, and reusable UX ideas.',
    imageFile: 'buggy-dubrovnik.png',
    href: 'https://buggy-dubrovnik.com',
    badge: 'Theme',
    rating: 5,
    developmentDate: 'Dec 2025',
    entryType: 'theme',
    recommended: true,
    categories: [
      'Themes',
      'Portfolio',
      'Business'
    ],
    tags: [
      '3 WordPress'
    ],
    stackTags: [
      'Reference'
    ],
    detailTags: [
      '3 WordPress',
      'Reference',
      'Theme',
      'Portfolio'
    ],
    overview: 'This entry is a curated reference from buggy-dubrovnik.com, used to study content section clarity, lead-generation structure, and fast-loading layout decisions. I use it as design direction when shaping similar portfolio work, especially where clean structure and reusable patterns matter.',
    contribution: 'I did not build this site as client work. I saved it as a recommended reference to analyze portfolio inspiration, service page ideas, and content hierarchy before translating those ideas into my own implementations.',
    details: [
      'Reference type: recommended theme/demo entry, not shipped project work.',
      'Why it is useful: strong content section clarity, lead-generation structure, and fast-loading layout decisions.',
      'How I use it: to benchmark portfolio inspiration, service page ideas, and content hierarchy in future builds.'
    ]
  },
  {
    title: 'Octoro',
    description: 'Built a fast WordPress site with Magento integration, leveraging Elementor and Yoast SEO for content and SEO. The site includes smooth GSAP animations and advanced tracking via Google Tag Manager.',
    imageFile: 'Octoro.png',
    href: 'https://octoro.co.uk',
    badge: 'Store',
    rating: 5,
    developmentDate: 'Feb 2025',
    categories: [
      'E-commerce',
      'Agency',
      'Portfolio'
    ]
  },
  {
    title: 'Justmarrieddubrovnik',
    description: 'Built a fast WordPress site using Elementor with SEO setup via Yoast and performance boosted by WP Rocket. Tracking is',
    imageFile: 'justmarrieddubrovnik.png',
    href: 'https://justmarrieddubrovnik.com',
    badge: 'Featured',
    rating: 5,
    developmentDate: 'May 2024',
    categories: [
      'Agency',
      'Portfolio',
      'Business'
    ]
  },
  {
    title: 'Signagecrafts',
    description: 'Built a secure and fast Shopify store with multiple payment options and performance boosted by Cloudflare CDN and LazySizes.',
    imageFile: 'signagecrafts.png',
    href: 'https://signagecrafts.ca',
    badge: 'Fintech',
    rating: 5,
    developmentDate: 'Apr 2020',
    categories: [
      'E-commerce',
      'Finance',
      'Portfolio'
    ]
  },
  {
    title: '2seasons',
    description: 'Built a fast and personalized Shopify store with Magento integration, marketing tools like Klaviyo and tracking setup via Google',
    imageFile: '2seasons.png',
    href: 'https://2seasons.store',
    badge: 'Store',
    rating: 5,
    developmentDate: 'Apr 2018',
    categories: [
      'E-commerce',
      'Portfolio',
      'Business'
    ]
  },
  {
    title: 'One8',
    description: 'Developed a fast and conversion focused Shopify store with SEO Manager, Poptin for lead capture and performance',
    imageFile: 'one8.png',
    href: 'https://www.one8.co',
    badge: 'Store',
    rating: 5,
    developmentDate: 'May 2024',
    categories: [
      'E-commerce',
      'Agency',
      'Portfolio'
    ],
    tags: [
      '3. CMS Portfolio Shopify'
    ],
    detailTags: [
      '3. CMS Portfolio Shopify'
    ]
  },
  {
    title: 'Naturance',
    description: 'Built a fast Shopify store with payment options like Visa and Mastercard, optimized for speed using Cloudflare CDN and',
    imageFile: 'naturance.png',
    href: 'https://naturance.shop',
    badge: 'Fintech',
    rating: 5,
    developmentDate: 'Apr 2017',
    categories: [
      'E-commerce',
      'Finance',
      'Portfolio'
    ]
  },
  {
    title: 'Suenotattoo',
    description: 'Created a site using Wix with Wix eCommerce, integrated Google Analytics/Enhanced eCommerce and optimized with Google',
    imageFile: 'suenotattoo.png',
    href: 'https://www.suenotattoo.com',
    badge: 'Store',
    rating: 5,
    developmentDate: 'Jan 2021',
    categories: [
      'E-commerce',
      'Portfolio',
      'Business'
    ],
    tags: [
      'integrated Google Analytics'
    ],
    detailTags: [
      'integrated Google Analytics'
    ]
  },
  {
    title: 'Craydl',
    description: 'Built a site with WordPress/Wix, integrated Google Analytics/Facebook Pixel and optimized using Google Cloud CDN and',
    imageFile: 'craydl.png',
    href: 'https://www.craydl.com',
    rating: 5,
    developmentDate: 'Nov 2025',
    categories: [
      'Portfolio',
      'Business'
    ],
    tags: [
      'Built a site with WordPress',
      'integrated Google Analytics',
      'Wix'
    ],
    stackTags: [
      'Wix'
    ],
    detailTags: [
      'Built a site with WordPress',
      'integrated Google Analytics'
    ]
  },
  {
    title: 'Topmusicstudios',
    description: 'Built a site using Wix with Wix eCommerce, integrated with Google Cloud CDN and optimized for performance with GSAP and',
    imageFile: 'topmusicstudios.png',
    href: 'https://www.topmusicstudios.com',
    badge: 'App',
    rating: 5,
    developmentDate: 'May 2025',
    categories: [
      'E-commerce',
      'Portfolio'
    ]
  },
  {
    title: 'Onleyvisuals',
    description: 'Created a Wix eCommerce site optimized with Google Cloud CDN, Facebook Pixel for tracking and enhanced performance using',
    imageFile: 'onleyvisuals.png',
    href: 'https://www.onleyvisuals.com',
    badge: 'Store',
    rating: 4.6,
    developmentDate: 'Nov 2019',
    categories: [
      'E-commerce',
      'Portfolio',
      'Business'
    ]
  },
  {
    title: 'Boscomonte',
    description: 'Built an E-commerce store with WooCommerce, Google Analytics , Facebook Pixel and optimized performance using LazySizes',
    imageFile: 'boscomonte.png',
    href: 'https://boscomonte.si',
    badge: 'Store',
    rating: 5,
    developmentDate: 'Mar 2025',
    categories: [
      'E-commerce',
      'Portfolio',
      'Business'
    ],
    tags: [
      'Google Analytics'
    ],
    detailTags: [
      'Google Analytics'
    ]
  },
  {
    title: 'Siani',
    description: 'Developed an E-commerce store using Woocommerce, Elementor, and Slider Revolution for galleries optimized with Cloudflare',
    imageFile: 'siani.png',
    href: 'https://siani.com.au',
    badge: 'Store',
    rating: 5,
    developmentDate: 'Jun 2020',
    categories: [
      'E-commerce',
      'Portfolio',
      'Business'
    ],
    tags: [
      'Elementor'
    ],
    stackTags: [
      'Elementor'
    ]
  },
  {
    title: 'Lookwhosoutdoorsshop',
    description: 'Built an E-commerce store with WooCommerce, Elementor, integrated MailChimp for email marketing and optimized',
    imageFile: 'lookwhosoutdoors.png',
    href: 'https://lookwhosoutdoorsshop.com',
    badge: 'AI',
    rating: 5,
    developmentDate: 'Jul 2019',
    categories: [
      'E-commerce',
      'AI',
      'Portfolio'
    ],
    tags: [
      'Elementor'
    ],
    stackTags: [
      'Elementor'
    ]
  },
  {
    title: 'Az Livingspaces',
    description: 'Developed an E-commerce store with WooCommerce, Elementor, integrated Google Analytics & Facebook Pixel and added interactive features using Slider Revolution and Contact Form 7.',
    imageFile: 'az-livingspaces.png',
    href: 'https://az-livingspaces.com',
    badge: 'Store',
    rating: 5,
    developmentDate: 'Oct 2020',
    categories: [
      'E-commerce',
      'Portfolio',
      'Business'
    ],
    tags: [
      'Elementor'
    ],
    stackTags: [
      'Elementor'
    ]
  },
  {
    title: 'Organiclabpk',
    description: 'Built an E-commerce store with WooCommerce, integrated TikTok Pixel, Google Analytics & Facebook Pixel and implemented',
    imageFile: 'organiclabpk.png',
    href: 'https://organiclabpk.com',
    badge: 'Store',
    rating: 5,
    developmentDate: 'May 2018',
    categories: [
      'E-commerce',
      'Portfolio',
      'Business'
    ],
    tags: [
      'integrated TikTok Pixel'
    ],
    detailTags: [
      'integrated TikTok Pixel'
    ]
  },
  {
    title: 'Pure Research Companion',
    description: 'Pure Research Companion is part of my portfolio as a commerce storefront project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around lovable.ai Ecommerce-Websites.',
    imageFile: 'Peptana.png',
    href: 'https://pure-research-companion.lovable.app',
    badge: 'AI',
    rating: 5,
    developmentDate: 'Aug 2016',
    categories: [
      'E-commerce',
      'AI',
      'Business'
    ]
  },
  {
    title: 'Ceremonycoffee',
    description: 'Ceremonycoffee is part of my portfolio as a commerce storefront project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around lovable.ai Ecommerce-Websites.',
    imageFile: 'ceremonycoffee.png',
    href: 'https://ceremonycoffee.com',
    badge: 'AI',
    rating: 5,
    developmentDate: 'Apr 2023',
    categories: [
      'E-commerce',
      'AI',
      'Business'
    ]
  },
  {
    title: 'Dogpatchlabs',
    description: 'Dogpatchlabs is part of my portfolio as a commerce storefront project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around lovable.ai Ecommerce-Websites.',
    imageFile: 'dogpatchlabs.png',
    href: 'https://dogpatchlabs.com',
    badge: 'AI',
    rating: 5,
    developmentDate: 'Nov 2020',
    categories: [
      'E-commerce',
      'AI',
      'Business'
    ]
  },
  {
    title: 'Lamotion',
    description: 'Lamotion is part of my portfolio as a commerce storefront project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around lovable.ai Ecommerce-Websites.',
    imageFile: 'lamotion.png',
    href: 'https://lamotion.com',
    badge: 'AI',
    rating: 5,
    developmentDate: 'Jan 2022',
    categories: [
      'E-commerce',
      'AI',
      'Business'
    ]
  },
  {
    title: 'Clivewestcottphotography',
    description: 'Clivewestcottphotography is part of my portfolio as a commerce storefront project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around lovable.ai Ecommerce-Websites.',
    imageFile: 'clivewestcottphotography.png',
    href: 'https://www.clivewestcottphotography.co.uk',
    badge: 'AI',
    rating: 5,
    developmentDate: 'Dec 2025',
    categories: [
      'E-commerce',
      'AI',
      'Business'
    ]
  },
  {
    title: 'Cruiseinsurancequotes',
    description: 'Cruiseinsurancequotes is part of my portfolio as a commerce storefront project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around lovable.ai Ecommerce-Websites.',
    imageFile: 'cruiseinsurancequotes.png',
    href: 'https://www.cruiseinsurancequotes.com.au',
    badge: 'AI',
    rating: 5,
    developmentDate: 'Aug 2020',
    categories: [
      'E-commerce',
      'Health',
      'AI'
    ]
  },
  {
    title: 'Originalisart',
    description: 'Originalisart is part of my portfolio as a commerce storefront project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around Update Ecommerce-Websites.',
    imageFile: 'originalisart.png',
    href: 'https://originalisart.com',
    badge: 'Store',
    rating: 5,
    developmentDate: 'Jun 2018',
    categories: [
      'E-commerce',
      'Business'
    ],
    tags: [
      'Update Ecommerce-Websites'
    ],
    detailTags: [
      'Update Ecommerce-Websites'
    ]
  },
  {
    title: 'B10value',
    description: 'B10value is part of my portfolio as a commerce storefront project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around Poland Update Ecommerce-Websites.',
    imageFile: 'b10value.png',
    href: 'https://b10value.eu',
    badge: 'Store',
    rating: 5,
    developmentDate: 'Dec 2018',
    categories: [
      'E-commerce',
      'Business'
    ]
  },
  {
    title: 'Lulus',
    description: 'Lulus is part of my portfolio as a commerce storefront project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around Update Ecommerce-Websites.',
    imageFile: 'lulus.png',
    href: 'https://www.lulus.com',
    badge: 'Store',
    rating: 5,
    developmentDate: 'Jul 2023',
    categories: [
      'E-commerce',
      'Business'
    ],
    tags: [
      'Update Ecommerce-Websites'
    ],
    detailTags: [
      'Update Ecommerce-Websites'
    ]
  },
  {
    title: 'Mango',
    description: 'Mango is part of my portfolio as a commerce storefront project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around Update Ecommerce-Websites.',
    imageFile: 'mango.png',
    href: 'https://www.mango.com',
    badge: 'Store',
    rating: 5,
    developmentDate: 'Sep 2017',
    categories: [
      'E-commerce',
      'Business'
    ],
    tags: [
      'Update Ecommerce-Websites'
    ],
    detailTags: [
      'Update Ecommerce-Websites'
    ]
  },
  {
    title: 'Tsjesusministries',
    description: 'Tsjesusministries is part of my portfolio as a commerce storefront project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around Update Ecommerce-Websites.',
    imageFile: 'tsjesusministries.png',
    href: 'https://tsjesusministries.base44.app',
    badge: 'Store',
    rating: 5,
    developmentDate: 'Oct 2025',
    categories: [
      'E-commerce',
      'Business'
    ],
    tags: [
      'Update Ecommerce-Websites'
    ],
    detailTags: [
      'Update Ecommerce-Websites'
    ]
  },
  {
    title: 'Scandinavian Website Design Ideas',
    description: 'Scandinavian Website Design Ideas is a recommended commerce layout direction saved in my portfolio for inspiration and benchmarking. It is not presented as shipped client work — I keep it as a reference for stronger structure, polish, and reusable UX ideas.',
    imageFile: 'Scandinavian .png',
    href: 'https://no.pinterest.com/ideas/scandinavian-website-design/960302836783',
    badge: 'Theme',
    rating: 5,
    developmentDate: 'Aug 2017',
    entryType: 'theme',
    recommended: true,
    categories: [
      'Themes',
      'E-commerce',
      'Business'
    ],
    tags: [
      'Update Ecommerce-Websites'
    ],
    stackTags: [
      'Reference'
    ],
    detailTags: [
      'Update Ecommerce-Websites',
      'Reference',
      'Theme',
      'E-commerce'
    ],
    overview: 'This entry is a curated reference from no.pinterest.com, used to study category navigation, merchandising hierarchy, and conversion-focused product pages. I use it as design direction when shaping similar portfolio work, especially where clean structure and reusable patterns matter.',
    contribution: 'I did not build this site as client work. I saved it as a recommended reference to analyze storefront patterns, product page structure, and shopping flow inspiration before translating those ideas into my own implementations.',
    details: [
      'Reference type: recommended theme/demo entry, not shipped project work.',
      'Why it is useful: strong category navigation, merchandising hierarchy, and conversion-focused product pages.',
      'How I use it: to benchmark storefront patterns, product page structure, and shopping flow inspiration in future builds.'
    ]
  },
  {
    title: 'Ljosland Optikk',
    description: 'Ljosland Optikk is part of my portfolio as a commerce storefront project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around Update Ecommerce-Websites.',
    imageFile: 'ljosland-optikk.png',
    href: 'https://www.ljosland-optikk.no',
    badge: 'Store',
    rating: 5,
    developmentDate: 'Nov 2016',
    categories: [
      'E-commerce',
      'Business'
    ],
    tags: [
      'Update Ecommerce-Websites'
    ],
    detailTags: [
      'Update Ecommerce-Websites'
    ]
  },
  {
    title: 'Vagle Optikk',
    description: 'Vagle Optikk is part of my portfolio as a commerce storefront project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around Update Ecommerce-Websites.',
    imageFile: 'vagle-optikk.png',
    href: 'https://www.vagle-optikk.no/#',
    badge: 'Store',
    rating: 5,
    developmentDate: 'Aug 2024',
    categories: [
      'E-commerce',
      'Business'
    ],
    tags: [
      'Update Ecommerce-Websites'
    ],
    detailTags: [
      'Update Ecommerce-Websites'
    ]
  },
  {
    title: 'Optiker Grogh',
    description: 'Optikergkrogh is part of my portfolio as a commerce storefront project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around Update Ecommerce-Websites.',
    imageFile: 'optikergkrogh.png',
    href: 'https://www.optikergkrogh.no',
    badge: 'Store',
    rating: 5,
    developmentDate: 'Jun 2022',
    categories: [
      'E-commerce',
      'Business'
    ],
    tags: [
      'Update Ecommerce-Websites'
    ],
    detailTags: [
      'Update Ecommerce-Websites'
    ]
  },
  {
    title: 'Havblikk Optikk',
    description: 'Havblikk Optikk is part of my portfolio as a commerce storefront project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around Update Ecommerce-Websites.',
    imageFile: 'havblikk-optikk.png',
    href: 'https://www.havblikk-optikk.no',
    badge: 'Store',
    rating: 5,
    developmentDate: 'Jul 2021',
    categories: [
      'E-commerce',
      'Business'
    ],
    tags: [
      'Update Ecommerce-Websites'
    ],
    detailTags: [
      'Update Ecommerce-Websites'
    ]
  },
  {
    title: 'Nyttsyn',
    description: 'Nyttsyn is part of my portfolio as a commerce storefront project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around Update Ecommerce-Websites.',
    imageFile: 'nyttsyn.png',
    href: 'https://www.nyttsyn.no',
    badge: 'Store',
    rating: 5,
    developmentDate: 'Feb 2022',
    categories: [
      'E-commerce',
      'Business'
    ],
    tags: [
      'Update Ecommerce-Websites'
    ],
    detailTags: [
      'Update Ecommerce-Websites'
    ]
  },
  {
    title: 'Optikkhuset',
    description: 'Optikkhuset is part of my portfolio as a commerce storefront project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around Update Ecommerce-Websites.',
    imageFile: 'optikkhuset.png',
    href: 'https://optikkhuset.no',
    badge: 'Store',
    rating: 5,
    developmentDate: 'Aug 2021',
    categories: [
      'E-commerce',
      'Business'
    ],
    tags: [
      'Update Ecommerce-Websites'
    ],
    detailTags: [
      'Update Ecommerce-Websites'
    ]
  },
  {
    title: 'Bolersynssenter',
    description: 'Bolersynssenter is part of my portfolio as a commerce storefront project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around Update Ecommerce-Websites.',
    imageFile: 'bolersynssenter.png',
    href: 'https://www.bolersynssenter.no',
    badge: 'Store',
    rating: 5,
    developmentDate: 'Jun 2017',
    categories: [
      'E-commerce',
      'Business'
    ],
    tags: [
      'Update Ecommerce-Websites'
    ],
    detailTags: [
      'Update Ecommerce-Websites'
    ]
  },
  {
    title: 'SR Optikk',
    description: 'Sroptikk is part of my portfolio as a commerce storefront project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around Update Ecommerce-Websites.',
    imageFile: 'sroptikk.png',
    href: 'https://sroptikk.no',
    badge: 'Store',
    rating: 5,
    developmentDate: 'Jan 2018',
    categories: [
      'E-commerce',
      'Business'
    ],
    tags: [
      'Update Ecommerce-Websites'
    ],
    detailTags: [
      'Update Ecommerce-Websites'
    ]
  },
  {
    title: 'Token Creator',
    description: 'Token Creator is part of my portfolio as a commerce storefront project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around {blockchain Ecommerce-Websites.',
    imageFile: 'token-creator.png',
    href: 'https://fluxbeam.xyz/token-creator',
    badge: 'AI',
    rating: 4.9,
    developmentDate: 'Oct 2025',
    categories: [
      'Finance',
      'E-commerce',
      'AI'
    ]
  },
  {
    title: 'Betthrob',
    description: 'Betthrob is part of my portfolio as a commerce storefront project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around {blockchain Ecommerce-Websites.',
    imageFile: 'betthrob.png',
    href: 'https://betthrob.com',
    badge: 'AI',
    rating: 5,
    developmentDate: 'Nov 2021',
    categories: [
      'Finance',
      'E-commerce',
      'AI'
    ]
  },
  {
    title: 'Dexlab',
    description: 'Dexlab is part of my portfolio as a commerce storefront project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around {blockchain Ecommerce-Websites.',
    imageFile: 'dexlab.png',
    href: 'https://www.dexlab.space',
    badge: 'AI',
    rating: 4.9,
    developmentDate: 'Nov 2025',
    categories: [
      'Finance',
      'E-commerce',
      'AI'
    ]
  },
  {
    title: 'Sports',
    description: 'Sports is part of my portfolio as a commerce storefront project. I used modern frontend tooling to shape a cleaner interface, stronger performance, and a more polished experience around {blockchain Ecommerce-Websites.',
    imageFile: 'hattrick247.png',
    href: 'https://hattrick247.com',
    badge: 'AI',
    rating: 5,
    developmentDate: 'Sep 2016',
    categories: [
      'Finance',
      'E-commerce',
      'AI'
    ]
  },
  {
    title: 'Electro Skatewear Theme Demo',
    description: 'Electro Skatewear Theme Demo is a recommended commerce layout direction saved in my portfolio for inspiration and benchmarking. It is not presented as shipped client work — I keep it as a reference for stronger structure, polish, and reusable UX ideas.',
    imageFile: 'electro.png',
    href: 'https://themes.shopify.com/themes/electro/presets/skatewear?surface_detail=clothing&surface_inter_position=5&surface_intra_position=11&surface_type=industry',
    badge: 'Theme',
    rating: 5,
    developmentDate: 'Dec 2024',
    entryType: 'theme',
    recommended: true,
    categories: [
      'Themes',
      'E-commerce',
      'Business'
    ],
    tags: [
      'Theme Ecommerce-Websites'
    ],
    stackTags: [
      'Reference'
    ],
    detailTags: [
      'Theme Ecommerce-Websites',
      'Reference',
      'Theme',
      'E-commerce'
    ],
    overview: 'This entry is a curated reference from themes.shopify.com, used to study category navigation, merchandising hierarchy, and conversion-focused product pages. I use it as design direction when shaping similar portfolio work, especially where clean structure and reusable patterns matter.',
    contribution: 'I did not build this site as client work. I saved it as a recommended reference to analyze storefront patterns, product page structure, and shopping flow inspiration before translating those ideas into my own implementations.',
    details: [
      'Reference type: recommended theme/demo entry, not shipped project work.',
      'Why it is useful: strong category navigation, merchandising hierarchy, and conversion-focused product pages.',
      'How I use it: to benchmark storefront patterns, product page structure, and shopping flow inspiration in future builds.'
    ]
  },
  {
    title: 'Goape',
    description: 'Goape is a recommended activity and attraction website direction saved in my portfolio for inspiration and benchmarking. It is not presented as shipped client work — I keep it as a reference for stronger structure, polish, and reusable UX ideas.',
    imageFile: 'goape.png',
    href: 'https://goape.co.uk',
    badge: 'Theme',
    rating: 5,
    developmentDate: 'Jan 2024',
    entryType: 'theme',
    recommended: true,
    categories: [
      'Themes',
      'E-commerce',
      'Business'
    ],
    stackTags: [
      'Reference'
    ],
    detailTags: [
      'Reference',
      'Theme',
      'Activity'
    ],
    overview: 'This entry is a curated reference from goape.co.uk, used to study energetic landing sections, clear booking pathways, and high-impact hero treatment. I use it as design direction when shaping similar portfolio work, especially where clean structure and reusable patterns matter.',
    contribution: 'I did not build this site as client work. I saved it as a recommended reference to analyze landing page inspiration, conversion layout ideas, and family activity UX before translating those ideas into my own implementations.',
    details: [
      'Reference type: recommended theme/demo entry, not shipped project work.',
      'Why it is useful: strong energetic landing sections, clear booking pathways, and high-impact hero treatment.',
      'How I use it: to benchmark landing page inspiration, conversion layout ideas, and family activity UX in future builds.'
    ]
  },
  {
    title: 'Flipout',
    description: 'Flipout is a recommended activity and attraction website direction saved in my portfolio for inspiration and benchmarking. It is not presented as shipped client work — I keep it as a reference for stronger structure, polish, and reusable UX ideas.',
    imageFile: 'flipout.png',
    href: 'https://www.flipout.co.uk',
    badge: 'Theme',
    rating: 5,
    developmentDate: 'Nov 2019',
    entryType: 'theme',
    recommended: true,
    categories: [
      'Themes',
      'E-commerce',
      'Business'
    ],
    stackTags: [
      'Reference'
    ],
    detailTags: [
      'Reference',
      'Theme',
      'Activity'
    ],
    overview: 'This entry is a curated reference from flipout.co.uk, used to study energetic landing sections, clear booking pathways, and high-impact hero treatment. I use it as design direction when shaping similar portfolio work, especially where clean structure and reusable patterns matter.',
    contribution: 'I did not build this site as client work. I saved it as a recommended reference to analyze landing page inspiration, conversion layout ideas, and family activity UX before translating those ideas into my own implementations.',
    details: [
      'Reference type: recommended theme/demo entry, not shipped project work.',
      'Why it is useful: strong energetic landing sections, clear booking pathways, and high-impact hero treatment.',
      'How I use it: to benchmark landing page inspiration, conversion layout ideas, and family activity UX in future builds.'
    ]
  },
  {
    title: 'Interpret Reference Site',
    description: 'Interpret Reference Site is a recommended commerce layout direction saved in my portfolio for inspiration and benchmarking. It is not presented as shipped client work — I keep it as a reference for stronger structure, polish, and reusable UX ideas.',
    imageFile: 'interpret.png',
    href: 'https://interpret.la',
    badge: 'Theme',
    rating: 4.9,
    developmentDate: 'Sep 2024',
    entryType: 'theme',
    recommended: true,
    categories: [
      'Themes',
      'E-commerce',
      'Business'
    ],
    tags: [
      'Woocommerce  Company',
      'Divi'
    ],
    stackTags: [
      'Divi',
      'Reference'
    ],
    detailTags: [
      'Woocommerce  Company',
      'Reference',
      'Theme',
      'E-commerce'
    ],
    overview: 'This entry is a curated reference from interpret.la, used to study category navigation, merchandising hierarchy, and conversion-focused product pages. I use it as design direction when shaping similar portfolio work, especially where clean structure and reusable patterns matter.',
    contribution: 'I did not build this site as client work. I saved it as a recommended reference to analyze storefront patterns, product page structure, and shopping flow inspiration before translating those ideas into my own implementations.',
    details: [
      'Reference type: recommended theme/demo entry, not shipped project work.',
      'Why it is useful: strong category navigation, merchandising hierarchy, and conversion-focused product pages.',
      'How I use it: to benchmark storefront patterns, product page structure, and shopping flow inspiration in future builds.'
    ]
  },
  {
    title: 'Social Coffee Reference Site',
    description: 'Social Coffee Reference Site is a recommended commerce layout direction saved in my portfolio for inspiration and benchmarking. It is not presented as shipped client work — I keep it as a reference for stronger structure, polish, and reusable UX ideas.',
    imageFile: 'socialcoffee.png',
    href: 'https://www.socialcoffee.com',
    badge: 'Theme',
    rating: 5,
    developmentDate: 'Nov 2018',
    entryType: 'theme',
    recommended: true,
    categories: [
      'Themes',
      'E-commerce',
      'Business'
    ],
    tags: [
      'Woocommerce  Coffee store',
      'Divi'
    ],
    stackTags: [
      'Divi',
      'Reference'
    ],
    detailTags: [
      'Woocommerce  Coffee store',
      'Reference',
      'Theme',
      'E-commerce'
    ],
    overview: 'This entry is a curated reference from socialcoffee.com, used to study category navigation, merchandising hierarchy, and conversion-focused product pages. I use it as design direction when shaping similar portfolio work, especially where clean structure and reusable patterns matter.',
    contribution: 'I did not build this site as client work. I saved it as a recommended reference to analyze storefront patterns, product page structure, and shopping flow inspiration before translating those ideas into my own implementations.',
    details: [
      'Reference type: recommended theme/demo entry, not shipped project work.',
      'Why it is useful: strong category navigation, merchandising hierarchy, and conversion-focused product pages.',
      'How I use it: to benchmark storefront patterns, product page structure, and shopping flow inspiration in future builds.'
    ]
  },
  {
    title: 'Elio Clothing',
    description: 'Elio Clothing is a recommended commerce layout direction saved in my portfolio for inspiration and benchmarking. It is not presented as shipped client work — I keep it as a reference for stronger structure, polish, and reusable UX ideas.',
    imageFile: 'elioclothing.png',
    href: 'http://elioclothing.com',
    badge: 'Theme',
    rating: 5,
    developmentDate: 'Mar 2019',
    entryType: 'theme',
    recommended: true,
    categories: [
      'Themes',
      'E-commerce',
      'Business'
    ],
    tags: [
      'Woocommerce  clothing store'
    ],
    stackTags: [
      'Reference'
    ],
    detailTags: [
      'Woocommerce  clothing store',
      'Reference',
      'Theme',
      'E-commerce'
    ],
    overview: 'This entry is a curated reference from elioclothing.com, used to study category navigation, merchandising hierarchy, and conversion-focused product pages. I use it as design direction when shaping similar portfolio work, especially where clean structure and reusable patterns matter.',
    contribution: 'I did not build this site as client work. I saved it as a recommended reference to analyze storefront patterns, product page structure, and shopping flow inspiration before translating those ideas into my own implementations.',
    details: [
      'Reference type: recommended theme/demo entry, not shipped project work.',
      'Why it is useful: strong category navigation, merchandising hierarchy, and conversion-focused product pages.',
      'How I use it: to benchmark storefront patterns, product page structure, and shopping flow inspiration in future builds.'
    ]
  }
];

export const siteContent: SiteContent = {
  name: 'Rico Navarro Pasion',
  role: 'Full-stack developer crafting modern web apps, blockchain integrations, and AI-powered automation.',
  heroLead: "LET'S BUILD SOMETHING AWESOME TOGETHER!",
  aboutTitle: '< About Me >',
  about: [
  'Guided by curiosity (and just a bit of stubborn perseverance), I build software that actually makes life easier instead of harder — whether it’s sleek web apps with React and Node, smart contracts in Solidity and Rust, or AI-powered trading bots that think faster than I do.',
  'For me, technology isn’t just code — it’s about bridging gaps, sparking change, and giving people that ‘wow, this actually works!’ moment.'
],
  availability: "I'm available for freelancing.",
  projectCategories: [
  {
    id: 'all',
    label: 'All',
    description: 'Browse every project',
    group: 'system',
    order: 0
  },
  {
    id: 'e-commerce',
    label: 'E-commerce',
    aliases: [
      'ecommerce',
      'store',
      'shop'
    ],
    group: 'solution',
    order: 10
  },
  {
    id: 'finance',
    label: 'Finance',
    aliases: [
      'fintech',
      'payments',
      'trading'
    ],
    group: 'industry',
    order: 20
  },
  {
    id: 'web-apps',
    label: 'Web Apps',
    aliases: [
      'web apps',
      'web app'
    ],
    group: 'solution',
    order: 30
  },
  {
    id: 'business',
    label: 'Business',
    group: 'industry',
    order: 40
  },
  {
    id: 'health',
    label: 'Health',
    aliases: [
      'medical',
      'fitness'
    ],
    group: 'industry',
    order: 50
  },
  {
    id: 'real-estate',
    label: 'Real Estate',
    aliases: [
      'real estate',
      'property'
    ],
    group: 'industry',
    order: 60
  },
  {
    id: 'ai',
    label: 'AI',
    aliases: [
      'artificial intelligence'
    ],
    group: 'solution',
    order: 70
  },
  {
    id: 'automation',
    label: 'Automation',
    group: 'solution',
    order: 80
  },
  {
    id: 'mobile',
    label: 'Mobile',
    aliases: [
      'apps'
    ],
    group: 'platform',
    order: 90
  },
  {
    id: 'hospitality',
    label: 'Hospitality',
    aliases: [
      'hotel',
      'booking',
      'travel stay'
    ],
    group: 'industry',
    order: 100
  },
  {
    id: 'travel',
    label: 'Travel',
    group: 'industry',
    order: 110
  },
  {
    id: 'education',
    label: 'Education',
    aliases: [
      'learning',
      'school'
    ],
    group: 'industry',
    order: 120
  },
  {
    id: 'gaming',
    label: 'Gaming',
    aliases: [
      'game'
    ],
    group: 'industry',
    order: 130
  },
  {
    id: 'agency',
    label: 'Agency',
    aliases: [
      'marketing agency'
    ],
    group: 'industry',
    order: 140
  },
  {
    id: 'saas',
    label: 'SaaS',
    group: 'solution',
    order: 150
  },
  {
    id: 'themes',
    label: 'Themes',
    aliases: [
      'demo',
      'inspiration',
      'reference',
      'template',
      'theme'
    ],
    group: 'asset',
    order: 160,
    description: 'Recommended themes, demos, and design references used for inspiration — not shipped client work.'
  },
  {
    id: 'portfolio',
    label: 'Portfolio',
    group: 'asset',
    order: 170
  }
],
  projects: rawProjects.map(project),
  skills: [
  {
    name: 'React',
    icon: '/assets/skills/react.svg'
  },
  {
    name: 'Next.js',
    icon: '/assets/skills/nextjs.webp'
  },
  {
    name: 'Vue',
    icon: '/assets/skills/vue.webp'
  },
  {
    name: 'Angular',
    icon: '/assets/skills/angular.webp'
  },
  {
    name: 'JavaScript',
    icon: '/assets/skills/javascript.svg'
  },
  {
    name: 'TypeScript',
    icon: '/assets/skills/typescript.svg'
  },
  {
    name: 'Python',
    icon: '/assets/skills/python.webp'
  },
  {
    name: 'Dart',
    icon: '/assets/skills/dart.svg'
  },
  {
    name: 'HTML',
    icon: '/assets/skills/html.svg'
  },
  {
    name: 'CSS',
    icon: '/assets/skills/css.svg'
  },
  {
    name: 'Tailwind CSS',
    icon: '/assets/skills/tailwindcss.jpg'
  },
  {
    name: 'SASS',
    icon: '/assets/skills/sass.svg'
  },
  {
    name: 'Redux Toolkit',
    icon: '/assets/skills/redux.svg'
  },
  {
    name: 'Node.js',
    icon: '/assets/skills/nodejs.svg'
  },
  {
    name: 'Express',
    icon: '/assets/skills/express.svg'
  },
  {
    name: 'Socket.io',
    icon: '/assets/skills/socket-io.webp'
  },
  {
    name: 'NestJS',
    icon: '/assets/skills/nestjs.svg'
  },
  {
    name: 'Solidity',
    icon: '/assets/skills/flutter.svg'
  },
  {
    name: 'Rust',
    icon: '/assets/skills/rust.webp'
  },
  {
    name: 'DApp',
    icon: '/assets/skills/dapps.webp'
  },
  {
    name: 'Solana',
    icon: '/assets/skills/solana.webp'
  },
  {
    name: 'Ethereum',
    icon: '/assets/skills/ethereum.webp'
  },
  {
    name: 'Flutter',
    icon: '/assets/skills/flutter.svg'
  },
  {
    name: 'GetX',
    icon: '/assets/skills/getx.webp'
  },
  {
    name: 'MongoDB',
    icon: '/assets/skills/mongodb.svg'
  },
  {
    name: 'PostgreSQL',
    icon: '/assets/skills/postgresql.svg'
  },
  {
    name: 'MySQL',
    icon: '/assets/skills/mysql.svg'
  },
  {
    name: 'Docker',
    icon: '/assets/skills/docker.webp'
  },
  {
    name: 'AWS',
    icon: '/assets/skills/aws.svg'
  },
  {
    name: 'Git',
    icon: '/assets/skills/git.svg'
  },
  {
    name: 'GitHub',
    icon: '/assets/skills/github.svg'
  },
  {
    name: 'Firebase',
    icon: '/assets/skills/firebase.svg'
  },
  {
    name: 'Ubuntu',
    icon: '/assets/skills/ubuntu.webp'
  },
  {
    name: 'Problem Solving',
    icon: '/assets/skills/logical-thinking.webp'
  },
  {
    name: 'Collaboration',
    icon: '/assets/skills/collaboration.webp'
  },
  {
    name: 'Analytical Skills',
    icon: '/assets/skills/analytical-skills.webp'
  }
],
  contact: {
  email: 'hello@yourdomain.com',
  location: 'Remote · Available worldwide',
  calendarUrl: '#',
  githubUrl: '#',
  linkedinUrl: '#'
},
  profileImage: '/assets/profile/portrait.png',
};