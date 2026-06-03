/**
 * Content data layer for the CMZoo Strategic One-Pager.
 * All strategic narrative content is defined here as typed constants.
 */

export interface StrategicItem {
  id: string;
  label: string;
  description?: string;
}

export interface Pillar {
  id: "people" | "planet" | "profit";
  name: string;
  subtitle: string;
  collapsedSummary: string;
  narrative: string;
  items: StrategicItem[];
  icon: "giraffe" | "penguin" | "otter" | "elephant";
}

export interface Layer {
  id: "guest-journey" | "enablers" | "outcomes";
  name: string;
  pillars: [Pillar, Pillar, Pillar];
}

export interface TransitionBlock {
  id: string;
  text: string;
  fromLayerName: string;
  toLayerName: string;
}

export interface PageContent {
  title: string;
  centennialText: string;
  introText: string;
  layers: [Layer, Layer, Layer];
  transitions: [TransitionBlock, TransitionBlock];
  concludingStatement: string;
}

export const pageContent: PageContent = {
  title: "Cheyenne Mountain Zoo Strategic Story",
  centennialText: "100 Years",
  introText:
    "For a century, Cheyenne Mountain Zoo has connected people with wildlife. Our strategic story flows from what guests experience, through the operations that enable it, to the outcomes that secure our next hundred years.",
  layers: [
    // ─── GUEST JOURNEY LAYER ───────────────────────────────────────────
    {
      id: "guest-journey",
      name: "Guest Journey",
      pillars: [
        {
          id: "people",
          name: "People",
          subtitle: "Guest Experience Touchpoints",
          collapsedSummary:
            "Every visit is shaped by meaningful human interactions—from the first ticket scan to a personal giraffe feeding moment.",
          narrative:
            "The guest journey begins the moment a visitor arrives and is greeted by friendly staff who set the tone for the day. Signature experiences like hand-feeding giraffes create emotional connections that guests carry home and share with others. Interactive exhibits, educational programs, and attentive guest services weave together a visit that feels personal and memorable. These touchpoints are designed to deepen each guest's relationship with wildlife and with our zoo community, laying the groundwork for the Enablers that make them possible.",
          items: [
            {
              id: "gj-people-1",
              label: "Seamless Ticketing & Arrival",
              description:
                "Frictionless entry experience from online purchase through gate scan",
            },
            {
              id: "gj-people-2",
              label: "Giraffe Feeding Experience",
              description:
                "Signature hand-feeding encounter creating lasting emotional connections",
            },
            {
              id: "gj-people-3",
              label: "Immersive Exhibit Encounters",
              description:
                "Thoughtfully designed habitats that bring guests face-to-face with wildlife",
            },
            {
              id: "gj-people-4",
              label: "Educational Moments & Keeper Talks",
              description:
                "Scheduled and spontaneous learning opportunities led by expert staff",
            },
            {
              id: "gj-people-5",
              label: "Guest Services & Wayfinding",
              description:
                "Responsive support ensuring every visitor feels welcomed and oriented",
            },
            {
              id: "gj-people-6",
              label: "Accessibility & Inclusive Design",
              description:
                "Pathways, signage, and accommodations ensuring all guests can participate fully",
            },
          ],
          icon: "giraffe",
        },
        {
          id: "planet",
          name: "Planet",
          subtitle: "Conservation & Sustainability Touchpoints",
          collapsedSummary:
            "Guests encounter conservation messaging and sustainable practices woven naturally into every part of their visit.",
          narrative:
            "Throughout the zoo, guests discover how their visit directly supports global conservation efforts. Interpretive signage at habitat exhibits tells the story of species in the wild, while visible sustainability practices—from solar panels to water reclamation—demonstrate our environmental commitment in action. These touchpoints transform a day at the zoo into a catalyst for conservation awareness, connecting visitors to the Enablers that power our environmental stewardship.",
          items: [
            {
              id: "gj-planet-1",
              label: "Conservation Storytelling at Exhibits",
              description:
                "Interpretive signage connecting each species to its wild habitat and threats",
            },
            {
              id: "gj-planet-2",
              label: "Immersive Habitat Exhibits",
              description:
                "Naturalistic environments that educate guests about ecosystems and biodiversity",
            },
            {
              id: "gj-planet-3",
              label: "Visible Sustainability Touchpoints",
              description:
                "Solar installations, recycling stations, and water features guests can see and learn from",
            },
            {
              id: "gj-planet-4",
              label: "Wildlife Conservation Action Stations",
              description:
                "Interactive opportunities for guests to pledge support or learn about field programs",
            },
          ],
          icon: "otter",
        },
        {
          id: "profit",
          name: "Profit",
          subtitle: "Revenue-Generating Experiences",
          collapsedSummary:
            "Strategic revenue touchpoints are embedded naturally within the guest experience, funding the mission while delighting visitors.",
          narrative:
            "Revenue generation at Cheyenne Mountain Zoo is designed to feel like a natural extension of the guest experience rather than a transactional interruption. Membership and donor recognition moments reinforce belonging, while premium events and curated retail create memorable value exchanges. Food and beverage offerings celebrate local partnerships, and every revenue touchpoint is calibrated to fund the Enablers that sustain our operations and conservation mission.",
          items: [
            {
              id: "gj-profit-1",
              label: "Donor & Member Recognition Touchpoints",
              description:
                "Visible acknowledgment of supporters integrated throughout the guest path",
            },
            {
              id: "gj-profit-2",
              label: "Premium Events & Private Experiences",
              description:
                "Behind-the-scenes tours, evening events, and exclusive animal encounters",
            },
            {
              id: "gj-profit-3",
              label: "Food & Beverage Destinations",
              description:
                "Themed dining experiences featuring local partnerships and seasonal menus",
            },
            {
              id: "gj-profit-4",
              label: "Curated Retail & Gift Experiences",
              description:
                "Mission-aligned merchandise that extends the zoo story into guests' homes",
            },
            {
              id: "gj-profit-5",
              label: "Experiential Upsell Opportunities",
              description:
                "Add-on experiences like train rides and feeding encounters that enhance the visit",
            },
          ],
          icon: "elephant",
        },
      ],
    },
    // ─── ENABLERS LAYER ────────────────────────────────────────────────
    {
      id: "enablers",
      name: "Enablers",
      pillars: [
        {
          id: "people",
          name: "People",
          subtitle: "Workforce & Operational Capabilities",
          collapsedSummary:
            "A dedicated workforce—from leadership to volunteers—powers every Guest Journey touchpoint through training, culture, and operational excellence.",
          narrative:
            "Behind every memorable Guest Journey moment is a team of professionals whose expertise and passion make it possible. Our people strategy encompasses staff culture that attracts mission-driven talent, continuous workforce development, and specialized training programs for docents and animal care teams. Leadership development ensures institutional knowledge transfers across generations, while volunteer engagement extends our capacity to deliver exceptional guest services. These capabilities directly drive the Strategic Outcomes we measure in retention, loyalty, and community impact.",
          items: [
            {
              id: "en-people-1",
              label: "Staff Culture & Mission Alignment",
              description:
                "Cultivating a workplace where conservation passion meets professional excellence",
            },
            {
              id: "en-people-2",
              label: "Workforce Effectiveness & Development",
              description:
                "Continuous skill-building and performance systems across all departments",
            },
            {
              id: "en-people-3",
              label: "Docent Training & Certification",
              description:
                "Rigorous education programs preparing interpretive guides for guest engagement",
            },
            {
              id: "en-people-4",
              label: "Animal Care Excellence",
              description:
                "Industry-leading husbandry practices ensuring animal welfare and health",
            },
            {
              id: "en-people-5",
              label: "Guest Services Operations",
              description:
                "Staffing models and service standards that deliver consistent hospitality",
            },
            {
              id: "en-people-6",
              label: "Leadership Development Pipeline",
              description:
                "Succession planning and mentorship ensuring long-term institutional strength",
            },
            {
              id: "en-people-7",
              label: "Volunteer Engagement & Coordination",
              description:
                "Recruiting, training, and retaining community volunteers who extend our reach",
            },
          ],
          icon: "giraffe",
        },
        {
          id: "planet",
          name: "Planet",
          subtitle: "Environmental & Conservation Operations",
          collapsedSummary:
            "Operational systems for water, energy, waste, and habitat management enable our conservation mission and reduce our environmental footprint.",
          narrative:
            "Our environmental enablers represent the operational backbone that transforms Guest Journey conservation messaging into measurable impact. Water reclamation systems, zero-waste initiatives, and energy efficiency programs reduce our footprint while modeling sustainability for visitors. Habitat design integrates species needs with guest education, and conservation partnerships extend our influence far beyond the zoo's boundaries. Climate resilience planning ensures these systems endure, driving the Strategic Outcomes that define our environmental legacy.",
          items: [
            {
              id: "en-planet-1",
              label: "Water Reclamation & Management Systems",
              description:
                "Closed-loop water systems reducing consumption and protecting local watersheds",
            },
            {
              id: "en-planet-2",
              label: "Waste Diversion & Zero-Waste Initiatives",
              description:
                "Composting, recycling, and waste reduction programs across all operations",
            },
            {
              id: "en-planet-3",
              label: "Energy Efficiency & Renewable Integration",
              description:
                "Solar installations, LED retrofits, and building systems optimization",
            },
            {
              id: "en-planet-4",
              label: "Habitat Design & Species Planning",
              description:
                "Evidence-based exhibit design balancing animal welfare with guest education",
            },
            {
              id: "en-planet-5",
              label: "Sustainable Sourcing & Procurement",
              description:
                "Supply chain practices prioritizing local, ethical, and low-impact vendors",
            },
            {
              id: "en-planet-6",
              label: "Conservation Partnerships & Field Programs",
              description:
                "Collaborations with global organizations advancing species survival",
            },
            {
              id: "en-planet-7",
              label: "Climate Resilience & Adaptation Planning",
              description:
                "Long-term infrastructure and operational strategies for a changing climate",
            },
          ],
          icon: "otter",
        },
        {
          id: "profit",
          name: "Profit",
          subtitle: "Financial & Revenue Operations",
          collapsedSummary:
            "Diversified revenue streams and disciplined financial operations fund the Guest Journey and conservation mission sustainably.",
          narrative:
            "Financial sustainability enables every aspect of the Guest Journey and conservation work. Our revenue model diversifies across memberships, philanthropy, earned revenue, and institutional funding to reduce risk and maximize mission investment. Dynamic pricing optimizes attendance patterns, while capital campaigns fund transformative projects that elevate the guest experience. Operating surplus discipline ensures we can weather uncertainty and invest in the Strategic Outcomes that define long-term organizational health.",
          items: [
            {
              id: "en-profit-1",
              label: "Membership Growth & Retention Programs",
              description:
                "Tiered membership strategies driving recurring revenue and guest loyalty",
            },
            {
              id: "en-profit-2",
              label: "Donor Cultivation & Major Gift Funding",
              description:
                "Relationship-based philanthropy securing transformative investments",
            },
            {
              id: "en-profit-3",
              label: "Food & Retail Revenue Optimization",
              description:
                "Merchandising and dining strategies maximizing per-guest spending",
            },
            {
              id: "en-profit-4",
              label: "Dynamic Pricing & Yield Management",
              description:
                "Data-driven pricing models balancing accessibility with revenue goals",
            },
            {
              id: "en-profit-5",
              label: "Grants & Institutional Funding",
              description:
                "Competitive grant pursuit for conservation, education, and capital projects",
            },
            {
              id: "en-profit-6",
              label: "Capital Campaigns & Facility Investment",
              description:
                "Multi-year fundraising initiatives funding major exhibit and infrastructure projects",
            },
            {
              id: "en-profit-7",
              label: "Operating Surplus & Reserve Discipline",
              description:
                "Financial management ensuring stability and capacity for strategic reinvestment",
            },
          ],
          icon: "elephant",
        },
      ],
    },
    // ─── STRATEGIC OUTCOMES LAYER ──────────────────────────────────────
    {
      id: "outcomes",
      name: "Strategic Outcomes",
      pillars: [
        {
          id: "people",
          name: "People",
          subtitle: "Community & Workforce Impact",
          collapsedSummary:
            "Measurable outcomes in guest loyalty, community connection, staff retention, and educational reach validate our people-centered strategy.",
          narrative:
            "The people outcomes we track demonstrate the cumulative impact of our Guest Journey touchpoints and the Enablers that support them. Rising guest loyalty and repeat visitation signal that our experiences resonate deeply. Community pride in the zoo strengthens our social license and advocacy base, while strong staff retention reflects a workplace culture worth staying for. Educational impact metrics confirm that every visit plants seeds of conservation awareness that grow far beyond our gates.",
          items: [
            {
              id: "out-people-1",
              label: "Guest Loyalty & Repeat Visitation",
              description:
                "Increasing return rates and membership renewals reflecting experience quality",
            },
            {
              id: "out-people-2",
              label: "Community Pride & Civic Identity",
              description:
                "The zoo as a source of regional pride and a gathering place for the community",
            },
            {
              id: "out-people-3",
              label: "Staff Retention & Satisfaction",
              description:
                "Low turnover and high engagement reflecting a mission-driven workplace",
            },
            {
              id: "out-people-4",
              label: "Educational Impact & Conservation Literacy",
              description:
                "Measurable growth in guest conservation knowledge and behavioral intent",
            },
          ],
          icon: "giraffe",
        },
        {
          id: "planet",
          name: "Planet",
          subtitle: "Environmental & Conservation Results",
          collapsedSummary:
            "Tangible environmental results—from conservation funding to reduced resource consumption—demonstrate our commitment to the planet.",
          narrative:
            "Our planet outcomes quantify the environmental legacy built through Enablers like water systems, conservation partnerships, and sustainable operations. Growing conservation funding supports species survival programs across multiple continents. Reduced water consumption and waste diversion rates prove our operational commitments translate to real impact. Biodiversity support through habitat restoration and breeding programs ensures our work extends well beyond the Guest Journey visitors see each day.",
          items: [
            {
              id: "out-planet-1",
              label: "Conservation Funding & Field Impact",
              description:
                "Dollars directed to in-situ conservation programs protecting species worldwide",
            },
            {
              id: "out-planet-2",
              label: "Reduced Water Consumption",
              description:
                "Year-over-year decreases in per-guest and per-acre water usage",
            },
            {
              id: "out-planet-3",
              label: "Biodiversity Support & Species Programs",
              description:
                "Successful breeding programs and habitat restoration contributing to species survival",
            },
            {
              id: "out-planet-4",
              label: "Reduced Environmental Footprint",
              description:
                "Declining carbon emissions, waste-to-landfill, and resource intensity metrics",
            },
          ],
          icon: "otter",
        },
        {
          id: "profit",
          name: "Profit",
          subtitle: "Financial Sustainability & Growth",
          collapsedSummary:
            "Strong financial outcomes—revenue growth, donor expansion, and operational efficiency—ensure the zoo's long-term resilience and mission capacity.",
          narrative:
            "Financial outcomes validate that our Enablers and Guest Journey investments generate sustainable returns. Revenue growth across diversified streams reduces dependency on any single source, while donor base expansion signals deepening community investment in our mission. Operational efficiency gains free resources for reinvestment in guest experience and conservation, and long-term financial resilience ensures the zoo can navigate uncertainty while continuing to grow its impact for the next century.",
          items: [
            {
              id: "out-profit-1",
              label: "Revenue Growth Across Streams",
              description:
                "Year-over-year increases in admissions, memberships, philanthropy, and earned revenue",
            },
            {
              id: "out-profit-2",
              label: "Donor Base Expansion",
              description:
                "Growing number of individual and institutional supporters at all giving levels",
            },
            {
              id: "out-profit-3",
              label: "Operational Efficiency Gains",
              description:
                "Improving cost-per-guest and resource utilization metrics across departments",
            },
            {
              id: "out-profit-4",
              label: "Long-Term Financial Resilience",
              description:
                "Reserve levels, debt ratios, and diversification indices supporting institutional stability",
            },
          ],
          icon: "elephant",
        },
      ],
    },
  ],
  transitions: [
    {
      id: "transition-gj-to-enablers",
      text: "The experiences guests cherish don't happen by accident. Behind every memorable moment in the Guest Journey lies a network of operational Enablers—the people, systems, and strategies that make excellence repeatable and sustainable.",
      fromLayerName: "Guest Journey",
      toLayerName: "Enablers",
    },
    {
      id: "transition-enablers-to-outcomes",
      text: "When Enablers operate at their best, they produce measurable results. Our Strategic Outcomes capture the impact of disciplined operations—proving that investment in capabilities translates to lasting value for guests, the environment, and the institution.",
      fromLayerName: "Enablers",
      toLayerName: "Strategic Outcomes",
    },
  ],
  concludingStatement:
    "From the Guest Journey that inspires visitors, through the Enablers that power our operations, to the Strategic Outcomes that secure our future—Cheyenne Mountain Zoo's strategy is a connected story of purpose, capability, and impact. Each layer strengthens the others, creating a virtuous cycle that will carry our mission forward for the next hundred years.",
};

