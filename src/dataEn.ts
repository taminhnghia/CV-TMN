import {
  PersonalInfo,
  ExpertiseArea,
  CompetencyGroup,
  WorkExperience,
  EducationDetail,
  ProfessionalAchievement
} from './types';

export const personalInfo: PersonalInfo = {
  name: "Ta Minh Nghia",
  title: "Founder | Managing Partner | Chief Executive Officer | Capital Advisor | Executive Lecturer",
  titleEnglish: "Founder | Managing Partner | Chief Executive Officer | Capital Advisor | Executive Lecturer",
  phone: "+84 91 331 9912",
  email: "taminhnghia.com@gmail.com",
  address: "",
  linkedin: "",
  website: "agcapital.vn"
};

export const bioSummary: string[] = [
  "With over 20 years of hands-on executive and business development experience scaling large operations in Vietnam, Mr. Ta Minh Nghia positions himself as a active Founder, senior executive, Capital Advisor, and executive management lecturer. Since 2024, he has dedicated his full expertise to growing AG Invest and AG Capital Advisory, a premium boutique firm specializing in corporate governance, M&A transactions, and capital structuring.",
  "Possessing a solid and extensive operational background, his leadership spans optimizing large-scale express delivery services, directing mobile coffee chains exceeding 100 carts, to managing nationwide FMCG distribution networks (cosmetics, coffee, F&B, organic rice, and raw essentials). Notable milestones include raising growth equity for ORI JSC and providing domestic market strategy counseling for Phuc Sinh Consumer Corporation / K Coffee in 2024.",
  "His transformative leadership is deeply demonstrated in building consumer-tech retail ecosystems: managing and leading UMALL, a B2B2C distribution digitization platform from 2020 to 2025 that digitized over 7,500 traditional mom-and-pop grocery stores and deployed 300 branded display shelving units. Additionally, he founded and continues to grow the NEXA Consumer Ecosystem since 2024, fusing Products, Commerce, Community, and a digitized Loyalty/Rewards Platform.",
  "Parallel to his operational career, he has spent over 20 years (since 2004) teaching and mentoring Ivy League-level MBA and postgraduate programs at top institutions. Combining raw battlefield executive experience with elite academic models (Columbia University) allows him to deliver actionable, highly intuitive frameworks for modern founders.",
  "Core domains of excellence: Business model design, Route-to-Market (RTM) strategy, wholesale & retail channel digitization, salesforce management, raw materials procurement, supply chain optimization, brand positioning, Corporate Governance standardization, preparing fundraising assets (Investor-Ready), and post-investment board advisory support."
];

export const philosophy = {
  quote: "Good capital begins with good governance. Lasting value begins beyond the round.",
  author: "Ta Minh Nghia",
  description: "Good and premium capital only flows into transparent, exceptionally structured systems. The true value creation of an investment transaction lies not in the fundraising round itself, but throughout the rigorous post-investment journey of reinforcing organizational resilience and operational competency."
};

export const objective = {
  title: "Career Objectives & Strategic Vision",
  paragraphs: [
    "Establish and scale AG Invest and AG Capital Advisory as the premier boutique investment, capital advisory, M&A, and corporate governance consulting platform for Next-Gen Consumer companies in Vietnam.",
    "Serve as a trusted boardroom partner and long-term advisor for Founders and CEOs, standardizing business models, optimizing procurement, refining domestic and international supply chains, and elevating corporate governance to match global standards.",
    "Lead the digitalization of traditional business operations into interactive consumer-tech capabilities, driving market yield and maximizing long-term valuation beyond fundraising rounds. Guiding principle: 'Good capital begins with good governance. Lasting value begins beyond the round.'"
  ]
};

