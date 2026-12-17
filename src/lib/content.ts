import { photo } from "./site";

export type GalleryCategory =
  | "Winter & Holiday"
  | "Corporate"
  | "Dining"
  | "Receptions"
  | "Private";

export const galleryFilters = [
  "All",
  "Winter & Holiday",
  "Corporate",
  "Dining",
  "Receptions",
  "Private",
] as const;

export type GalleryFilter = (typeof galleryFilters)[number];

export type GalleryItem = {
  id: string;
  title: string;
  category: GalleryCategory;
  src: string;
  alt: string;
  aspect: "tall" | "wide" | "square";
  featured?: boolean;
};

export const galleryItems: GalleryItem[] = [
  {
    id: "winter-gala",
    title: "Elegant Winter Gala",
    category: "Winter & Holiday",
    src: photo("1764425505505-282c26c55dd7"),
    alt: "An ivory table set beside frosted Christmas trees and candlelight",
    aspect: "tall",
    featured: true,
  },
  {
    id: "holiday-party",
    title: "Corporate Holiday Celebration",
    category: "Winter & Holiday",
    src: photo("1763463608077-77bfdf304198"),
    alt: "A Christmas dinner table under a chandelier, with red and gold decorations",
    aspect: "wide",
    featured: true,
  },
  {
    id: "business-reception",
    title: "Modern Business Reception",
    category: "Corporate",
    src: photo("1515169067868-5387ec356754"),
    alt: "Guests talking over drinks at a standing reception",
    aspect: "tall",
    featured: true,
  },
  {
    id: "buffet",
    title: "Luxury Buffet Experience",
    category: "Dining",
    src: photo("1555244162-803834f70033"),
    alt: "A long catering table arranged with appetizers and serving pieces",
    aspect: "wide",
    featured: true,
  },
  {
    id: "private-celebration",
    title: "Intimate Private Celebration",
    category: "Private",
    src: photo("1536392706976-e486e2ba97af"),
    alt: "A long dinner table set with flowers, glassware, and candlelight",
    aspect: "tall",
    featured: true,
  },
  {
    id: "cocktail",
    title: "Sophisticated Cocktail Reception",
    category: "Receptions",
    src: photo("1514362545857-3bc16c4c7d1b"),
    alt: "A finished cocktail on a dark bar",
    aspect: "square",
    featured: true,
  },
  {
    id: "banquet",
    title: "Candlelit Banquet",
    category: "Corporate",
    src: photo("1519167758481-83f550bb49b3"),
    alt: "Round banquet tables with white linens in a warmly lit reception hall",
    aspect: "wide",
  },
  {
    id: "banquet-room",
    title: "Prepared Banquet Room",
    category: "Corporate",
    src: photo("1676734627786-a3662ff6a243"),
    alt: "Round banquet tables dressed in white linen with floral centerpieces and plated salads",
    aspect: "tall",
  },
  {
    id: "conference",
    title: "Business Gathering",
    category: "Corporate",
    src: photo("1540575467063-178a50c2df87"),
    alt: "A conference hall filled with a seated audience",
    aspect: "wide",
  },
  {
    id: "tree",
    title: "Winter Light",
    category: "Winter & Holiday",
    src: photo("1482517967863-00e15c9b44be"),
    alt: "A gold Christmas ornament on a tree, with stockings behind it",
    aspect: "tall",
  },
  {
    id: "festive-table",
    title: "Candlelit Place Settings",
    category: "Winter & Holiday",
    src: photo("1562050344-f7ad946cee35"),
    alt: "Place settings and lit candles running the length of a dinner table",
    aspect: "wide",
  },
  {
    id: "plated",
    title: "Plated Main Course",
    category: "Dining",
    src: photo("1467003909585-2f8a72700288"),
    alt: "A plated fish course with greens",
    aspect: "square",
  },
  {
    id: "salad",
    title: "Fresh Salad",
    category: "Dining",
    src: photo("1512621776951-a57141f2eefd"),
    alt: "A bowl of fresh vegetable salad",
    aspect: "tall",
  },
  {
    id: "dessert",
    title: "Dessert Course",
    category: "Dining",
    src: photo("1488477181946-6428a0291777"),
    alt: "A berry dessert served in a glass",
    aspect: "square",
  },
  {
    id: "champagne",
    title: "Cocktail Service",
    category: "Receptions",
    src: photo("1536935338788-846bb9981813"),
    alt: "A finished cocktail with citrus and berries",
    aspect: "tall",
  },
  {
    id: "bartender",
    title: "Bar Service",
    category: "Receptions",
    src: photo("1566417713940-fe7c737a9ef2"),
    alt: "A bartender pouring a drink at a bar",
    aspect: "wide",
  },
  {
    id: "dance",
    title: "Evening Dancing",
    category: "Receptions",
    src: photo("1504609813442-a8924e83f76e"),
    alt: "People dancing together in the evening",
    aspect: "wide",
  },
  {
    id: "dj",
    title: "Live DJ",
    category: "Receptions",
    src: photo("1571266028243-d220c6a7edbf"),
    alt: "A DJ performing with headphones at a mixing console",
    aspect: "tall",
  },
  {
    id: "floral-table",
    title: "Floral Reception Table",
    category: "Private",
    src: photo("1740120424442-ccd013ec9581"),
    alt: "A long table set with white roses and candles",
    aspect: "wide",
  },
  {
    id: "cake",
    title: "Celebration Cake",
    category: "Private",
    src: photo("1578985545062-69928b1d9587"),
    alt: "A chocolate celebration cake on a stand",
    aspect: "square",
  },
  {
    id: "shared-table",
    title: "A Shared Table",
    category: "Private",
    src: photo("1528605248644-14dd04022da1"),
    alt: "Friends sharing a meal together outdoors",
    aspect: "wide",
  },
  {
    id: "centerpiece",
    title: "Formal Table Setting",
    category: "Private",
    src: photo("1511795409834-ef04bbd61622"),
    alt: "A formal table set with glassware and a floral centerpiece",
    aspect: "tall",
  },
];