// ─── JOURNEY NODES (flat list for the organic circle UI) ──────────────────────

export interface JourneyNode {
  id: string;
  label: string;
  shortDescription: string;
  detail: string;
}

export const journeyNodes: JourneyNode[] = [
  {
    id: "jn-ticketing",
    label: "Ticketing",
    shortDescription: "Seamless entry from online purchase to gate scan",
    detail:
      "Every visit begins before guests arrive. Our seamless ticketing experience—from mobile purchase to contactless entry—sets the tone for a stress-free day. Dynamic pricing ensures accessibility while optimizing attendance, and membership recognition at the gate makes returning guests feel valued the moment they step through.",
  },
  {
    id: "jn-exhibits",
    label: "Exhibits",
    shortDescription: "Immersive habitats that bring guests face-to-face with wildlife",
    detail:
      "Our naturalistic exhibits are designed to dissolve the boundary between observer and animal. Each habitat tells an ecological story—connecting species to their wild origins, highlighting conservation challenges, and inspiring guests to see themselves as part of the solution. Every exhibit is a stage for wildlife, a classroom for conservation, and a theater for wonder.",
  },
  {
    id: "jn-giraffe-feeding",
    label: "Giraffe Feeding",
    shortDescription: "Our signature hand-feeding experience—a memory for life",
    detail:
      "The giraffe feeding experience is the emotional centerpiece of a Cheyenne Mountain Zoo visit. Guests of all ages extend their hands to one of the tallest animals on Earth, creating a moment of genuine connection that transcends the typical zoo experience. This encounter is made possible by world-class animal care, expert keeper guidance, and habitats designed for both animal welfare and guest intimacy.",
  },
  {
    id: "jn-conservation",
    label: "Conservation Storytelling",
    shortDescription: "Connecting every visit to global species survival",
    detail:
      "Conservation isn't an abstract concept at Cheyenne Mountain Zoo—it's woven into every exhibit, every keeper talk, and every interpretive panel. We tell the story of endangered species, critical habitats, and the field programs that are making a measurable difference. Guests leave not just inspired, but informed about how their visit directly funds conservation outcomes around the world.",
  },
  {
    id: "jn-donor-member",
    label: "Donor & Member Touchpoints",
    shortDescription: "Recognition and engagement for our most committed supporters",
    detail:
      "Members and donors are the financial backbone of our mission. Throughout the zoo, their contributions are acknowledged through named exhibits, recognition walls, and exclusive benefits. Member-only events and behind-the-scenes experiences deepen their sense of belonging and investment. Every touchpoint is designed to reinforce the message: your commitment makes this possible.",
  },
  {
    id: "jn-events",
    label: "Events",
    shortDescription: "Special events that deepen community connection to the zoo",
    detail:
      "From evening fundraising galas to family-friendly festivals, events transform the zoo into a living venue for community celebration. These occasions extend our revenue model beyond daily admissions, attract new audiences, and give existing supporters a reason to return. Each event is carefully designed to feel distinctly 'zoo'—bringing the magic of wildlife into social and celebratory contexts.",
  },
  {
    id: "jn-food-retail",
    label: "Food & Retail",
    shortDescription: "Mission-aligned dining and merchandise that extend the zoo story",
    detail:
      "Food and retail at Cheyenne Mountain Zoo are designed as extensions of the guest experience, not afterthoughts. Themed dining destinations celebrate local partnerships and seasonal ingredients. Our retail assortment prioritizes mission-aligned merchandise—products that connect purchases to conservation. Every transaction is an opportunity to deepen guest connection to our purpose.",
  },
  {
    id: "jn-education",
    label: "Educational Moments",
    shortDescription: "Learning woven naturally into every part of the visit",
    detail:
      "Education at Cheyenne Mountain Zoo isn't confined to a classroom—it happens everywhere, all the time. Keeper talks, spontaneous animal encounters, interactive stations, and interpretive design create a continuous learning environment. Our education strategy is calibrated to reach guests at every age and knowledge level, building conservation literacy one visit at a time.",
  },
];

