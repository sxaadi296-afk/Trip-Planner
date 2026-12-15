export const ORIGIN_CITIES = {
  Islamabad: { multiplier: 1.0, baseDistanceBonus: 0 },
  Lahore: { multiplier: 1.25, baseDistanceBonus: 380 },
  Karachi: { multiplier: 2.3, baseDistanceBonus: 1450 },
  Peshawar: { multiplier: 1.1, baseDistanceBonus: 180 },
  Abbottabad: { multiplier: 0.9, baseDistanceBonus: -110 },
  Multan: { multiplier: 1.5, baseDistanceBonus: 540 },
};

export const VEHICLE_TYPES = [
  {
    id: "660cc",
    name: "660cc Hatchback (Alto / Mira)",
    avgKmPerLiter: 16.5,
    canDoOffroad: false,
    advice: "Carpeted roads (Murree, Swat, KKH) par best fuel average, lekin off-road tracks ke liye local 4x4 Jeep zaroori hogi.",
  },
  {
    id: "1300cc",
    name: "1300cc–1500cc Sedan (Corolla / City)",
    avgKmPerLiter: 13.0,
    canDoOffroad: false,
    advice: "Family comfort aur highways ke liye ideal, lekin lakes/meadows ke kachhe tracks par neeche lagne ka khatra hota hai.",
  },
  {
    id: "suv",
    name: "4x4 SUV / Vigo (Prado / Fortuner / Revo)",
    avgKmPerLiter: 8.5,
    canDoOffroad: true,
    advice: "Har tarah ke pahari aur off-road tracks (Deosai, Mahodand, Kumrat) par aasani se ja sakti hai!",
  },
];