export const services = [
  {
    id: "corporate",
    number: "01",
    title: "Corporate Events & Holiday Parties",
    summary:
      "Seasonal parties, appreciation gatherings, and company celebrations shaped around your people, your calendar, and the tone of the room.",
    detail:
      "We plan the evening as a whole: arrival, food, remarks if you need them, and the point when the room should loosen. Holiday parties and team celebrations can stay polished without feeling stiff.",
    includes: [
      "Holiday parties and end-of-year gatherings",
      "Employee appreciation and team celebrations",
      "Guest counts from intimate dinners to larger receptions",
      "Coordination with your office, venue, and internal host",
    ],
    href: "/corporate-events",
    image: photo("1519167758481-83f550bb49b3"),
    alt: "Round banquet tables with white linens in a formal reception hall",
  },
  {
    id: "planning",
    number: "02",
    title: "Full-Service Event Planning",
    summary:
      "One point of contact from the first conversation through the last tray cleared: timeline, vendors, floor plan, and the decisions that keep a gathering calm.",
    detail:
      "You can ask us to hold the whole event, or only the pieces you do not want to manage. Either way, the plan is written down, priced against the budget you share, and confirmed before event day.",
    includes: [
      "Consultation and a written direction",
      "Timeline and run of show",
      "Vendor coordination",
      "Event-day point of contact",
    ],
    href: "/services#planning",
    image: photo("1550966871-3ed3cdb5ed0c"),
    alt: "A dining room with tables set in white linen before guests arrive",
  },
  {
    id: "catering",
    number: "03",
    title: "Catering & Buffet Coordination",
    summary:
      "Buffet dining, passed bites, and menus adjusted for vegetarian, vegan, and pork-free preferences, scaled to the guest count.",
    detail:
      "Menus follow the event, not the other way around. We account for dietary needs, cultural preferences, and how you want people to eat — seated, grazing, or a mix of both.",
    includes: [
      "Buffet stations and passed appetizers",
      "Vegetarian, vegan, and pork-free options",
      "Dessert and beverage coordination",
      "Serving staff arranged for the room",
    ],
    href: "/catering",
    image: photo("1555244162-803834f70033"),
    alt: "A professionally arranged buffet of appetizers",
  },
  {
    id: "design",
    number: "04",
    title: "Event Design & Decorations",
    summary:
      "Tables, light, flowers, and seasonal styling composed so the room feels intentional rather than crowded.",
    detail:
      "Winter galas, holiday color, and quiet ivory-and-champagne tables are all within reach. Decor is chosen to support the food, the photographs, and the way guests move.",
    includes: [
      "Table styling and centerpieces",
      "Seasonal and holiday decoration",
      "Lighting direction with the venue",
      "Setup that matches the floor plan",
    ],
    href: "/services#design",
    image: photo("1740120424442-ccd013ec9581"),
    alt: "A long table dressed with white roses and candles",
  },
  {
    id: "entertainment",
    number: "05",
    title: "Bar Service & Entertainment",
    summary:
      "Professional bar coordination and DJ entertainment arranged to match the formality of the evening, from a reception hour to a dance floor.",
    detail:
      "A bar can be a toast and a signature drink, or a full cocktail station. Music can stay in the background during dinner and carry the room afterward. We set that sequence with you.",
    includes: [
      "Bartender coordination",
      "Beverage planning",
      "DJ entertainment",
      "Timing between dinner, remarks, and dancing",
    ],
    href: "/services#entertainment",
    image: photo("1566417713940-fe7c737a9ef2"),
    alt: "A bartender preparing a drink behind a bar",
  },
  {
    id: "management",
    number: "06",
    title: "Photography & Event Management",
    summary:
      "Event-day coordination that keeps service moving, with photography planned so candid moments and formal details are both covered.",
    detail:
      "Management is the quiet work: vendors arriving in order, dietary plates leaving the kitchen, and a host who is not chasing the timeline. Photography is scheduled around speeches, the room, and guests.",
    includes: [
      "On-site coordination",
      "Setup and cleanup oversight",
      "Photography planning",
      "A single person watching the clock",
    ],
    href: "/services#management",
    image: photo("1515169067868-5387ec356754"),
    alt: "Guests talking over drinks at an evening reception",
  },
] as const;