export const expertiseAreas: ExpertiseArea[] = [
  {
    id: "fmcg",
    title: "FMCG — Fast-Moving Consumer Goods",
    titleEnglish: "Fast-Moving Consumer Goods",
    description: "Deep expertise in research, sourcing, and domestic distribution of cosmetic items, boutique coffee, rice, household cleaning products (Home Care), cosmetics (Personal Care), food products, and essential consumer goods.",
    highlights: [
      "Manage broad multi-category SKU catalogs, optimize cost structures, pricing strategies and product design.",
      "Design national distribution policies, trade margins, and dealer incentive structures adapted to fierce market competition.",
      "Refine raw material procurement processes, lowering manufacturing COGS and extending SKU lifecycles."
    ]
  },
  {
    id: "retail",
    title: "Retail — Retail & Distribution Channels",
    titleEnglish: "Retail & Distribution Channels",
    description: "Battle-tested experience in building retail points of sale, establishing traditional trade (GT), modern trade (MT), mobile commerce, convenience channels, and direct-to-consumer (D2C) frameworks.",
    highlights: [
      "Deploy and manage on-field sales forces to scale retail point-of-sale coverage nationwide.",
      "Create smart point-of-sale display shelves (UMALL Display) to maximize micro-retail spacing and lift store turnover.",
      "Optimize real-time Trade Marketing campaigns and integrate automated sales performance triggers."
    ]
  },
  {
    id: "fnb",
    title: "F&B — Food & Beverage Development",
    titleEnglish: "Food & Beverage Business Development",
    description: "Highly capable in overseeing beverage factory production, managing mobile franchise rollouts, and designing specialty coffee menus and bottled/bagged organic beverages.",
    highlights: [
      "Directly scale and optimize operations for a mobile coffee chain consisting of over 100 active trucks.",
      "Enforce strict raw materials audit structures (Beverage Cost) to minimize retail counter waste.",
      "Systemize complete operational playbooks, beverage manuals, staff training guides, and POS electronic cash audits."
    ]
  },
  {
    id: "consumer_tech",
    title: "Consumer Tech — Consumer Technology",
    titleEnglish: "Consumer Technology",
    description: "Digital transformation of brick-and-mortar retail and customer retention utilizing integrated Mini Apps, reward mechanics, digital wallets, and behavioral consumer data platforms.",
    highlights: [
      "Architect technological frameworks connection points on the UMALL merchant application and NEXA customer dashboard.",
      "Build loyalty and tiered membership programs using cashbacks, automated referral networks, and interactive engagement.",
      "Oversee core ERP deployments and real-time inventory syncing across multiple warehouses to feed boardroom dashboards."
    ]
  },
  {
    id: "ecommerce",
    title: "E-commerce — E-commerce & D2C Growth",
    titleEnglish: "E-commerce & D2C Growth",
    description: "Sponsor direct-to-consumer digital channels, high-tier retail websites, virtual affiliate teams, and online distributor networks to accelerate sales conversion funnels.",
    highlights: [
      "Establish high-capacity Hub & Spoke pick-and-pack networks to handle holiday sales volume across standard marketplaces.",
      "Fuel organic user growth through content-based social commerce and automated community commissions.",
      "Deploy smart retargeting scripts and automated promo engines within custom-made micro-applications."
    ]
  }
];

export const competencyGroups: CompetencyGroup[] = [
  {
    category: "Capital Advisory & M&A Transactions",
    skills: [
      "Capital Advisory",
      "Fundraising Strategy",
      "Successful Fundraising Experience",
      "Investor-Ready Materials",
      "Investor Access",
      "M&A Advisory",
      "Growth Equity Advisory",
      "Due Diligence Support",
      "Transaction Support",
      "Fee-into-Equity Structure",
      "Beyond-the-Round Value Creation",
      "Investor Communication",
      "Business Valuation Thinking",
      "Deal Structuring",
      "Capital Readiness",
      "Founder-Investor Communication"
    ]
  },
  {
    category: "Corporate Governance & Strategic Leadership",
    skills: [
      "Corporate Governance Advisory",
      "Governance Readiness Assessment",
      "Governance Structure Design",
      "Post-Investment Governance Advisory",
      "Business Strategy",
      "Business Model Design",
      "Organizational Restructuring",
      "Financial Planning and Budget Control",
      "KPI System",
      "Team Building and Talent Development",
      "Strategic Leadership",
      "Execution Management",
      "Executive Education",
      "Academic Mentoring"
    ]
  },
  {
    category: "FMCG, Retail Distribution & Operations",
    skills: [
      "FMCG Distribution",
      "Retail Strategy",
      "F&B Business Development",
      "Route-to-Market Strategy",
      "Sales Force Management",
      "Distribution Network Development",
      "Trade Marketing",
      "Product Portfolio Development",
      "Procurement Management",
      "Supply Chain Optimization",
      "Warehouse and Inventory Control",
      "Logistics and Route Management",
      "Express Delivery Operations",
      "Mobile Coffee Chain Operations",
      "Coffee Chain Management With 100+ Vehicles"
    ]
  },
  {
    category: "Consumer Tech & E-commerce Growth",
    skills: [
      "Consumer Tech Strategy",
      "E-commerce Growth",
      "Consumer Platform Development",
      "Mini App Business Model",
      "Loyalty and Membership Model",
      "Reward Platform",
      "Consumer Data Platform Concept",
      "ERP Business Application",
      "B2B2C Commerce",
      "D2C Model",
      "Affiliate and Community Commerce"
    ]
  }
];