export const PAKISTAN_DESTINATIONS = [
  {
    id: "hunza",
    name: "Hunza Valley",
    province: "Gilgit-Baltistan",
    tagline: "Rakaposhi views, Baltit Fort & Attabad Lake",
    distanceFromIsbKm: 600,
    petrolPrice: 265,
    tollAndMiscCar: 4500,
    localBusPerPerson: 6500,
    localJeepPerDay: 8500,
    dailyFoodPerPerson: 2200,
    requires4x4ForSpots: false,
    hotels: [
      { name: "Eagle's Nest Hotel", tier: "Luxury", perNight: 18500, rating: "4.9", tag: "Best View" },
      { name: "Hunza Serena Inn", tier: "Standard", perNight: 11000, rating: "4.7", tag: "Top Rated" },
      { name: "Karimabad Backpackers Lodge", tier: "Cheapest", perNight: 4200, rating: "4.4", tag: "Budget Pick" },
    ],
    restaurants: [
      { name: "Glacier Breeze (Passu)", dish: "Apricot Cake & Yak Burger", avgMeal: 1400 },
      { name: "Cafe De Hunza", dish: "Walnut Cake & Coffee", avgMeal: 950 },
      { name: "Hidden Paradise Karimabad", dish: "Chapshuro & Trout Fish", avgMeal: 1100 },
    ],
    spots: [
      { name: "Attabad Lake", costPerPerson: 1500, note: "Boating & Jet Ski" },
      { name: "Baltit & Altit Forts", costPerPerson: 1000, note: "Entry Ticket + Guide" },
      { name: "Passu Cones & Hussaini Bridge", costPerPerson: 500, note: "Bridge Crossing" },
      { name: "Khunjerab Pass (Pak-China Border)", costPerPerson: 2000, note: "National Park Fee" },
    ],
    weatherProfile: {
      baseTempC: 11,
      clearJourney:
        "Karakoram Highway (KKH) bilkul smooth aur carpeted hai. Hazara Motorway se Besham aur Chilas tak 14-16 ghante ka scenic aur aaramdeh safar rahega.",
      badWeatherJourney:
        "Tez barish ya barfbari mein KKH par patthar girne (landsliding) aur Attabad Tunnels ke bahir road block hone ka khatra hota hai.",
      roadPoints: [
        {
          point: "Kohistan Section (Besham se Dasu)",
          riskLevel: "High Risk in Rain",
          badNote: "Barish mein shooting stones aur mudslides ka sab se zyada khatra isi point par hota hai.",
          clearNote: "Road khula hai, lekin single-lane patches par ehtiyat se overtake karein.",
        },
        {
          point: "Babusar Top vs. KKH Route",
          riskLevel: "Seasonal / Snow",
          badNote: "Barfbari mein Babusar Top band ho jata hai; sirf KKH (via Besham) hi khula rehta hai.",
          clearNote: "Garmiyon mein Babusar route 3 ghante bacha leta hai aur views kamaal hain.",
        },
      ],
    },
  },
  {
    id: "skardu",
    name: "Skardu Valley",
    province: "Gilgit-Baltistan",
    tagline: "Shangrila, Deosai Plains & Cold Desert",
    distanceFromIsbKm: 640,
    petrolPrice: 265,
    tollAndMiscCar: 5000,
    localBusPerPerson: 7500,
    localJeepPerDay: 10000,
    dailyFoodPerPerson: 2300,
    requires4x4ForSpots: true,
    hotels: [
      { name: "Shangrila Resort Skardu", tier: "Luxury", perNight: 24000, rating: "4.9", tag: "Iconic Stay" },
      { name: "Kharpocho View Hotel", tier: "Standard", perNight: 9500, rating: "4.6", tag: "Best Value" },
      { name: "Skardu City Guest House", tier: "Cheapest", perNight: 3800, rating: "4.3", tag: "Cheapest" },
    ],
    restaurants: [
      { name: "Dewan-e-Khas Skardu", dish: "Balti Gosht & Mamtu", avgMeal: 1300 },
      { name: "Pagoda Restaurant", dish: "Fresh Grilled Trout", avgMeal: 1500 },
      { name: "Karakoram Cafe", dish: "Butter Tea & Desi Karahi", avgMeal: 900 },
    ],
    spots: [
      { name: "Upper Kachura & Shangrila Lake", costPerPerson: 1200, note: "Entry + Boating" },
      { name: "Deosai National Park", costPerPerson: 2500, note: "4x4 Jeep + Park Fee" },
      { name: "Sarfaranga Cold Desert", costPerPerson: 800, note: "Quad Bike / Camping" },
      { name: "Manthoka Waterfall", costPerPerson: 600, note: "Sightseeing & Tea" },
    ],
    weatherProfile: {
      baseTempC: 9,
      clearJourney:
        "Naya bana hua Jaglot-Skardu Road (JSR) ab bohot behtareen hai. Jaglot se Skardu sirf 3.5 ghante mein tay ho jata hai.",
      badWeatherJourney:
        "Tez barish ya toofan mein Jaglot-Skardu gorge mein landslides aur Deosai Plains mein barf/keechad ki wajah se track band ho sakta hai.",
      roadPoints: [
        {
          point: "Jaglot – Skardu Road (Astak Nala)",
          riskLevel: "High Risk in Rain",
          badNote: "Pahari naalon mein tughyani aur patthar girne se road kuch ghanton ke liye block ho sakta hai.",
          clearNote: "Newly carpeted dual-lane road, bilkul smooth driving experience.",
        },
        {
          point: "Deosai Top (Sheosar Lake Track)",
          riskLevel: "4x4 Only",
          badNote: "Halki barish ya barf mein bhi track phislan bhara ho jata hai; choti gari bilkul na le jayein.",
          clearNote: "4x4 Jeep par aasani se cross hota hai, din ke waqt mausam khushgawar rehta hai.",
        },
      ],
    },
  },
  {
    id: "kumrat",
    name: "Kumrat Valley",
    province: "Upper Dir, KPK",
    tagline: "Jahaz Banda Meadows, Katora Lake & Kala Chashma",
    distanceFromIsbKm: 370,
    petrolPrice: 265,
    tollAndMiscCar: 3000,
    localBusPerPerson: 4200,
    localJeepPerDay: 8500,
    dailyFoodPerPerson: 1850,
    requires4x4ForSpots: true,
    hotels: [
      { name: "Kumrat Glamping & Luxury Pods", tier: "Luxury", perNight: 14500, rating: "4.8", tag: "Forest Pods" },
      { name: "Panjkora River Resort Thal", tier: "Standard", perNight: 7500, rating: "4.5", tag: "Riverside" },
      { name: "Thal Bazar Wooden Inn", tier: "Cheapest", perNight: 3200, rating: "4.2", tag: "Cheapest" },
    ],
    restaurants: [
      { name: "Thal Trout & BBQ Point", dish: "Fresh River Trout & Karahi", avgMeal: 1150 },
      { name: "Kumrat Jungle Cafe", dish: "Desi Chicken & Tandoori Roti", avgMeal: 900 },
      { name: "Jahaz Banda Base Dhaba", dish: "Daal Mash & Kashmiri Chai", avgMeal: 550 },
    ],
    spots: [
      { name: "Kumrat Forest & Kala Chashma", costPerPerson: 1400, note: "4x4 Jeep Split" },
      { name: "Jahaz Banda & Katora Lake", costPerPerson: 2200, note: "Jeep + Guided Hike" },
      { name: "Dojanga Waterfall", costPerPerson: 800, note: "Sightseeing" },
    ],
    weatherProfile: {
      baseTempC: 12,
      clearJourney:
        "Swat Motorway se Chakdara aur Timergara hote hue Thal tak carpeted road hai. Thal se aage Kumrat jungle ke liye 4x4 Jeep zaroori hai.",
      badWeatherJourney:
        "Barish mein Thal se Kumrat ka kachha pathreela track pani ke bahao se kat jata hai aur Jahaz Banda trek par phislan barh jati hai.",
      roadPoints: [
        {
          point: "Thal to Kumrat Jungle Track",
          riskLevel: "Extreme Off-Road",
          badNote: "Barish mein darya ke kinare track doob sakta hai, choti gari bilkul phans jayegi.",
          clearNote: "Sirf 4x4 SUV ya local Jeep par 1 ghante ka adventurous river-side track.",
        },
        {
          point: "Dir to Thal Mountain Bends",
          riskLevel: "Moderate",
          badNote: "Dhund aur barish mein visibility kam ho jati hai.",
          clearNote: "Smooth paved road, aam gari aasani se Thal tak pahunch jati hai.",
        },
      ],
    },
  },
  {
    id: "chitral",
    name: "Chitral & Kalash Valley",
    province: "Khyber Pakhtunkhwa",
    tagline: "Lowari Tunnel, Bumburet Kalash Culture & Tirich Mir",
    distanceFromIsbKm: 410,
    petrolPrice: 265,
    tollAndMiscCar: 3400,
    localBusPerPerson: 4800,
    localJeepPerDay: 8000,
    dailyFoodPerPerson: 1900,
    requires4x4ForSpots: true,
    hotels: [
      { name: "Hindukush Heights Chitral", tier: "Luxury", perNight: 19000, rating: "4.9", tag: "Royal View" },
      { name: "Kalash Continental Bumburet", tier: "Standard", perNight: 8000, rating: "4.6", tag: "Cultural Stay" },
      { name: "Chitral River View Lodge", tier: "Cheapest", perNight: 3500, rating: "4.3", tag: "Budget Pick" },
    ],
    restaurants: [
      { name: "Chitral Heritage Kitchen", dish: "Chitrali Pilaf & Shish Kebab", avgMeal: 1100 },
      { name: "Bumburet Valley Cafe", dish: "Walnut Bread & Honey", avgMeal: 750 },
      { name: "Mountain Inn Restaurant", dish: "Mutton Rosh & Trout", avgMeal: 1250 },
    ],
    spots: [
      { name: "Bumburet & Rumbur (Kalash Valleys)", costPerPerson: 1600, note: "Jeep + Museum Entry" },
      { name: "Chitral Gol National Park", costPerPerson: 1200, note: "Markhor Spotting" },
      { name: "Garam Chashma (Hot Springs)", costPerPerson: 1400, note: "Sulphur Bath + Drive" },
    ],
    weatherProfile: {
      baseTempC: 13,
      clearJourney:
        "Lowari Tunnel banne ke baad ab poora saal Chitral ka safar bohot aasan aur 10-11 ghante mein mukammal ho jata hai.",
      badWeatherJourney:
        "Ayun se Kalash valleys (Bumburet) jane wala tang pahari raasta barish mein landslides aur patharon ki wajah se band ho sakta hai.",
      roadPoints: [
        {
          point: "Ayun to Bumburet (Kalash Track)",
          riskLevel: "Narrow Cliff Road",
          badNote: "Barish mein kachha pahari track phislan bhara aur khatarnak ho jata hai.",
          clearNote: "Tang cliff road hai, experienced driver ya local Jeep behtar rehti hai.",
        },
        {
          point: "Lowari Tunnel Approach (Dir Side)",
          riskLevel: "Snow in Winter",
          badNote: "Shadeed barfbari mein tunnel ke bahir snow chains ke baghair gari nahi ja sakti.",
          clearNote: "All-weather tunnel bilkul clear aur safe hai.",
        },
      ],
    },
  },
  {
    id: "fairymeadows",
    name: "Fairy Meadows & Nanga Parbat",
    province: "Gilgit-Baltistan",
    tagline: "Killer Mountain Basecamp, Raikot Bridge & Beyal Camp",
    distanceFromIsbKm: 520,
    petrolPrice: 265,
    tollAndMiscCar: 4000,
    localBusPerPerson: 5800,
    localJeepPerDay: 9500,
    dailyFoodPerPerson: 2200,
    requires4x4ForSpots: true,
    hotels: [
      { name: "Raikot Sarai Luxury Huts", tier: "Luxury", perNight: 17500, rating: "4.9", tag: "Nanga Parbat View" },
      { name: "Fairy Meadows Cottages", tier: "Standard", perNight: 10500, rating: "4.7", tag: "Wooden Huts" },
      { name: "Greenland Camping & Huts", tier: "Cheapest", perNight: 4500, rating: "4.4", tag: "Adventure Camp" },
    ],
    restaurants: [
      { name: "Fairy Meadows Dining Hall", dish: "Hot Chicken Soup & Karahi", avgMeal: 1300 },
      { name: "Raikot Bridge Midway Stop", dish: "Desi Omelette, Paratha & Chai", avgMeal: 650 },
      { name: "Beyal Camp Bonfire BBQ", dish: "Live Trout & Seekh Kabab", avgMeal: 1450 },
    ],
    spots: [
      { name: "Raikot to Tattu World-Famous Jeep Track", costPerPerson: 2400, note: "Mandatory Local Jeep" },
      { name: "Tattu to Fairy Meadows Hike / Horse", costPerPerson: 1800, note: "3-Hour Scenic Trek" },
      { name: "Beyal Camp & Nanga Parbat Basecamp", costPerPerson: 1000, note: "Glacier Viewpoint" },
    ],
    weatherProfile: {
      baseTempC: 8,
      clearJourney:
        "Raikot Bridge tak apni gari/bus par jayein, wahan se duniya ke mashhoor thrilling jeep track aur 3 ghante ke trek ke baad jannat-nazeer maidan!",
      badWeatherJourney:
        "Raikot se Tattu ka jeep track barish mein foran band kar diya jata hai kyunke pahar se patthar girne ka shadeed khatra hota hai.",
      roadPoints: [
        {
          point: "Raikot Bridge to Tattu Village Track",
          riskLevel: "World's Thrilling Track",
          badNote: "Halki barish mein bhi local administration jeep track band kar deti hai.",
          clearNote: "Sirf local experienced jeep drivers ke sath jayein; apni koi gari allow nahi.",
        },
        {
          point: "Chilas to Raikot Bridge (KKH)",
          riskLevel: "Heat / Rockfall",
          badNote: "Barish mein KKH par malba aa sakta hai.",
          clearNote: "Carpeted highway hai, lekin garmiyon mein AC aur radiator coolant check rakhein.",
        },
      ],
    },
  },
  {
    id: "swat",
    name: "Swat & Kalam",
    province: "Khyber Pakhtunkhwa",
    tagline: "Switzerland of Pakistan — Mahodand Lake & Malam Jabba",
    distanceFromIsbKm: 320,
    petrolPrice: 265,
    tollAndMiscCar: 2800,
    localBusPerPerson: 3800,
    localJeepPerDay: 7000,
    dailyFoodPerPerson: 1800,
    requires4x4ForSpots: true,
    hotels: [
      { name: "Pearl Continental Malam Jabba", tier: "Luxury", perNight: 22000, rating: "4.8", tag: "5-Star Luxury" },
      { name: "Walnut Heights Kalam", tier: "Standard", perNight: 8500, rating: "4.6", tag: "River View" },
      { name: "Bahrain Riverside Inn", tier: "Cheapest", perNight: 3500, rating: "4.3", tag: "Cheapest" },
    ],
    restaurants: [
      { name: "Chinar Restaurant Mingora", dish: "Chapli Kabab & Namkeen Tikka", avgMeal: 1000 },
      { name: "Kalam Trout Farm", dish: "Fried Swat Trout", avgMeal: 1300 },
      { name: "Malam Jabba Top Cafe", dish: "Hot Chocolate & BBQ", avgMeal: 950 },
    ],
    spots: [
      { name: "Malam Jabba Ski Resort", costPerPerson: 2500, note: "Chairlift & Zipline" },
      { name: "Mahodand Lake & Ushu Forest", costPerPerson: 1800, note: "4x4 Jeep Share" },
      { name: "White Palace Marghazar", costPerPerson: 500, note: "Historic Tour" },
    ],
    weatherProfile: {
      baseTempC: 14,
      clearJourney:
        "Swat Motorway (M-16) ke zariye Mingora tak safar intehai tez aur aaramdeh hai. Kalam tak bhi carpeted road maujood hai.",
      badWeatherJourney:
        "Bahrain se Kalam ke darmiyan barish mein darya ke kinare road phislan bhara ho jata hai, aur Malam Jabba top par dhund barh jati hai.",
      roadPoints: [
        {
          point: "Bahrain to Kalam Road",
          riskLevel: "Moderate / Landslide",
          badNote: "Barish mein pahari malba girne aur traffic jam ka imkaan hota hai.",
          clearNote: "Carpeted road hai, lekin mor (turns) tang hain isliye speed control rakhein.",
        },
        {
          point: "Kalam to Mahodand Lake Track",
          riskLevel: "Off-Road / 4x4",
          badNote: "Barish mein pani ke bahao tez ho jate hain, safar khatarnak ho sakta hai.",
          clearNote: "Sirf 4x4 SUV ya local Jeep par jayein, choti gari is track par mat daalein.",
        },
      ],
    },
  },
  {
    id: "naran",
    name: "Naran & Kaghan",
    province: "Khyber Pakhtunkhwa",
    tagline: "Saif-ul-Malook, Babusar Top & Lulusar Lake",
    distanceFromIsbKm: 280,
    petrolPrice: 265,
    tollAndMiscCar: 2200,
    localBusPerPerson: 3200,
    localJeepPerDay: 6500,
    dailyFoodPerPerson: 1900,
    requires4x4ForSpots: true,
    hotels: [
      { name: "Northern Retreat Naran", tier: "Luxury", perNight: 15000, rating: "4.8", tag: "Top Comfort" },
      { name: "Pine Park Shogran", tier: "Standard", perNight: 9000, rating: "4.7", tag: "Scenic Meadows" },
      { name: "Kunhar River View Lodge", tier: "Cheapest", perNight: 3600, rating: "4.2", tag: "Budget Friendly" },
    ],
    restaurants: [
      { name: "Moon Restaurant Naran", dish: "Mutton Karahi & Trout", avgMeal: 1200 },
      { name: "Punjab Tikka House", dish: "Chicken Sajji & Naan", avgMeal: 850 },
      { name: "Shogran Hilltop Cafe", dish: "Paratha & Chai", avgMeal: 500 },
    ],
    spots: [
      { name: "Lake Saif-ul-Malook", costPerPerson: 1500, note: "Jeep Track + Boat" },
      { name: "Siri Paye Meadows (Shogran)", costPerPerson: 1400, note: "Jeep Ride" },
      { name: "Babusar Top & Lulusar Lake", costPerPerson: 700, note: "Road Trip Stop" },
    ],
    weatherProfile: {
      baseTempC: 12,
      clearJourney:
        "Mansehra aur Balakot se hote hue Naran tak road bilkul saaf aur khula hai. Family cars ke liye behtareen route hai.",
      badWeatherJourney:
        "Tez barish mein Kaghan valley mein glaciers ke pighalne aur landslides se road block ho sakta hai, jabke sardiyon mein Naran road band rehta hai.",
      roadPoints: [
        {
          point: "Kiwai to Shogran Steep Climb",
          riskLevel: "Steep / Slippery",
          badNote: "Barish mein gari ke tyres slip kar sakte hain, 1st/2nd gear ka istemal karein.",
          clearNote: "Steep charhai hai lekin road pakka hai; gari ka engine aur brakes check rakhein.",
        },
        {
          point: "Saif-ul-Malook Jeep Track",
          riskLevel: "Extreme Off-Road",
          badNote: "Barish ya barf mein track band kar diya jata hai, paidal ya gari par bilkul na jayein.",
          clearNote: "Sirf 4x4 Jeep par 45 minute ka adventurous safar.",
        },
      ],
    },
  },
  {
    id: "kashmir",
    name: "Neelum Valley (AJK)",
    province: "Azad Kashmir",
    tagline: "Arang Kel, Ratti Gali & Keran Riverbank",
    distanceFromIsbKm: 290,
    petrolPrice: 265,
    tollAndMiscCar: 2000,
    localBusPerPerson: 3400,
    localJeepPerDay: 7500,
    dailyFoodPerPerson: 1750,
    requires4x4ForSpots: true,
    hotels: [
      { name: "Neelum Elites Sharda", tier: "Luxury", perNight: 13500, rating: "4.8", tag: "Riverfront" },
      { name: "Keran Resort", tier: "Standard", perNight: 7500, rating: "4.6", tag: "Best Location" },
      { name: "Kel Valley Guest House", tier: "Cheapest", perNight: 3200, rating: "4.3", tag: "Super Cheap" },
    ],
    restaurants: [
      { name: "Wadi-e-Neelum Dhaba", dish: "Kashmiri Chai & Rogan Josh", avgMeal: 900 },
      { name: "Sharda River View", dish: "Desi Murgh Karahi", avgMeal: 1050 },
      { name: "Arang Kel Meadow Cafe", dish: "Pakoras & Noon Chai", avgMeal: 450 },
    ],
    spots: [
      { name: "Arang Kel", costPerPerson: 1200, note: "Cable Car + Hike" },
      { name: "Ratti Gali Lake", costPerPerson: 2200, note: "4x4 Jeep + Horse Ride" },
      { name: "Kutton Waterfall & Keran", costPerPerson: 500, note: "Sightseeing" },
    ],
    weatherProfile: {
      baseTempC: 13,
      clearJourney:
        "Muzaffarabad se Athmuqam aur Keran tak Darya-e-Neelum ke sath khubsurat aur aasan safar rehta hai.",
      badWeatherJourney:
        "Kashmir mein barish achanak hoti hai—Sharda se Kel ke darmiyan kachha track keechad aur landslides ki wajah se band ho sakta hai.",
      roadPoints: [
        {
          point: "Athmuqam to Sharda Patch",
          riskLevel: "Moderate in Rain",
          badNote: "Pahari chashmon ka pani road par aa jata hai aur patthar girne ka dar rehta hai.",
          clearNote: "Aam gari aasani se Sharda tak ja sakti hai.",
        },
        {
          point: "Sharda to Kel & Ratti Gali",
          riskLevel: "4x4 Mandatory",
          badNote: "Barish mein track intihai khatarnak aur phislan bhara ho jata hai.",
          clearNote: "4x4 Jeep hire karein; Kel pahunch kar chairlift se Arang Kel jayein.",
        },
      ],
    },
  },
  {
    id: "murree",
    name: "Murree & Nathia Gali",
    province: "Punjab / KPK",
    tagline: "Quick weekend escape — Pipeline Track & Mushkpuri",
    distanceFromIsbKm: 75,
    petrolPrice: 265,
    tollAndMiscCar: 1000,
    localBusPerPerson: 1500,
    localJeepPerDay: 3000,
    dailyFoodPerPerson: 1800,
    requires4x4ForSpots: false,
    hotels: [
      { name: "Pearl Continental Bhurban", tier: "Luxury", perNight: 28000, rating: "4.9", tag: "Luxury Escape" },
      { name: "Hotel Elites Nathia Gali", tier: "Standard", perNight: 9500, rating: "4.6", tag: "Forest View" },
      { name: "Mall Road Budget Residency", tier: "Cheapest", perNight: 3500, rating: "4.1", tag: "Cheapest" },
    ],
    restaurants: [
      { name: "Taj Mahal Restaurant Nathia Gali", dish: "Famous Patakha Chicken", avgMeal: 1150 },
      { name: "Lintott's Cafe", dish: "Steaks & Coffee", avgMeal: 1400 },
      { name: "Gloria Jean's Mall Road", dish: "Pastries & Espresso", avgMeal: 950 },
    ],
    spots: [
      { name: "Mushkpuri Top Trek", costPerPerson: 300, note: "Wildlife Entry Fee" },
      { name: "Patriata (New Murree)", costPerPerson: 1600, note: "Chairlift & Cable Car" },
      { name: "Ayubia Pipeline Track", costPerPerson: 300, note: "Scenic Walk" },
    ],
    weatherProfile: {
      baseTempC: 15,
      clearJourney:
        "Islamabad se Murree Expressway (E-75) ke zariye sirf 1.5 ghante ka super smooth safar hai.",
      badWeatherJourney:
        "Sardiyon ki barfbari mein traffic jam aur black ice (tyre slip) ka sab se bara masla hota hai, aur Galiyat road par gehri dhund hoti hai.",
      roadPoints: [
        {
          point: "Lower Topa to Jhika Gali & Kuldana",
          riskLevel: "Snow / Traffic Jam",
          badNote: "Barfbari mein gariyan slip hoti hain aur ghanton traffic block rehta hai.",
          clearNote: "Bilkul saaf double road, lekin weekend par rush se bachne ke liye subah niklein.",
        },
        {
          point: "Barian to Nathia Gali Bends",
          riskLevel: "Fog & Sharp Turns",
          badNote: "Barish aur badalon mein visibility bohot kam ho jati hai, fog lights on rakhein.",
          clearNote: "Pine trees ke darmiyan khubsurat drive, har gari ke liye suitable.",
        },
      ],
    },
  },
  {
    id: "gwadar",
    name: "Gwadar & Hingol Coast",
    province: "Balochistan",
    tagline: "Makran Coastal Highway, Kund Malir & Princess of Hope",
    distanceFromIsbKm: 1650,
    petrolPrice: 265,
    tollAndMiscCar: 4000,
    localBusPerPerson: 8500,
    localJeepPerDay: 9000,
    dailyFoodPerPerson: 2100,
    requires4x4ForSpots: false,
    hotels: [
      { name: "Pearl Continental Gwadar", tier: "Luxury", perNight: 21000, rating: "4.8", tag: "Koh-e-Batil View" },
      { name: "Sadaf Resort Gwadar", tier: "Standard", perNight: 8500, rating: "4.5", tag: "Beachfront" },
      { name: "Ormara Beach Huts", tier: "Cheapest", perNight: 4000, rating: "4.3", tag: "Budget Beach" },
    ],
    restaurants: [
      { name: "Gwadar Sea View Grill", dish: "Fresh Red Snapper & Prawns", avgMeal: 1500 },
      { name: "Ormara Coastal Dhaba", dish: "Balochi Sajji & Fish", avgMeal: 1100 },
      { name: "Marine Drive Cafe", dish: "Fried Calamari & Chai", avgMeal: 850 },
    ],
    spots: [
      { name: "Kund Malir Beach & Princess of Hope", costPerPerson: 800, note: "Hingol National Park" },
      { name: "Buzi Pass & Ormara Hammerhead", costPerPerson: 600, note: "Coastal Highway Stop" },
      { name: "Gwadar Koh-e-Batil & Sunset Point", costPerPerson: 1000, note: "Boating + Viewpoint" },
    ],
    weatherProfile: {
      baseTempC: 25,
      clearJourney:
        "Makran Coastal Highway (N-10) Pakistan ke sab se khoobsurat aur makkhan jaise smooth highways mein se ek hai.",
      badWeatherJourney:
        "Monsoon ki tez barishon mein Hingol River aur pahari naalon mein flash floods ki wajah se highway kuch ghanton ke liye ruk sakta hai.",
      roadPoints: [
        {
          point: "Buzi Pass (Hingol National Park)",
          riskLevel: "Steep Coastal Curves",
          badNote: "Barish mein pahar se pathar girne ka khatra hota hai, raat mein safar na karein.",
          clearNote: "Duniya ke behtareen coastal views, har gari aaram se chal sakti hai.",
        },
        {
          point: "Zero Point to Ormara Stretch",
          riskLevel: "Long Distance / Fuel",
          badNote: "Tez samandari hawaon aur barish mein visibility kam ho sakti hai.",
          clearNote: "Fuel tank full rakhein kyunke petrol pumps ke darmiyan fasla zyada hai.",
        },
      ],
    },
  },
];