export const processSteps = [
  {
    number: "01",
    title: "Consultation & Discovery",
    text: "We talk through the occasion, the guests, the date, the place, and what success looks like for you. Dietary needs, tone, and budget belong in this conversation.",
  },
  {
    number: "02",
    title: "Creative Design & Planning",
    text: "From that conversation we propose a direction: menu style, room layout, decor, bar, and entertainment. You see the plan before anything is confirmed.",
  },
  {
    number: "03",
    title: "Vendor Coordination & Preparation",
    text: "We coordinate catering, bar, decor, entertainment, and photography, confirm timing, and prepare a clear run of show. Availability is checked before we promise a service.",
  },
  {
    number: "04",
    title: "Event Execution & Management",
    text: "On the day, we manage setup, service, and cleanup so you can host. You stay informed through planning, not only on the morning of the event.",
  },
] as const;

export const commitments = [
  {
    title: "Personalized event planning",
    text: "Every event starts with your occasion and your guests. The plan is written for that gathering.",
  },
  {
    title: "Budget-conscious solutions",
    text: "We shape menu, staffing, and styling around the budget you share, and the proposal shows the shape of the spend before you commit.",
  },
  {
    title: "Carefully coordinated vendor services",
    text: "Catering, bar, decor, entertainment, and photography are arranged as one plan, timed to the venue.",
  },
  {
    title: "Attention to detail",
    text: "Place settings, dietary notes, the order of service, and the last look of the room are part of the work.",
  },
  {
    title: "Flexible menu and dietary accommodations",
    text: "Vegetarian, vegan, and pork-free menus can be built in, along with other requirements you tell us about.",
  },
  {
    title: "Professional event-day coordination",
    text: "Setup, service, and cleanup are managed on the day so you can stay with your guests.",
  },
  {
    title: "Clear communication",
    text: "Questions about the date, the count, or a change of plan are answered in plain language throughout planning.",
  },
] as const;

export const corporateOccasions = [
  ["Corporate holiday parties", "Seasonal gatherings that feel generous and well paced."],
  ["Employee appreciation events", "A clear thank-you, with food and a room that matches the gesture."],
  ["Company anniversary celebrations", "A milestone marked without turning the night into a production."],
  ["Executive dinners", "Smaller tables, quieter service, and a menu that can be discussed in advance."],
  ["Business networking receptions", "Standing service, a considered bar, and enough room to talk."],
  ["Corporate galas", "Formal dining, lighting, and a timeline built for speeches and hosting."],
  ["Product launches", "A reveal, a reception, and hospitality that keeps attention on the work."],
  ["Team celebrations", "Wins, offsites, and departures hosted with the same care as a client event."],
  ["Conferences and business gatherings", "Food, breaks, and receptions coordinated around the program."],
] as const;