export const workExperiences: WorkExperience[] = [
  {
    id: "ag_invest",
    role: "Founder / Managing Partner",
    roleEnglish: "Founder & Managing Partner",
    company: "AG Invest / AG Capital Advisory",
    location: "Ho Chi Minh City, Vietnam",
    period: "2024 – Present",
    description: "Successfully built AG Invest as a high-tier investment promotion and strategic business development partner. Tailored AG Capital Advisory's positioning as an elite, results-focused boutique M&A, capital structuring, and corporate governance consulting firm dedicated to fast-growth consumer brands in Southeast Asia.",
    responsibilities: [
      "Positioned the firm's elite advisory capabilities across 5 core verticals: FMCG, Retail Channels, F&B, Consumer Tech, and E-commerce.",
      "Structured comprehensive, boardroom-ready consulting deliverables: Fundraising Strategy, M&A Brokerage, Corporate Governance Restructuring, Investor-Ready Materials (Teaser, Pitch Deck, Financial Models), Investor Access, DD and Transaction Management, and Post-Investment boardroom advising.",
      "Created a robust Corporate Governance Advisory methodology: Governance Readiness Assessments, Board of Directors Structure Design, and Post-Investment Boardroom Advisory.",
      "Pioneered a tailored cash-conserving commercial template for founders: combining fair monthly retainers, success commissions, and an innovative Fee-into-Equity conversion scheme.",
      "Personally drafted premium financial materials for partners including transaction teasers, business profiles, PowerPoint pitch materials, and corporate letterheads.",
      "Advised client CEOs directly on national Route-to-Market (RTM) transformations, pricing policies, and clearing critical liabilities ahead of VC interactions.",
      "Expanded an elite investor-matching directory comprising regional venture capital funds, PE funds, family offices, and retail trade executives."
    ],
    industries: ["Capital Advisory", "M&A", "Corporate Governance", "Investment"]
  },
  {
    id: "nexa",
    role: "Founder / Business Ecosystem Builder",
    roleEnglish: "Founder & Consumer Ecosystem Builder",
    company: "NEXA Consumer Ecosystem",
    location: "Ho Chi Minh City, Vietnam",
    period: "2024 – Present",
    description: "Sourced, designed, and launched NEXA Consumer Ecosystem, integrating premium Consumer Products with a unified Mobile Commerce and Community Rewards Platform.",
    responsibilities: [
      "Curated a highly essential, high-quality household portfolio covering specialty coffee, organic food, daily grains, organic honeys, cosmetics (Personal Care), and home essentials.",
      "Established the NEXA Mass Premium private-label strategy, securing supply lines for organic rice, specialty filter coffee bags, herbal tea, and dried agricultural foods.",
      "Directed the development of the NEXA Mini App (deployed on super-apps) incorporating simple orders, loyalty point tracking, reward wheels, and direct communication channels.",
      "Configured digital Membership levels and automated referral cashbacks to lower customer acquisition costs (CAC) and secure high interaction rates.",
      "Orchestrated sub-brand equity rules under the parent NEXA ecosystem, enabling independent growth and smooth cross-branding capabilities.",
      "Researched and proposed digital point-based wallets (Reward Token Wallet) to systemize recurring purchases and grow consumer Lifetime Value (LTV).",
      "Built a secure consumer behavioral database to unify operations across F&B, FMCG, and E-comm channels."
    ],
    industries: ["Consumer Tech", "FMCG", "E-commerce", "Retail"]
  },
  {
    id: "umall",
    role: "Chief Executive / Business Operation Lead",
    roleEnglish: "Chief Executive & Business Operation Lead",
    company: "UMALL JSC",
    location: "Ho Chi Minh City, Vietnam",
    period: "2020 – 2025",
    description: "Led and optimized a pioneering B2B2C wholesale distribution digitalization engine, moving traditional FMCG trading into a synced technological ecosystem consisting of mobile merchant applications, core ERP databases, and last-mile logistics operations.",
    responsibilities: [
      "Engineered an integrated supply-chain model linking primary Manufacturers, neighborhood grocery retailers, and end consumers.",
      "Designed and deployed the proprietary 'UMALL Shelf' in hundreds of mom-and-pop grocery shops, elevating retail branding and resulting in 15-20% sales lifts for shop owners.",
      "Digitalized independent store merchants through the UMALL B2B App, providing real-time wholesale pricing, instant ordering, and demand forecasting.",
      "Built an expansive physical distribution footprint covering traditional trade (GT), modern trade (MT supermarkets), corporate accounts, and private label chains.",
      "Secured 3 stable revenue channels: tech license royalties, wholesales trade margins, and last-mile third-party logistics/promo commissions.",
      "Administered last-mile fulfillment infrastructure including cold storage hubs, express shipment fleets (3PL), field sales agent management, and co-working offices.",
      "Co-authored institutional pitch documents and corporate valuations to successfully execute funding rounds from Angel, Seed, to institutional VC Series A.",
      "Key metrics delivered: Digitalized 7,500+ small retail grocery stores, deployed 300 branded retail shelf systems, and launched unistore.com.vn catalog boasting over 1,000 active SKUs."
    ],
    industries: ["Consumer Tech", "FMCG", "Retail Channels", "Logistics"]
  },
  {
    id: "kcoffee",
    role: "Business Development / Brand & Trade Marketing Strategy",
    roleEnglish: "Consultant - Brand & Trade Marketing Strategy",
    company: "Phuc Sinh Consumer Corporation / K Coffee",
    location: "Ho Chi Minh City, Vietnam",
    period: "2024",
    description: "Provided high-tier board-level consulting on restructuring sales operations, optimizing brand architecture, and establishing domestic FMCG distribution for specialty domestic coffee brand K Coffee.",
    responsibilities: [
      "Conducted deep market intelligence projects, benchmarked competitors, and defined strict consumer profiles to refresh brand equity.",
      "Defined higher-margin domestic SKU lineups: premium solubles, whole roasted beans, drip filter bags, cascara coffee-cherry tea, and export-grade peppercorns.",
      "Re-engineered field sales structures (Sales Effectiveness) and procurement processes, expanding trade margin buffers by 18%.",
      "Directed high-visibility Trade Marketing campaigns, securing prime shelf-space in supermarkets and growing marketplace channels (Lazada/Shopee).",
      "Successfully launched Cascara tea, positioning the specialty product directly toward eco-conscious, lifestyle-driven youth."
    ],
    industries: ["FMCG", "Brand Strategy", "Trade Marketing", "Procurement"]
  },
  {
    id: "orient",
    role: "General Director / Chief Executive Officer",
    roleEnglish: "General Director & CEO",
    company: "Orient Joint Stock Company (ORI JSC)",
    location: "Ho Chi Minh City, Vietnam",
    period: "Tháng 05/2016 – Tháng 02/2020",
    description: "Directly administered overall corporate departments, established capital growth pathways, and scaled technical operations to prepare the firm for institutional investors.",
    responsibilities: [
      "Drafted long-term wholesale and consumer retail strategies, obtaining full board approvals for execution.",
      "Successfully orchestrated and raised growth equity for ORI JSC, funding major expansion and tech infrastructure development.",
      "Developed high-quality investor decks, delivering transparent corporate valuations, capital spend schedules, and scale-up models.",
      "Assigned target KPIs and OKRs across departments, monitoring milestone delivery against performance targets.",
      "Sourced and built the core executive management team: Chief Financial Officer, Director of Logistics, and Regional Sales Directors.",
      "Negotiated major exclusive wholesale supply agreements, reducing market competition and securing volume margins."
    ],
    industries: ["Business Operations", "Capital Advisory"]
  },
  {
    id: "vnp_jsg",
    role: "Managing Director",
    roleEnglish: "Managing Director",
    company: "VNP JSC / VSG",
    location: "Ho Chi Minh City, Vietnam",
    period: "June 2006 – May 2016",
    description: "Directed the logistics operations unit, establishing international procurement systems and streamlining domestic delivery warehouses.",
    responsibilities: [
      "Authored standard operating procedures, setting strict internal reviews to prevent inventory leakage and reduce warehouse shrinkage.",
      "Organized and oversaw international and domestic Procurement divisions, managing multi-billion VND annual cost budgets.",
      "Broadened the global vendor register, growing commercial leverage to reduce input supply raw material pricing.",
      "Implemented automated Days Inventory Outstanding (DIO) reviews, introducing clearance workflows for slow-moving goods.",
      "Evaluated and approved capital expenditure feasibility studies (Feasibility Study) for buying high-capacity shipping yards."
    ],
    industries: ["Procurement", "Global Sourcing", "Finance & Operations", "Supply Chain Control"]
  },
  {
    id: "operation_fmcg_delivery",
    role: "Kinh nghiệm Vận hành Chuyển phát nhanh, Chuỗi Cà phê & Phân phối",
    roleEnglish: "Logistics, Mobile Coffee Chain & FMCG Distribution Operations",
    company: "Affiliated Logistics & FMCG Distribution Companies",
    location: "Ho Chi Minh City, Vietnam",
    period: "Accumulated Operational Track Record",
    description: "Gained comprehensive expertise managing major last-mile retail logistics, supply-chain hubs, and mobile networks.",
    responsibilities: [
      "EXPRESS DELIVERY: Structured city shipping hub operations, optimized delivery routes, and reduced Cash-on-Delivery (COD) reconciliation times.",
      "MOBILE COFFEE OPERATIONS: Standardized supply workflows across 100+ mobile coffee carts, checking raw usage, labor rosters, and sales logs via real-time portals.",
      "FMCG DISTRIBUTION: Developed multi-tiered wholesale networks (GT and MT) for household chemicals, premium roasted coffee, and organic food grains.",
      "COST RECOVERY: Deployed FIFO/LIFO inventory management and optimized route logistics to reduce cargo fuel costs."
    ],
    industries: ["Logistics", "Mobile Retail", "FMCG Distribution", "F&B Operations"]
  },
  {
    id: "tds_co",
    role: "Sales and Marketing Manager",
    roleEnglish: "Sales & Marketing Manager",
    company: "TDS Company Ltd.",
    location: "Ho Chi Minh City, Vietnam",
    period: "Oct 2005 – June 2007",
    description: "Managed global export contracts and trade marketing, promoting TDS's luxury hand-crafted wooden furniture at premier international trade shows.",
    responsibilities: [
      "Built export relationships with high-volume buyers and distributors throughout Germany, the UK, the US, and Japan.",
      "Managed corporate exhibitions at premier global design events: Frankfurt, Koln, Tokyo, Las Vegas, London, and Hong Kong.",
      "Assembled an export sales division fluent in international trade compliance and commercial negotiations.",
      "Re-engineered production Quality Assurance (QA), cutting moisture-related wood cracking by 15% during ocean shipments.",
      "Delivered excellent financial outcomes: sustained average revenue growth rate of 25% YoY."
    ],
    industries: ["Export Sales", "Global Markets", "Trade Marketing"]
  },
  {
    id: "cotec",
    role: "Deputy Director / Assistant to Director",
    roleEnglish: "Deputy Director / Assistant to Director",
    company: "Technical Construction and Building Materials Company — Cotec",
    location: "Ho Chi Minh City, Vietnam",
    period: "Oct 2003 – Oct 2005",
    description: "Secured administrative and technical oversight of cement factory operations, reporting directly to the General Director.",
    responsibilities: [
      "Oversaw cement crushing plant maintenance programs, upgrading PLC control boards to secure operational uptime.",
      "Monitored environmental compliance and industrial safety rules across heavy manufacturing operations.",
      "Revised payroll frameworks and performance bonuses to incentivize technical staff and operations teams.",
      "Delivered major output gains: boosted crushing line capacity by 25% and generated a 35% revenue expansion within 7 months."
    ],
    industries: ["Industrial Manufacturing", "Operational Restructuring"]
  },
  {
    id: "lilama",
    role: "Project Engineer / QA-QC Engineer / Site Engineer",
    roleEnglish: "Project Engineer / QA-QC Engineer / Site Engineer",
    company: "Project Management Board — Lilama Corporation",
    location: "Multiple Sites, Vietnam",
    period: "March 2001 – Oct 2003",
    description: "Field Operations Engineer, supervising construction quality and equipment installations for major national energy projects.",
    responsibilities: [
      "Project Engineer for the Ca Mau gas-power-fertilizer complex, supervising mechanical installations and high-pressure steam distribution pipes.",
      "QA/QC Engineer at the Phu My III combined-cycle power plant, reviewing welder qualifications in compliance with ASME standards.",
      "Drafted project bidding estimates, pricing, and contractor quotations for Lilama 18 construction bids.",
      "Directed site welders, structural engineers, and heavy lifting crews, managing massive turbine rotor alignments.",
      "Completed construction projects of significant scale: Cotec Cement Factory, Phu My 2-2 Power Station, Ha Tien I Cement Plant, Formosa Dong Nai, Binh Duong Glass Factory."
    ],
    industries: ["Industrial Engineering", "Quality Control"]
  },
  {
    id: "sabeco",
    role: "Graduate Apprentice",
    roleEnglish: "Graduate Apprentice",
    company: "Saigon Beer Brewery Company (SABECO)",
    location: "Ho Chi Minh City, Vietnam",
    period: "Dec 2000 – Feb 2001",
    description: "Apprentice engineer, learning automated brewing, fermentation tracking, and SCADA-linked bottling lines.",
    responsibilities: [
      "Assisted with PLC maintenance at power distribution boards and high-output automated bottling conveyor operations.",
      "Authored a technical summary on bottle-washing line optimization, receiving top marks from SABECO plant mentors."
    ],
    industries: ["F&B Automation", "Manufacturing Systems"]
  }
];

