/* =========================================================
   TRIP TOGETHER — Sample Data Catalog
   ========================================================= */

export const TRAVELERS = [
  {
    id: 'u-aarav',
    name: 'Aarav Mehta',
    initials: 'AM',
    avatarColor: 'linear-gradient(135deg, #0EA5E9, #0369A1)',
    age: 26,
    location: 'Bengaluru, India',
    verified: true,
    match: 96,
    travelMonth: '2027-03',
    budget: 899,
    interests: ['Mountains', 'Photography', 'Adventure', 'Backpacking'],
    preferredDestinations: ['Ladakh', 'Spiti Valley', 'Nepal'],
    languages: ['English', 'Hindi'],
    travelStyle: 'Early Riser • Scenic Explorer',
    pastTrips: 11,
    rating: 4.9,
    bio: 'Product designer and landscape photographer planning high-altitude road trips and starry mountain camps. Always down for sunrise hikes and local street food.'
  },
  {
    id: 'u-elena',
    name: 'Elena Rostova',
    initials: 'ER',
    avatarColor: 'linear-gradient(135deg, #F97316, #EA580C)',
    age: 28,
    location: 'Berlin, Germany',
    verified: true,
    match: 93,
    travelMonth: '2027-02',
    budget: 1350,
    interests: ['Beaches', 'Food & Culture', 'Wellness', 'Solo Travel'],
    preferredDestinations: ['Bali', 'Santorini', 'Sri Lanka'],
    languages: ['English', 'German', 'Russian'],
    travelStyle: 'Slow Travel • Boutique Stays',
    pastTrips: 14,
    rating: 5.0,
    bio: 'Remote UX researcher hunting for sunny surf towns, morning yoga cafes, and sunset cliff views. Love splitting coastal villas with respectful travelers.'
  },
  {
    id: 'u-marcus',
    name: 'Marcus Vance',
    initials: 'MV',
    avatarColor: 'linear-gradient(135deg, #0F172A, #334155)',
    age: 30,
    location: 'Seattle, USA',
    verified: true,
    match: 91,
    travelMonth: '2027-04',
    budget: 1650,
    interests: ['Road Trips', 'Mountains', 'Photography', 'Adventure'],
    preferredDestinations: ['Pacific Coast', 'Iceland', 'Banff'],
    languages: ['English', 'Spanish'],
    travelStyle: 'Camper Van • National Parks',
    pastTrips: 17,
    rating: 4.9,
    bio: 'Software engineer obsessed with coastal highway camper road trips, coffee stops, and misty pine trails. Happy to share driving and route playlists!'
  },
  {
    id: 'u-sana',
    name: 'Sana Kapoor',
    initials: 'SK',
    avatarColor: 'linear-gradient(135deg, #0284C7, #0EA5E9)',
    age: 24,
    location: 'Mumbai, India',
    verified: true,
    match: 89,
    travelMonth: '2027-01',
    budget: 450,
    interests: ['Mountains', 'Wellness', 'Photography', 'Backpacking'],
    preferredDestinations: ['Coorg', 'Munnar', 'Rishikesh'],
    languages: ['English', 'Hindi', 'Marathi'],
    travelStyle: 'Weekend Escapes • Eco Lodges',
    pastTrips: 8,
    rating: 4.8,
    bio: 'Architect who escapes city rush on long weekends for rainforest trails, waterfall treks, and artisan coffee estates.'
  },
  {
    id: 'u-lucas',
    name: 'Lucas Moreau',
    initials: 'LM',
    avatarColor: 'linear-gradient(135deg, #0369A1, #0F172A)',
    age: 29,
    location: 'Lyon, France',
    verified: true,
    match: 88,
    travelMonth: '2027-05',
    budget: 1850,
    interests: ['Food & Culture', 'Beaches', 'Photography', 'Adventure'],
    preferredDestinations: ['Santorini', 'Amalfi Coast', 'Kyoto'],
    languages: ['French', 'English', 'Italian'],
    travelStyle: 'Culinary Explorer • Island Hopping',
    pastTrips: 19,
    rating: 4.9,
    bio: 'Pastry chef & amateur filmmaker building visual travel journals. Always researching hidden bakeries, ferry schedules, and golden-hour viewpoints.'
  },
  {
    id: 'u-maya',
    name: 'Maya Lin',
    initials: 'ML',
    avatarColor: 'linear-gradient(135deg, #FB923C, #F97316)',
    age: 25,
    location: 'Singapore',
    verified: true,
    match: 92,
    travelMonth: '2027-02',
    budget: 980,
    interests: ['Beaches', 'Adventure', 'Wellness', 'Backpacking'],
    preferredDestinations: ['Bali', 'Phuket', 'Palawan'],
    languages: ['English', 'Mandarin'],
    travelStyle: 'Island Snorkeling • Social Hostels',
    pastTrips: 12,
    rating: 4.9,
    bio: 'Data analyst taking workation breaks across Southeast Asia. Big fan of scuba mornings, scooter rides, and group night-market feasts.'
  },
  {
    id: 'u-noah',
    name: 'Noah Patel',
    initials: 'NP',
    avatarColor: 'linear-gradient(135deg, #1E293B, #0284C7)',
    age: 27,
    location: 'Toronto, Canada',
    verified: false,
    match: 85,
    travelMonth: '2027-03',
    budget: 1150,
    interests: ['Road Trips', 'Food & Culture', 'Backpacking'],
    preferredDestinations: ['Pacific Coast', 'Portugal', 'Ladakh'],
    languages: ['English', 'Gujarati'],
    travelStyle: 'Flexible Budget • Spontaneous',
    pastTrips: 6,
    rating: 4.7,
    bio: 'Grad student wrapping up my thesis and ready for an epic spring journey. Friendly, easygoing, and always keeps an offline map handy.'
  },
  {
    id: 'u-chloe',
    name: 'Chloe Bennett',
    initials: 'CB',
    avatarColor: 'linear-gradient(135deg, #38BDF8, #0284C7)',
    age: 31,
    location: 'Melbourne, Australia',
    verified: true,
    match: 90,
    travelMonth: '2027-06',
    budget: 2400,
    interests: ['Mountains', 'Food & Culture', 'Photography', 'Wellness'],
    preferredDestinations: ['Santorini', 'Swiss Alps', 'Coorg'],
    languages: ['English'],
    travelStyle: 'Balanced Comfort • Scenic Trains',
    pastTrips: 21,
    rating: 5.0,
    bio: 'Pediatric nurse who plans thoughtful 10-day escapes. Love scenic hikes by day and relaxed group dinners sharing travel stories by night.'
  }
];