export const privateOccasions = [
  ["Milestone birthdays", "A table, a cake, and a room scaled to the people who should be there."],
  ["Anniversaries", "Dinner that feels marked, whether it is a private room or a house."],
  ["Engagement gatherings", "A toast and a meal for the families and friends you want in the room."],
  ["Family holiday dinners", "Winter tables, familiar dishes, and service so the host can sit down."],
  ["Retirement evenings", "A send-off with remarks, a meal, and time that is not rushed."],
  ["Dinner parties", "At home or in a reserved room, with staffing matched to the guest list."],
] as const;

export const eventTypes = [
  "Corporate holiday party",
  "Employee appreciation",
  "Company anniversary",
  "Executive dinner",
  "Business networking reception",
  "Corporate gala",
  "Product launch",
  "Team celebration",
  "Conference or business gathering",
  "Private celebration",
  "Other",
] as const;

export const budgetOptions = [
  "Under $5,000",
  "$5,000–$10,000",
  "$10,000–$15,000",
  "$15,000–$25,000",
  "$25,000+",
] as const;

export const serviceOptions = [
  "Full-service event planning",
  "Corporate event coordination",
  "Private celebration",
  "Catering and buffet coordination",
  "Bar service",
  "Event design and decorations",
  "DJ and entertainment",
  "Photography",
  "Setup and cleanup",
] as const;

export const cateringChapters = [
  {
    title: "Buffet-style dining",
    text: "Stations are planned for the guest count and the shape of the room, so a line moves and the food still looks composed halfway through service. We coordinate setup, replenishment, and breakdown with the venue.",
    image: photo("1555244162-803834f70033"),
    alt: "A long buffet table of arranged appetizers and serving ware",
  },
  {
    title: "Passed appetizers",
    text: "Passed bites suit a reception hour, a launch, or the first half of a dinner. The menu can stay light or lead into a fuller buffet. Trays are timed so guests are not interrupted mid-conversation.",
    image: photo("1414235077428-338989a2e8c0"),
    alt: "A plated course being served at a candlelit table",
  },
  {
    title: "Fresh salads",
    text: "Salads can sit on the buffet or be served to the table. We plan for greens that hold through service, and for dressings and garnishes that stay separate when they should.",
    image: photo("1540420773420-3366772f4999"),
    alt: "A fresh green salad photographed from above",
  },
  {
    title: "Main courses",
    text: "Mains are chosen for the season and the style of service. Fish, beef, and vegetable plates can share a menu. Pork-free selections are planned as part of the menu, not as a last-minute substitution.",
    image: photo("1467003909585-2f8a72700288"),
    alt: "A plated fish main course with vegetables",
  },
  {
    title: "Vegetarian and vegan selections",
    text: "Plant-based dishes are composed as full plates, not a side of vegetables left over from another course. Tell us the counts early so the kitchen prepares them as part of service.",
    image: photo("1540189549336-e6e99c3679fe"),
    alt: "A colorful vegetable and grain bowl",
  },
  {
    title: "Dessert stations",
    text: "A dessert table, plated sweets, or a cake as the center of a celebration. Holiday events often want both a seasonal station and something sliced and served.",
    image: photo("1565958011703-44f9829ba187"),
    alt: "A berry dessert on a plate",
  },
  {
    title: "Beverage packages",
    text: "Soft drinks, coffee, a toast, or a fuller bar. Packages are built around the length of the event and whether guests are seated, standing, or moving between the two.",
    image: photo("1470337458703-46ad1756a187"),
    alt: "A cocktail being finished over ice at the bar",
  },
  {
    title: "Bartending and serving staff",
    text: "We coordinate professional bartenders and serving staff for the room. Staffing follows the guest count and the style of service, and it is confirmed with the vendors before the proposal is final.",
    image: photo("1719573019827-d06944a0c2be"),
    alt: "A server in formal dress carrying a tray",
  },
] as const;