export const projectGroups = [
  {
    id: "ag_cap_as",
    name: "AG Capital Advisory",
    role: "Founder / Managing Partner",
    description: "Boutique capital, M&A and governance advisory firm specializing in rapid-growth consumer brands in Vietnam.",
    bullets: [
      "Engineered comprehensive fundraising packages helping consumer-tech founders access international venture capital networks.",
      "Advised on corporate governance restructures to match institutional standards for 3 mid-sized FMCG client brands.",
      "Pioneered a success-aligned fee conversion structure, blending Retainers with Success Fees and Fee-into-Equity mechanisms."
    ]
  },
  {
    id: "nexa_system",
    name: "NEXA Consumer Ecosystem",
    role: "Ecosystem Builder & Founder",
    description: "Next-gen consumer ecosystem fusing high-quality private products, mobile commerce, and loyalty networks.",
    bullets: [
      "Created token rewards architectures and a unified cross-brand loyalty wallet to incentivize recurring household spend.",
      "Directed the development and launching of the NEXA Mini App, registering solid user retention rates.",
      "Sourced and private-labeled high-demand items including organic rice, specialty drip bag coffee, and nutritional milk."
    ]
  },
  {
    id: "umall_jsc",
    name: "UMALL JSC Project",
    role: "Chief Executive & Business Operation Lead",
    description: "Seamless digitalization of traditional merchant trade channels via large-scale B2B2C distribution technology.",
    bullets: [
      "Digitized over 7,500 active mom-and-pop grocery shops through wide deployment of the B2B order app.",
      "Deployed 300 branded display shelves in prime retail points in Ho Chi Minh City.",
      "Authored investor materials to complete seed and venture funding milestones."
    ]
  },
  {
    id: "k_coffee_cons",
    name: "Consultant - Phuc Sinh / K Coffee",
    role: "Trade Marketing & Business Development Consultant",
    description: "Brand repositioning and comprehensive FMCG business overhaul in the domestic market.",
    bullets: [
      "Reorganized field teams (Sales Effectiveness) and procurement processes, widening trade margins by 18%.",
      "Deployed high-impact Trade Marketing, securing premium supermarket shelving and growing e-commerce pipelines.",
      "Launched specialty Cascara loose leaf tea, capturing early demand from eco-conscious urban youth."
    ]
  },
  {
    id: "ag_invest_port",
    name: "AG Invest",
    role: "Founder & Strategic Investor",
    description: "Investment and acceleration framework focused on food-retail, tech-retail, and daily essentials.",
    bullets: [
      "Conducted due diligence and deployed early seed funding into promising mobile food-retail networks.",
      "Shared streamlined operating manuals and mentored startups on deploying OKR performance reviews."
    ]
  },
  {
    id: "classic_projects",
    name: "UNI Coffee / AG Juice / Consumer Business Projects",
    role: "Director of Operations / General Director",
    description: "Operational management of prominent mobile cart coffee franchise and retail household goods trade.",
    bullets: [
      "Directly operated and secured strong profit margins for a mobile cart network exceeding 100 carts (UNI Coffee).",
      "Established strict portion counts and automated daily cash reconciliation synced to a centralized database.",
      "Maintained steady revenue streams trading essential household cleaning and home-care chemicals."
    ]
  }
];

