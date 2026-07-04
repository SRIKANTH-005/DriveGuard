export const storeConfig = {
  storeName: "PlayVerse",
  tagline: "Unleash Imagination in 3D",
  contact: {
    email: "hello@playverse.com",
    phone: "1-800-PLAY-NOW",
    address: "123 Imagination Way, Toyland, NY 10001",
  },
  theme: {
    colors: {
      primary: "#FF6B6B",      // Coral Red
      secondary: "#4ECDC4",    // Turquoise
      accent: "#FFD93D",       // Sunshine Yellow
      accent2: "#6C5CE7",      // Playful Violet
      background: "#FDF6EC",   // Warm Cream
      text: "#2D2A26",         // Soft Charcoal
    }
  },
  categories: [
    { id: "building-blocks", name: "Building Blocks", count: 18, color: "#FF6B6B" },
    { id: "dolls-figures", name: "Dolls & Figures", count: 12, color: "#4ECDC4" },
    { id: "outdoor", name: "Outdoor Play", count: 8, color: "#FFD93D" },
    { id: "educational", name: "Educational", count: 15, color: "#6C5CE7" },
    { id: "puzzles", name: "Puzzles", count: 10, color: "#FF6B6B" },
    { id: "ride-ons", name: "Ride-Ons", count: 6, color: "#4ECDC4" },
  ],
  ageRanges: [
    { id: "all", label: "All Ages" },
    { id: "0-2", label: "Baby (0-2 yrs)" },
    { id: "3-5", label: "Preschool (3-5 yrs)" },
    { id: "6-8", label: "Kids (6-8 yrs)" },
    { id: "9+", label: "Youth (9+ yrs)" },
  ],
  products: [
    {
      id: "turbo-racer",
      name: "Turbo Racer Roadster",
      price: 34.99,
      rating: 4.9,
      reviewsCount: 142,
      category: "ride-ons",
      ageRange: "3-5",
      badge: "Best Seller",
      model3d: "toy-car",
      description: "A premium, hand-finished concept racing car built from sustainable birch wood. Features rolling rubber wheels, a streamlined low-poly cabin, and chrome accents. Perfect for spark-starting active imagination and racing dreams.",
      specs: [
        "Material: Eco-friendly sustainable birch wood",
        "Paint: 100% non-toxic water-based organic dyes",
        "Ages: 3 years and up",
        "Dimensions: 8.5\" L x 4\" W x 3.2\" H",
        "Safety: ASTM F963 & EN71 certified"
      ],
      features: [
        "Interactive rolling rubber-grip wheels",
        "Sleek aerodynamic sports design",
        "Sized perfectly for preschooler hands"
      ]
    },
    {
      id: "cruiser-bike",
      name: "Cruiser Balance Bike",
      price: 49.99,
      rating: 4.8,
      reviewsCount: 96,
      category: "ride-ons",
      ageRange: "3-5",
      badge: "Top Rated",
      model3d: "toy-bike",
      description: "Learn to ride with style! This wooden balance bike features a heavy stable body frame, high-grip rubber tyres, and comfortable steering handle grips. Helps young toddlers learn coordination and balance.",
      specs: [
        "Material: Sustainable birch plywood",
        "Paint: Child-friendly non-toxic stain",
        "Ages: 2 to 5 years",
        "Seat height: Adjustable",
        "Dimensions: 34\" L x 15\" W x 22\" H"
      ],
      features: [
        "Ergonomic wooden seat with safety stopper",
        "Low-friction ball-bearing wheels for smooth glide",
        "Lightweight frame for easy child transport"
      ]
    },
    {
      id: "laser-blaster",
      name: "Cosmic Laser Blaster",
      price: 29.99,
      rating: 4.7,
      reviewsCount: 88,
      category: "educational",
      ageRange: "6-8",
      badge: "STEM Play",
      model3d: "toy-blaster",
      description: "Embark on galactic space Tag missions! Featuring a sleek turquoise polymer shell, a glowing mock energy cell, and a scope, this toy blaster is perfect for active, safe laser tag games in the backyard.",
      specs: [
        "Material: ABS bio-composite plastic",
        "Ages: 6 years and up",
        "Muzzle: standard orange safety barrel",
        "Dimensions: 11\" L x 6.5\" H x 2.2\" W",
        "No battery required: fully mechanical sound clicker"
      ],
      features: [
        "Satisfying mechanical spring trigger click",
        "Includes visual lens scope targeting guide",
        "Fully safety certified conforming to ASTM rules"
      ]
    },
    {
      id: "steam-locomotive",
      name: "Retro Steam Locomotive",
      price: 39.99,
      rating: 4.9,
      reviewsCount: 115,
      category: "building-blocks",
      ageRange: "3-5",
      badge: "Wooden Craft",
      model3d: "toy-train",
      description: "A gorgeous retro train engine crafted from premium hardwood. Features a details boiler tank, chimney stack, rear engineer cabin, and six rolling track wheels. Compatible with all major wooden tracks.",
      specs: [
        "Material: High-end solid beechwood",
        "Paint: Sweat-proof baby-safe lacquer",
        "Ages: 3 years and up",
        "Dimensions: 9\" L x 3.5\" H x 2.8\" W"
      ],
      features: [
        "Six rolling track-conforming axle wheels",
        "Magnetic coupling links on front and back",
        "Sleek low-poly cabin finish"
      ]
    },
    {
      id: "stacking-totem",
      name: "Chroma Stacking Totem",
      price: 24.99,
      rating: 4.8,
      reviewsCount: 89,
      category: "building-blocks",
      ageRange: "0-2",
      badge: "Eco Friendly",
      model3d: "building-blocks",
      description: "A modern spin on the classic stacking toy. These solid wood geometric elements can be combined in endless variations. Aids hand-eye coordination, pattern recognition, and early cognitive motor functions.",
      specs: [
        "Material: Hardwood maple & beech",
        "Paint: Safe food-grade finishes",
        "Ages: 12 months and up",
        "Weight: 1.2 lbs",
        "Origin: Responsibly made in Europe"
      ],
      features: [
        "6 inter-locking colorful geometric components",
        "Soft-touch rounded safety corners",
        "Heavy stable base prevents easy tipping"
      ]
    },
    {
      id: "galactic-explorer",
      name: "Cosmic Odyssey Rocket",
      price: 45.00,
      rating: 4.7,
      reviewsCount: 64,
      category: "educational",
      ageRange: "6-8",
      badge: "STEM Toy",
      model3d: "space-rocket",
      description: "Embark on interplanetary missions! This futuristic space shuttle features snap-on thrusters, dual booster fins, and a removable command cabin. Crafted in beautiful high-impact colors to capture the wonder of space research.",
      specs: [
        "Material: Durable bio-composite plastic",
        "Ages: 5 to 9 years",
        "Assembly: Snaps together (no glue required)",
        "Height: 12 inches fully assembled",
        "Care: Wipe clean with damp cloth"
      ],
      features: [
        "Modular snap-together fins and thrusters",
        "Internal hollow capsule chamber for action figures",
        "Smooth tactile matte finish"
      ]
    },
    {
      id: "playbot-buddy",
      name: "PlayBot Helper v2",
      price: 59.99,
      rating: 5.0,
      reviewsCount: 205,
      category: "educational",
      ageRange: "6-8",
      badge: "Popular",
      model3d: "toy-robot",
      description: "Meet PlayBot, your child's first interactive coding companion. Explore early structural design, spatial awareness, and storytelling with this cute boxy robot featuring poseable limbs, turning head, and shiny antenna.",
      specs: [
        "Material: ABS bio-plastic & wood composites",
        "Ages: 6 years and up",
        "Battery: Not required (mechanical joints)",
        "Dimensions: 9.5\" H x 6\" W x 4\" D",
        "Certifications: CE, FCC, RoHS"
      ],
      features: [
        "12 fully articulation friction joints",
        "360-degree rotating sensory dome head",
        "Sturdy design built to withstand high-impact play"
      ]
    },
    {
      id: "trail-bike",
      name: "Mini Moto Trail Bike",
      price: 54.99,
      rating: 4.6,
      reviewsCount: 72,
      category: "ride-ons",
      ageRange: "6-8",
      badge: "New",
      model3d: "toy-bike",
      description: "A rugged, mini trail dirt bike built for indoor racing tracks. Features dual forks, horizontal handlebars, engine detail blocks, and heavy rubber tread tires for high-traction riding simulations.",
      specs: [
        "Material: Durable composite & solid maple wood",
        "Ages: 5 to 8 years",
        "Weight Capacity: Up to 60 lbs",
        "Dimensions: 28\" L x 12\" W x 18\" H"
      ],
      features: [
        "Realistic dirt-bike body posture",
        "Anti-slip handlebars and seat wrap",
        "Available in high-contrast styling colors"
      ]
    },
    {
      id: "water-blaster",
      name: "Hydro-Blast Super Soaker",
      price: 32.99,
      rating: 4.5,
      reviewsCount: 54,
      category: "outdoor",
      ageRange: "6-8",
      badge: "Water Play",
      model3d: "toy-blaster",
      description: "Get ready for wet summer fun! Features a double-barrel water tank, scope sight, trigger pull, and a bright coral safety muzzle. Delivers safe and fun hydration battles.",
      specs: [
        "Material: Bio-plastic polymer",
        "Ages: 5 years and up",
        "Safety: Soft plastic edges",
        "Capacity: 16 fl oz tank reservoir"
      ],
      features: [
        "Dual expansion chamber for pump action",
        "Integrated targeting sight glass",
        "Super light even when fully loaded with water"
      ]
    },
    {
      id: "iron-horse-train",
      name: "Classic Iron Horse Train",
      price: 42.99,
      rating: 4.8,
      reviewsCount: 63,
      category: "puzzles",
      ageRange: "9+",
      badge: "Collector",
      model3d: "toy-train",
      description: "An advanced steam train modeling kit. Designed for older youth to explore assembly, mechanical linkages, and historical engineering concepts while building a beautiful retro engine display piece.",
      specs: [
        "Material: Hard maple & steel axles",
        "Ages: 8 years and up",
        "Includes: Track display base",
        "Dimensions: 10\" L x 4.2\" H"
      ],
      features: [
        "Highly detailed cabin and boiler shapes",
        "Fully rotating track rod systems",
        "Excellent shelf collectible artwork"
      ]
    }
  ]
};