// ─── CROSS-SECTION CONNECTION MAP ─────────────────────────────────────────────

export interface Connection {
  journeyNodeId: string;
  enablerItemIds: string[];
  outcomeItemIds: string[];
}

/**
 * Maps each Guest Journey node to the Enabler items that power it and the
 * Strategic Outcome items it drives. Used by the interaction context to
 * compute which elements to highlight or dim when any item is activated.
 */
export const connections: Connection[] = [
  {
    journeyNodeId: "jn-ticketing",
    enablerItemIds: ["en-profit-1", "en-profit-4", "en-people-5"],
    outcomeItemIds: ["out-profit-1", "out-people-1"],
  },
  {
    journeyNodeId: "jn-exhibits",
    enablerItemIds: ["en-planet-4", "en-people-4", "en-planet-6"],
    outcomeItemIds: ["out-people-1", "out-planet-3", "out-people-4"],
  },
  {
    journeyNodeId: "jn-giraffe-feeding",
    enablerItemIds: ["en-people-4", "en-people-3", "en-planet-4"],
    outcomeItemIds: ["out-people-1", "out-people-4"],
  },
  {
    journeyNodeId: "jn-conservation",
    enablerItemIds: ["en-planet-6", "en-people-3", "en-planet-4", "en-planet-5"],
    outcomeItemIds: ["out-planet-1", "out-planet-3", "out-people-4"],
  },
  {
    journeyNodeId: "jn-donor-member",
    enablerItemIds: ["en-profit-1", "en-profit-2", "en-profit-6"],
    outcomeItemIds: ["out-profit-2", "out-planet-1", "out-profit-4"],
  },
  {
    journeyNodeId: "jn-events",
    enablerItemIds: ["en-profit-6", "en-people-5", "en-profit-3"],
    outcomeItemIds: ["out-profit-2", "out-people-2", "out-profit-1"],
  },
  {
    journeyNodeId: "jn-food-retail",
    enablerItemIds: ["en-profit-3", "en-planet-5", "en-profit-4"],
    outcomeItemIds: ["out-profit-1", "out-planet-4", "out-profit-3"],
  },
  {
    journeyNodeId: "jn-education",
    enablerItemIds: ["en-people-3", "en-planet-6", "en-people-2"],
    outcomeItemIds: ["out-people-4", "out-people-2", "out-planet-3"],
  },
];