export const education: EducationDetail[] = [
  {
    degree: "Doctor of Philosophy (Ph.D.) in Economics, Management and Data Science",
    institution: "Columbia University in the City of New York, USA",
    year: "2011"
  },
  {
    degree: "Master of Business Administration (MBA)",
    institution: "Columbia University, New York, USA",
    year: "2004"
  },
  {
    degree: "Bachelor of Science in Electrical Engineering",
    institution: "Ho Chi Minh City University of Technology and Education, Vietnam",
    year: "1997 – 2001"
  },
  {
    degree: "Bachelor of Arts in Industrial Management",
    institution: "Ho Chi Minh City University of Technology - VNU-HCM, Vietnam",
    year: "1998 – 2002"
  }
];

export const additionalTraining = [
  "Professional Action Coach Certification — Action Club, 2015",
  "Professional Chief Executive Officer (CEO) Executive Programs",
  "Public Speaking & Presenting Master Certification",
  "AutoCAD Computer-Aided Technical Design Program",
  "Web Sourcing, Design & Landing Page UX/UI Optimization",
  "Creativity & Strategic Innovation Methodology Training",
  "Professional Project Management (PMP) Methodology Training",
  "Advanced Siemens PLC S7-300 Technical Operations Certification",
  "Enterprise Network Systems Administration: Windows NT, Windows 2000, Windows Server 2003",
  "Office Administration & Technical HR Management Certification",
  "Advanced Real Estate Project Management & Planning Course"
];