export const TRIPS = [
  {
    id: 'trip-ladakh',
    title: 'Ladakh High-Pass & Pangong Expedition',
    destination: 'Leh & Nubra Valley, Ladakh',
    startLocation: 'New Delhi, India',
    departureDate: '2027-03-14',
    returnDate: '2027-03-21',
    budget: 680,
    maxTravelers: 6,
    category: 'Mountains',
    image: 'assets/images/trip-mountains.jpg',
    hostId: 'u-aarav',
    members: ['u-aarav', 'u-sana', 'u-noah', 'u-maya'],
    description: 'Acclimatize in Leh, ride across Khardung La pass, camp beside Pangong Tso under Milky Way skies, and visit ancient cliffside monasteries together.',
    highlights: ['Shared 4x4 SUV & fuel split', 'Boutique ladakhi homestays', 'Pangong lakeside eco-camp', 'Acclimatization day & permits handled'],
    itinerary: [
      { day: 'Day 1', title: 'Arrive in Leh & Rest', detail: 'Airport pickup, warm butter tea welcome, evening Leh Market stroll.' },
      { day: 'Day 2', title: 'Sham Valley Monasteries', detail: 'Hall of Fame, Magnetic Hill, Sangam confluence & Alchi.' },
      { day: 'Day 3', title: 'Khardung La to Nubra Valley', detail: 'Cross one of the world’s highest motorable passes, Hunder sand dunes.' },
      { day: 'Day 4-5', title: 'Pangong Lake & Stargazing', detail: 'Shyok river route to Pangong Tso, astrophotography night & return via Chang La.' }
    ],
    budgetBreakdown: { stays: 260, transport: 210, food: 120, permitsAndActivities: 90 }
  },
  {
    id: 'trip-bali',
    title: 'Bali Coastal Cove & Ubud Wellness Tribe',
    destination: 'Ubud & Nusa Penida, Bali',
    startLocation: 'Singapore',
    departureDate: '2027-02-08',
    returnDate: '2027-02-15',
    budget: 920,
    maxTravelers: 6,
    category: 'Beach',
    image: 'assets/images/trip-beach.jpg',
    hostId: 'u-elena',
    members: ['u-elena', 'u-maya', 'u-chloe'],
    description: 'Split a sunlit tropical villa in Ubud, catch sunrise waves in Canggu, snorkel with manta rays off Nusa Penida, and explore emerald rice terraces.',
    highlights: ['Shared 4-bedroom infinity pool villa', 'Private boat to Nusa Penida coves', 'Sunrise Mt. Batur optional hike', 'Daily healthy breakfast included'],
    itinerary: [
      { day: 'Day 1', title: 'Canggu Welcome Sunset', detail: 'Check into villa, beach club welcome dinner & introductions.' },
      { day: 'Day 2-3', title: 'Nusa Penida Island Hopping', detail: 'Kelingking cliffs, Crystal Bay snorkeling & manta point boat tour.' },
      { day: 'Day 4-6', title: 'Ubud Jungle & Waterfalls', detail: 'Tegallalang rice terraces, Tirta Empul, yoga & local cooking workshop.' }
    ],
    budgetBreakdown: { stays: 380, transport: 160, food: 210, permitsAndActivities: 170 }
  },
  {
    id: 'trip-pch',
    title: 'Pacific Coast Highway Sunset Van Road Trip',
    destination: 'Big Sur & Monterey, California',
    startLocation: 'San Francisco, USA',
    departureDate: '2027-04-10',
    returnDate: '2027-04-16',
    budget: 1450,
    maxTravelers: 5,
    category: 'Adventure',
    image: 'assets/images/trip-roadtrip.jpg',
    hostId: 'u-marcus',
    members: ['u-marcus', 'u-noah', 'u-lucas'],
    description: 'Cruising Highway 1 from San Francisco to Santa Barbara with cliffside camper stops, redwood hikes, Bixby Bridge sunsets, and bonfire nights.',
    highlights: ['Shared luxury camper + SUV convoy', 'Reserved oceanfront campsites', 'Big Sur redwood trail passes', 'Shared camp kitchen & playlist'],
    itinerary: [
      { day: 'Day 1', title: 'SF Pickup to Half Moon Bay', detail: 'Stock up at Ferry Building, coastal drive & lighthouse sunset.' },
      { day: 'Day 2-3', title: 'Monterey & Big Sur Cliffs', detail: '17-Mile Drive, McWay Falls, Pfeiffer Beach & redwood trails.' },
      { day: 'Day 4-6', title: 'Morro Bay to Santa Barbara', detail: 'Elephant seal rookery, kayak harbor & coastal wine tasting.' }
    ],
    budgetBreakdown: { stays: 490, transport: 520, food: 290, permitsAndActivities: 150 }
  },
  {
    id: 'trip-coorg',
    title: 'Coorg Misty Rainforest & Waterfall Escape',
    destination: 'Coorg & Chikmagalur, India',
    startLocation: 'Bengaluru, India',
    departureDate: '2027-01-23',
    returnDate: '2027-01-26',
    budget: 290,
    maxTravelers: 8,
    category: 'Weekend Trips',
    image: 'assets/images/trip-forest.jpg',
    hostId: 'u-sana',
    members: ['u-sana', 'u-aarav', 'u-elena', 'u-maya', 'u-noah'],
    description: 'A refreshing 4-day long-weekend retreat into misty pine canopies, suspension bridges, coffee plantation walks, and Tadiandamol peak trekking.',
    highlights: ['Heritage coffee estate bungalow', 'Guided rainforest canopy trek', 'Private tempo traveler from Bengaluru', 'Bonfire & local Kodava cuisine'],
    itinerary: [
      { day: 'Day 1', title: 'Bengaluru Departure & Estate Check-in', detail: 'Early drive, plantation walk & freshly roasted filter coffee.' },
      { day: 'Day 2', title: 'Tadiandamol Trek & Falls', detail: 'Summit trek through shola forests followed by Abbey Falls.' },
      { day: 'Day 3-4', title: 'Mandalpatti Sunrise & Return', detail: 'Jeep ride above the clouds, bamboo bridge walk & return to city.' }
    ],
    budgetBreakdown: { stays: 120, transport: 75, food: 65, permitsAndActivities: 30 }
  },
  {
    id: 'trip-santorini',
    title: 'Santorini & Cyclades Solo-Friendly Sailing',
    destination: 'Oia & Paros, Greece',
    startLocation: 'Athens, Greece',
    departureDate: '2027-05-18',
    returnDate: '2027-05-25',
    budget: 1790,
    maxTravelers: 6,
    category: 'Solo Travel',
    image: 'assets/images/trip-destination.jpg',
    hostId: 'u-lucas',
    members: ['u-lucas', 'u-chloe', 'u-elena'],
    description: 'Designed specifically for solo travelers who want built-in company! Explore whitewashed Oia alleys, catamaran caldera sailing, and Paros beaches.',
    highlights: ['Private twin-share Cycladic suites', 'Full-day Caldera sunset catamaran', 'High-speed island ferry tickets', 'Golden hour photography walk'],
    itinerary: [
      { day: 'Day 1-2', title: 'Athens Acropolis & Ferry to Paros', detail: 'Rooftop welcome tapas, morning ferry & Naoussa harbor evening.' },
      { day: 'Day 3-5', title: 'Santorini Fira-to-Oia Trail', detail: 'Scenic cliffside hike, caldera catamaran cruise & Akrotiri ruins.' },
      { day: 'Day 6-7', title: 'Amoudi Bay & Farewell Dinner', detail: 'Cliffside swim, local vineyard tasting & sunset dinner.' }
    ],
    budgetBreakdown: { stays: 780, transport: 340, food: 390, permitsAndActivities: 280 }
  },
  {
    id: 'trip-alps',
    title: 'Alpine Lakes & Panorama Ridge Trek',
    destination: 'Interlaken & Zermatt, Alps',
    startLocation: 'Zurich, Switzerland',
    departureDate: '2027-06-12',
    returnDate: '2027-06-19',
    budget: 2150,
    maxTravelers: 6,
    category: 'Mountains',
    image: 'assets/images/hero-travel.jpg',
    hostId: 'u-chloe',
    members: ['u-chloe', 'u-marcus', 'u-aarav'],
    description: 'Traverse turquoise glacial lakes, ride panoramic alpine trains, hike ridge viewpoints above Lauterbrunnen, and share mountain chalet dinners.',
    highlights: ['Cozy alpine chalet shared rooms', 'Scenic train pass coordination', 'Oeschinensee & Five Lakes trail', 'Group gear & route briefing'],
    itinerary: [
      { day: 'Day 1-2', title: 'Zurich to Lauterbrunnen Valley', detail: '72 waterfalls valley walk & mountain gondola to Mürren.' },
      { day: 'Day 3-5', title: 'Oeschinensee & Zermatt', detail: 'Turquoise alpine lake hike, Gornergrat Matterhorn sunrise.' },
      { day: 'Day 6-7', title: 'Interlaken Kayaking & Departure', detail: 'Morning kayak on Lake Brienz & farewell Swiss fondue.' }
    ],
    budgetBreakdown: { stays: 890, transport: 540, food: 460, permitsAndActivities: 260 }
  }
];