export const languages = [
  { name: "Vietnamese", level: "Native Proficiency" },
  { name: "English", level: "Good Command (Fluent & Professional Working Proficiency)" }
];

export const achievements: ProfessionalAchievement[] = [
  {
    metric: "20+ Years",
    label: "Executive & Field Experience",
    description: "Broad management backing spanning heavy industrial projects, manufacture, logistics, retail, tech scale-ups, and boardroom valuations."
  },
  {
    metric: "7,500+",
    label: "Mom & Pop Stores Digitized",
    description: "Digitized independent retailers, connecting neighborhood stores directly with manufacturers using mobile solutions."
  },
  {
    metric: "100+ Carts",
    label: "Scaled Mobile Coffee Carts",
    description: "Administered high-volume networks including daily stock reconciliation and automated cash logs."
  },
  {
    metric: "25% YoY",
    label: "Wholesale Trade Growth at TDS",
    description: "Drove international trade contracts and B2B export partnerships at design furniture exhibitions in Germany, UK, USA, Japan."
  },
  {
    metric: "35% / 7M",
    label: "Turnaround at Cotec Cement",
    description: "Boosted cement production capacity by 25% and generated a 35% company-wide revenue expansion within 7 months."
  },
  {
    metric: "PhD / MBA",
    label: "Columbia University Graduate",
    description: "Elite Ivy League academic qualifications coupled with decades of intense on-field physical operations experience."
  }
];

export const developmentFocus: string[] = [
  "Scale AG Capital Advisory as the premier boutique capital, transaction, and corporate governance advisory firm for growth-stage consumer brands.",
  "Partner long-term with Vietnamese consumer founders to standardise corporate governance, unlocking access to elite global and institutional capital.",
  "Uphold the core operating philosophy: 'Good capital begins with good governance'. Assist enterprise owners in streamlining procurement, optimizing Route-to-Market, and cultivating lasting valuation beyond funding rounds."
];