export const INITIAL_CHATS = [
  {
    id: 'chat-ladakh',
    tripId: 'trip-ladakh',
    title: 'Ladakh High-Pass Tribe',
    subtitle: 'Leh & Nubra • Mar 14–21, 2027',
    image: 'assets/images/trip-mountains.jpg',
    unread: 2,
    members: ['u-aarav', 'u-sana', 'u-noah', 'u-maya'],
    messages: [
      {
        id: 'm1',
        senderId: 'u-aarav',
        senderName: 'Aarav Mehta',
        initials: 'AM',
        color: 'linear-gradient(135deg, #0EA5E9, #0369A1)',
        time: '09:15 AM',
        text: 'Welcome everyone to the Ladakh group! I locked in our 4x4 Innova driver who knows the Shyok route well.',
        card: {
          title: 'Transport & Stay Confirmed',
          detail: 'Leh Heritage Homestay (₹32/night) + 4x4 SUV (₹210 split across 6 travelers).'
        }
      },
      {
        id: 'm2',
        senderId: 'u-sana',
        senderName: 'Sana Kapoor',
        initials: 'SK',
        color: 'linear-gradient(135deg, #0284C7, #0EA5E9)',
        time: '09:28 AM',
        text: 'Amazing! Should we book the morning 6:30 AM Delhi–Leh flight together so we all arrive at the same time?'
      },
      {
        id: 'm3',
        senderId: 'u-maya',
        senderName: 'Maya Lin',
        initials: 'ML',
        color: 'linear-gradient(135deg, #FB923C, #F97316)',
        time: '09:42 AM',
        text: 'Yes! Morning flight gives the best mountain window views and full Day 1 acclimatization.'
      }
    ]
  },
  {
    id: 'chat-bali',
    tripId: 'trip-bali',
    title: 'Bali Coastal & Ubud Squad',
    subtitle: 'Bali • Feb 8–15, 2027',
    image: 'assets/images/trip-beach.jpg',
    unread: 1,
    members: ['u-elena', 'u-maya', 'u-chloe'],
    messages: [
      {
        id: 'b1',
        senderId: 'u-elena',
        senderName: 'Elena Rostova',
        initials: 'ER',
        color: 'linear-gradient(135deg, #F97316, #EA580C)',
        time: 'Yesterday',
        text: 'Found two gorgeous villas in Ubud with fast Wi-Fi and a shared infinity pool. Leaning toward Villa Tegal Sari!',
        card: {
          title: 'Accommodation Shortlist',
          detail: 'Villa Tegal Sari — ₹54/person per night including breakfast & airport transfer.'
        }
      },
      {
        id: 'b2',
        senderId: 'u-chloe',
        senderName: 'Chloe Bennett',
        initials: 'CB',
        color: 'linear-gradient(135deg, #38BDF8, #0284C7)',
        time: '10:05 AM',
        text: 'Count me in for Villa Tegal Sari! Also let us reserve the early Nusa Penida boat for Day 2.'
      }
    ]
  },
  {
    id: 'chat-pch',
    tripId: 'trip-pch',
    title: 'Highway 1 Van Convoy',
    subtitle: 'Big Sur • Apr 10–16, 2027',
    image: 'assets/images/trip-roadtrip.jpg',
    unread: 0,
    members: ['u-marcus', 'u-noah', 'u-lucas'],
    messages: [
      {
        id: 'p1',
        senderId: 'u-marcus',
        senderName: 'Marcus Vance',
        initials: 'MV',
        color: 'linear-gradient(135deg, #0F172A, #334155)',
        time: 'Yesterday',
        text: 'Pfeiffer Big Sur campsites opened up this morning — grabbed two ocean-ridge spots right next to each other!'
      }
    ]
  },
  {
    id: 'chat-coorg',
    tripId: 'trip-coorg',
    title: 'Coorg Rainforest Retreat',
    subtitle: 'Coorg • Jan 23–26, 2027',
    image: 'assets/images/trip-forest.jpg',
    unread: 0,
    members: ['u-sana', 'u-aarav', 'u-elena', 'u-maya', 'u-noah'],
    messages: [
      {
        id: 'c1',
        senderId: 'u-sana',
        senderName: 'Sana Kapoor',
        initials: 'SK',
        color: 'linear-gradient(135deg, #0284C7, #0EA5E9)',
        time: '2 days ago',
        text: 'Pack waterproof trekking shoes and a light fleece — mornings in Coorg estates are misty and around 13°C!'
      }
    ]
  }
];

export const INITIAL_REQUESTS = [
  {
    id: 'req-1',
    type: 'invitation',
    fromId: 'u-elena',
    tripId: 'trip-bali',
    title: 'Invited you to join "Bali Coastal Cove & Ubud Wellness Tribe"',
    message: 'Hey! Loved your travel interests—we have 1 villa room open for Feb 8–15.',
    status: 'pending',
    time: '2h ago'
  },
  {
    id: 'req-2',
    type: 'connection',
    fromId: 'u-marcus',
    tripId: null,
    title: 'Marcus Vance wants to connect as a Travel Buddy',
    message: 'Saw you also enjoy mountain photography and road trips. Let’s connect for spring plans!',
    status: 'pending',
    time: '1d ago'
  }
];

export const COVER_OPTIONS = [
  { label: 'Mountains', value: 'assets/images/trip-mountains.jpg' },
  { label: 'Beach', value: 'assets/images/trip-beach.jpg' },
  { label: 'Road Trip', value: 'assets/images/trip-roadtrip.jpg' },
  { label: 'Forest', value: 'assets/images/trip-forest.jpg' },
  { label: 'Destination', value: 'assets/images/trip-destination.jpg' },
  { label: 'Alpine Lake', value: 'assets/images/hero-travel.jpg' }
];
