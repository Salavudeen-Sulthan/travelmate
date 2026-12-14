import { insforge } from './insforge';
import { Destination } from '../types';

export const fallbackDestinations: Destination[] = [
  {
    id: 'd1',
    name: 'Kerala Backwaters & Hills',
    country: 'India',
    city: 'Alleppey & Munnar',
    description: "God's Own Country — famous for tranquil palm-fringed backwaters, spice plantations, lush misty tea gardens of Munnar, and serene Ayurvedic wellness retreats.",
    image_url: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80',
    average_budget: 22000,
    best_time: 'Oct - Mar',
    rating: 4.9,
    category: 'Nature',
    latitude: 9.4981,
    longitude: 76.3388,
    popular_attractions: ['Alleppey Houseboat Cruise', 'Munnar Tea Estates', 'Athirappilly Waterfalls', 'Varkala Cliff Beach', 'Periyar National Park'],
    food_recommendations: ['Kerala Sadya on Banana Leaf', 'Appam with Vegetable Stew', 'Karimeen Pollichathu', 'Malabar Parotta'],
    travel_tips: ['Book houseboats 2 weeks in advance', 'Carry light woolens for Munnar hill station', 'Try genuine Ayurvedic massage at certified centers'],
    safety_tips: ['Follow life-jacket rules on boat rides', 'Stay hydrated in coastal areas', 'Keep insect repellent handy in hill stations'],
    daily_cost: 3200
  },
  {
    id: 'd2',
    name: 'Goa Beaches & Heritage',
    country: 'India',
    city: 'Panaji & North Goa',
    description: 'India tropical sunshine capital with golden sand beaches, vibrant nightlife, Portuguese colonial architecture, and fresh seafood shacks.',
    image_url: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80',
    average_budget: 18000,
    best_time: 'Nov - Feb',
    rating: 4.8,
    category: 'Beach',
    latitude: 15.2993,
    longitude: 74.1240,
    popular_attractions: ['Palolem Beach', 'Basilica of Bom Jesus', 'Fort Aguada', 'Dudhsagar Waterfalls', 'Anjuna Flea Market'],
    food_recommendations: ['Goan Fish Curry & Rice', 'Bebinca Dessert', 'Prawn Balchao', 'Poi Bread & Cafreal'],
    travel_tips: ['Rent a scooter for easy transit along coastal roads', 'Explore Old Goa early morning for quiet photography', 'Respect beach flags indicating swimming safety'],
    safety_tips: ['Avoid swimming during high red flag currents', 'Use licensed taxi services or prepaid cabs', 'Keep valuables safe at beach parties'],
    daily_cost: 2800
  },
  {
    id: 'd3',
    name: 'Ooty Queen of Hills',
    country: 'India',
    city: 'Ooty, Tamil Nadu',
    description: 'Nestled in the Nilgiri hills, featuring scenic toy train rides, botanical gardens, pine forests, homemade chocolates, and panoramic viewpoint peaks.',
    image_url: 'https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=1200&q=80',
    average_budget: 14000,
    best_time: 'Sep - May',
    rating: 4.7,
    category: 'Mountains',
    latitude: 11.4102,
    longitude: 76.6950,
    popular_attractions: ['Nilgiri Mountain Railway (Toy Train)', 'Ooty Lake & Boating', 'Doddabetta Peak', 'Government Botanical Garden', 'Pykara Waterfalls'],
    food_recommendations: ['Nilgiri Fresh Brewed Tea', 'Ooty Homemade Chocolates', 'Hot Vada & Sambar', 'Eucalyptus Honey Treats'],
    travel_tips: ['Advance booking for the toy train is essential', 'Carry warm jackets as temperatures drop at night', 'Visit tea factories for fresh samples'],
    safety_tips: ['Drive carefully on hairpin bends', 'Keep warm clothing for kids', 'Beware of wild animal crossings in forest reserves'],
    daily_cost: 2200
  },
  {
    id: 'd4',
    name: 'Kodaikanal Princess of Hill Stations',
    country: 'India',
    city: 'Kodaikanal, Tamil Nadu',
    description: 'A tranquil misty mountain retreat centered around a star-shaped lake, dense pine forests, cascading waterfalls, and cool crisp weather.',
    image_url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
    average_budget: 13500,
    best_time: 'Oct - Jun',
    rating: 4.6,
    category: 'Mountains',
    latitude: 10.2381,
    longitude: 77.4892,
    popular_attractions: ['Kodaikanal Lake Cycling & Boating', 'Coakers Walk', 'Pillar Rocks', 'Pine Forest', 'Silver Cascade Falls'],
    food_recommendations: ['Homemade Dark Chocolates', 'Tibetan Momos & Thukpa', 'Fresh Plum & Pear Jam', 'Hot Masala Chai'],
    travel_tips: ['Cycle around the lake in the morning', 'Purchase authentic spices from cooperative stores', 'Ideal for quiet nature hikes'],
    safety_tips: ['Avoid hiking off marked trails in dense fog', 'Carry umbrellas as sudden rains are common'],
    daily_cost: 2000
  },
  {
    id: 'd5',
    name: 'Chennai Cultural Gateway',
    country: 'India',
    city: 'Chennai, Tamil Nadu',
    description: 'The cultural capital of South India boasting Marina Beach, centuries-old Dravidian temples, rich Carnatic music, and world-renowned South Indian cuisine.',
    image_url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80',
    average_budget: 12000,
    best_time: 'Nov - Feb',
    rating: 4.6,
    category: 'Cultural',
    latitude: 13.0827,
    longitude: 80.2707,
    popular_attractions: ['Marina Beach & Lighthouse', 'Kapaleeshwarar Temple Mylapore', 'San Thome Cathedral', 'DakshinaChitra Heritage Village', 'Mahabalipuram Shore Temples'],
    food_recommendations: ['Chennai Degree Filter Coffee', 'Crispy Masala Ghee Roast Dosa', 'Chettinad Spicy Biryani', 'Sundal on the beach'],
    travel_tips: ['Use the Chennai Metro for fast travel', 'Visit Mylapore in the morning', 'Take a day trip to UNESCO Mahabalipuram'],
    safety_tips: ['Stay hydrated during noon hours', 'Respect temple dress codes (traditional attire)'],
    daily_cost: 1900
  },
  {
    id: 'd6',
    name: 'Madurai Temple City',
    country: 'India',
    city: 'Madurai, Tamil Nadu',
    description: 'An ancient historic city on the Vaigai River, globally acclaimed for the stunning colorful sculpted gopurams of Meenakshi Amman Temple and vibrant food culture.',
    image_url: 'https://images.unsplash.com/photo-1600100397608-f010f443b71a?auto=format&fit=crop&w=1200&q=80',
    average_budget: 11000,
    best_time: 'Oct - Mar',
    rating: 4.7,
    category: 'Cultural',
    latitude: 9.9252,
    longitude: 78.1198,
    popular_attractions: ['Meenakshi Amman Temple', 'Thirumalai Nayakkar Mahal', 'Gandhi Memorial Museum', 'Vandiyur Mariamman Teppakulam', 'Koodal Azhagar Temple'],
    food_recommendations: ['Jigarthanda cold dessert drink', 'Madurai Bun Parotta', 'Kari Dosa', 'Mutton Sukka'],
    travel_tips: ['Witness the night ceremony at Meenakshi temple at 9 PM', 'Visit Thirumalai Nayakkar palace light show', 'Taste famous Jigarthanda'],
    safety_tips: ['Phones and cameras restricted inside main sanctum', 'Dress modestly for sacred spaces'],
    daily_cost: 1800
  },
  {
    id: 'd7',
    name: 'Coimbatore & Isha Yoga Hub',
    country: 'India',
    city: 'Coimbatore, Tamil Nadu',
    description: 'The Manchester of South India situated at the foothills of the Western Ghats, home to the iconic Adiyogi Shiva Statue, waterfalls, and peaceful temples.',
    image_url: 'https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?auto=format&fit=crop&w=1200&q=80',
    average_budget: 12500,
    best_time: 'Sep - Mar',
    rating: 4.5,
    category: 'Cultural',
    latitude: 11.0168,
    longitude: 76.9558,
    popular_attractions: ['Adiyogi Shiva 112ft Statue & Isha Yoga Center', 'Marudhamalai Hill Temple', 'Siruvani Waterfalls', 'Gedee Car Museum', 'Vellingiri Hills'],
    food_recommendations: ['Kovai Annapoorna Sambar & Idli', 'Siruvani sweet water tea', 'Pallipalayam Chicken', 'Elaneer Payasam'],
    travel_tips: ['Spend an evening at Adiyogi for the 3D Laser Show', 'Visit Siruvani Waterfalls with prior forest permission', 'Gateway hub to Ooty and Valparai'],
    safety_tips: ['Carry valid ID cards for forest checkposts', 'Book ashram stays early'],
    daily_cost: 1900
  },
  {
    id: 'd8',
    name: 'Manali Alpine Paradise',
    country: 'India',
    city: 'Manali, Himachal Pradesh',
    description: 'High-altitude Himalayan wonderland with snow-capped peaks, pine forests, Rohtang Pass glaciers, river rafting, and cozy mountain cafes in Old Manali.',
    image_url: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80',
    average_budget: 24000,
    best_time: 'Oct - Jun',
    rating: 4.9,
    category: 'Adventure',
    latitude: 32.2396,
    longitude: 77.1887,
    popular_attractions: ['Rohtang Pass & Snow Point', 'Solang Valley Adventure Arena', 'Atal Tunnel & Sissu', 'Hadimba Temple', 'Old Manali Hippie Cafes'],
    food_recommendations: ['Siddu traditional steamed bread', 'Trout Fish preparations', 'Hot Momos and Thukpa', 'Himachali Dham'],
    travel_tips: ['Secure Atal Tunnel & Rohtang permits in advance', 'Acclimatize properly before high altitude activities', 'Rent snow gear from registered government stalls'],
    safety_tips: ['Check weather reports before mountain passes', 'Keep warm thermal layers even in early summer'],
    daily_cost: 3000
  },
  {
    id: 'd9',
    name: 'Jaipur Pink City',
    country: 'India',
    city: 'Jaipur, Rajasthan',
    description: 'The majestic royal capital of Rajasthan featuring formidable hilltop forts, pink sandstone palaces, bustling bazaars, and rich Rajputana heritage.',
    image_url: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80',
    average_budget: 20000,
    best_time: 'Oct - Mar',
    rating: 4.8,
    category: 'Cultural',
    latitude: 26.9124,
    longitude: 75.7873,
    popular_attractions: ['Amber Fort & Palace', 'Hawa Mahal (Palace of Winds)', 'City Palace & Museum', 'Jantar Mantar Observatory', 'Nahargarh Fort Sunset Point'],
    food_recommendations: ['Dal Baati Churma', 'Pyaaz Kachori from Rawat Mishthan', 'Ghewar sweet', 'Laal Maas'],
    travel_tips: ['Purchase composite ticket for major monuments', 'Visit Nahargarh Fort around 5 PM for city panorama', 'Shop for block print textiles at Johari Bazaar'],
    safety_tips: ['Bargain politely at street markets', 'Use authorized government tourist guides'],
    daily_cost: 2700
  },
  {
    id: 'd10',
    name: 'Mumbai The City of Dreams',
    country: 'India',
    city: 'Mumbai, Maharashtra',
    description: 'The bustling financial and entertainment capital with the historic Gateway of India, iconic Marine Drive Queen Necklace, colonial landmarks, and street food glory.',
    image_url: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=1200&q=80',
    average_budget: 25000,
    best_time: 'Nov - Feb',
    rating: 4.7,
    category: 'City',
    latitude: 18.9220,
    longitude: 72.8347,
    popular_attractions: ['Gateway of India & Taj Palace Hotel', 'Marine Drive Sunset Walk', 'Elephanta Caves UNESCO', 'Chhatrapati Shivaji Maharaj Terminus', 'Bandra Bandstand'],
    food_recommendations: ['Mumbai Vada Pav & Pav Bhaji', 'Bombil Fry & Coastal Seafood', 'Parsi Berry Pulao & Bun Maska', 'Kala Khatta Gola at Chowpatty'],
    travel_tips: ['Take local trains during non-peak hours (11am-4pm)', 'Catch the breeze at Marine Drive in late evening', 'Take a ferry to Elephanta Island'],
    safety_tips: ['Be mindful of belongings in crowded stations', 'Prefer metered black-and-yellow or app cabs'],
    daily_cost: 3400
  },
  {
    id: 'd11',
    name: 'Dubai Futuristic Oasis',
    country: 'UAE',
    city: 'Dubai',
    description: 'A glittering metropolis of architectural wonders, desert safaris, luxury shopping malls, world-class entertainment, and the record-breaking Burj Khalifa.',
    image_url: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80',
    average_budget: 85000,
    best_time: 'Nov - Mar',
    rating: 4.9,
    category: 'Luxury',
    latitude: 25.2048,
    longitude: 55.2708,
    popular_attractions: ['Burj Khalifa 124th/148th Observation Deck', 'The Dubai Mall & Fountain Show', 'Desert Safari with Dune Bashing', 'Palm Jumeirah & Atlantis', 'Museum of the Future'],
    food_recommendations: ['Shawarma & Mixed Grill Platters', 'Authentic Al Machboos', 'Luqaimat Sweet Dumplings', 'Kunafa with Rose Water'],
    travel_tips: ['Use the Dubai Metro to reach major attractions', 'Book Burj Khalifa and Museum of the Future weeks in advance', 'Dress respectfully in malls'],
    safety_tips: ['Strict zero-tolerance laws for littering', 'Stay hydrated during outdoor excursions'],
    daily_cost: 11000
  },
  {
    id: 'd12',
    name: 'Singapore Garden City',
    country: 'Singapore',
    city: 'Singapore City',
    description: 'A green, futuristic city-state combining towering Supertrees, Marina Bay skyline, world-renowned hawker food centers, Universal Studios, and Sentosa beaches.',
    image_url: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1200&q=80',
    average_budget: 95000,
    best_time: 'Year-round',
    rating: 4.9,
    category: 'City',
    latitude: 1.3521,
    longitude: 103.8198,
    popular_attractions: ['Gardens by the Bay & Supertree Grove', 'Marina Bay Sands SkyPark', 'Universal Studios Singapore Sentosa', 'Singapore Botanic Gardens', 'Chinatown & Little India'],
    food_recommendations: ['Hainanese Chicken Rice at Maxwell', 'Singapore Chili Crab with Fried Mantou', 'Laksa Noodle Soup', 'Kaya Toast with Soft-boiled Eggs'],
    travel_tips: ['Get an EZ-Link MRT card for seamless transit', 'Visit Supertree light show at 7:45 PM & 8:45 PM daily', 'Tap water is drinkable'],
    safety_tips: ['Chewing gum and littering carry heavy fines', 'Cross only at pedestrian crossings'],
    daily_cost: 12500
  },
  {
    id: 'd13',
    name: 'Bali Island of the Gods',
    country: 'Indonesia',
    city: 'Ubud & Seminyak',
    description: 'A tropical paradise of emerald rice terraces, cliffside ocean temples, surf breaks, artistic craft villages, and magical sunset beach clubs.',
    image_url: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80',
    average_budget: 55000,
    best_time: 'Apr - Oct',
    rating: 4.8,
    category: 'Beach',
    latitude: -8.4095,
    longitude: 115.1889,
    popular_attractions: ['Tegallalang Rice Terraces Ubud', 'Uluwatu Cliff Temple & Kecak Fire Dance', 'Tanah Lot Sea Temple', 'Sacred Monkey Forest Sanctuary', 'Nusa Penida Kelingking Beach'],
    food_recommendations: ['Nasi Goreng & Mie Goreng', 'Babi Guling / Balinese Spiced Chicken', 'Sate Lilit skewers', 'Fresh Dragonfruit Smoothie Bowls'],
    travel_tips: ['Rent a scooter with helmet if confident', 'Wear a sarong when visiting temples', 'Watch sunset at Uluwatu with Kecak dance'],
    safety_tips: ['Keep sunglasses secure near monkeys in Ubud', 'Exchange currency only at authorized banks'],
    daily_cost: 7000
  },
  {
    id: 'd14',
    name: 'Tokyo Neon & Tradition',
    country: 'Japan',
    city: 'Tokyo',
    description: 'A dazzling fusion of ultra-modern skyscrapers, neon-lit alleys, Michelin-star sushi counters, serene Shinto shrines, anime subculture, and legendary bullet trains.',
    image_url: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1200&q=80',
    average_budget: 130000,
    best_time: 'Mar - May, Sep - Nov',
    rating: 5.0,
    category: 'City',
    latitude: 35.6762,
    longitude: 139.6503,
    popular_attractions: ['Shibuya Crossing & Hachiko Statue', 'Senso-ji Ancient Temple Asakusa', 'teamLab Planets Digital Art', 'Shinjuku Gyoen National Garden', 'Akihabara Electric Town'],
    food_recommendations: ['Tonkotsu Ramen with Chashu', 'Fresh Nigiri Sushi at Tsukiji', 'Crispy Tempura and Yakitori', 'Matcha Soft Serve Ice Cream'],
    travel_tips: ['Get a Suica / Pasmo digital IC card for subways', 'Reserve teamLab weeks prior', 'Tipping is not customary'],
    safety_tips: ['Maintain quiet etiquette on public transit', 'Carry a small bag for trash as public bins are rare'],
    daily_cost: 16000
  },
  {
    id: 'd15',
    name: 'Paris City of Light',
    country: 'France',
    city: 'Paris',
    description: 'The timeless romantic capital of romance, high fashion, world-class art at the Louvre, architectural icons, bohemian Montmartre cafes, and the Eiffel Tower.',
    image_url: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80',
    average_budget: 145000,
    best_time: 'Apr - Oct',
    rating: 4.9,
    category: 'Cultural',
    latitude: 48.8566,
    longitude: 2.3522,
    popular_attractions: ['Eiffel Tower & Champ de Mars', 'The Louvre Museum & Mona Lisa', 'Notre-Dame & Seine River Cruise', 'Sacré-Cœur Basilica Montmartre', 'Palace of Versailles'],
    food_recommendations: ['Fresh Butter Croissant & Cafe au Lait', 'French Onion Soup with Gruyere', 'Duck Confit & Beef Bourguignon', 'Colorful Macarons from Laduree'],
    travel_tips: ['Book timed Louvre and Eiffel Tower tickets in advance', 'Walk along the Seine or rent Velib city bikes', 'Start mornings at local boulangeries'],
    safety_tips: ['Be alert to pickpockets around Eiffel Tower and Metro', 'Do not sign street clipboards'],
    daily_cost: 18000
  },
  {
    id: 'd16',
    name: 'London Royal Heritage',
    country: 'United Kingdom',
    city: 'London',
    description: 'A historic global capital boasting the iconic Big Ben, Tower Bridge, royal palaces, world-class free museums, West End theatre shows, and vibrant diverse neighborhoods.',
    image_url: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1200&q=80',
    average_budget: 140000,
    best_time: 'May - Sep',
    rating: 4.8,
    category: 'City',
    latitude: 51.5074,
    longitude: -0.1278,
    popular_attractions: ['Tower of London & Crown Jewels', 'Big Ben & Palace of Westminster', 'British Museum (Free Entry)', 'Buckingham Palace Changing of the Guard', 'London Eye River View'],
    food_recommendations: ['Traditional Fish and Chips', 'English Afternoon Tea with Scones', 'Sunday Roast with Yorkshire Pudding', 'Borough Market Street Food'],
    travel_tips: ['Tap contactless card or phone on the Tube', 'Major museums offer free admission', 'Get discount theatre tickets at TKTS'],
    safety_tips: ['Look right before crossing streets (traffic is on left)', 'Keep phones secure near bike lanes'],
    daily_cost: 17500
  },
  {
    id: 'd17',
    name: 'Bangkok Vibrant Street Life',
    country: 'Thailand',
    city: 'Bangkok',
    description: 'A high-energy blend of golden ornate temples, bustling river canals, world-famous night markets, floating markets, rooftop sky bars, and unbeatable street food.',
    image_url: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1200&q=80',
    average_budget: 40000,
    best_time: 'Nov - Feb',
    rating: 4.7,
    category: 'Cultural',
    latitude: 13.7563,
    longitude: 100.5018,
    popular_attractions: ['Grand Palace & Emerald Buddha', 'Wat Arun (Temple of Dawn)', 'Chatuchak Weekend Market', 'Asiatique The Riverfront', 'Chinatown Yaowarat Food Street'],
    food_recommendations: ['Pad Thai Goong with Fresh Tamarind', 'Tom Yum Goong Spicy Prawn Soup', 'Mango Sticky Rice with Coconut Cream', 'Som Tum Green Papaya Salad'],
    travel_tips: ['Use BTS Skytrain and MRT to bypass traffic', 'Take public Chao Phraya Express boat for scenic travel', 'Cover shoulders and knees at royal temples'],
    safety_tips: ['Agree on meter fare or use Grab before riding cabs', 'Drink bottled water and enjoy hot cooked food'],
    daily_cost: 4800
  },
  {
    id: 'd18',
    name: 'Maldives Overwater Paradise',
    country: 'Maldives',
    city: 'Male & Atolls',
    description: 'Crystal-clear turquoise lagoons, coral reefs teeming with manta rays, private overwater bungalows, white powder sand beaches, and barefoot island luxury.',
    image_url: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=80',
    average_budget: 160000,
    best_time: 'Nov - Apr',
    rating: 4.9,
    category: 'Luxury',
    latitude: 3.2028,
    longitude: 73.2207,
    popular_attractions: ['Overwater Bungalow Sunrise Experience', 'Coral Reef Snorkeling with Turtles & Manta Rays', 'Sunset Dolphin Cruise', 'Sandbank Private Island Picnic', 'Maafushi Local Island Visit'],
    food_recommendations: ['Mas Huni with Fresh Roshi Bread', 'Grilled Reef Fish with Island Spices', 'Garudhiya Clear Fish Broth', 'Fresh Coconut Drinks & Tropical Fruits'],
    travel_tips: ['Combine local guesthouse islands with luxury resort nights', 'Speedboats and seaplanes transfer between atolls', 'Pack reef-safe sunscreen'],
    safety_tips: ['Follow marine safety and life-jacket guides', 'Respect local island modest dress outside tourist bikini beaches'],
    daily_cost: 22000
  }
];

export const destinationsService = {
  async getDestinations(category?: string, search?: string): Promise<Destination[]> {
    try {
      let query = insforge.database.from('destinations').select('*');
      if (category && category !== 'All') {
        query = query.eq('category', category);
      }
      const { data, error } = await query;
      if (error || !data || data.length === 0) {
        // Return filtered fallback data if database is empty or network error
        let results = [...fallbackDestinations];
        if (category && category !== 'All') {
          results = results.filter((d) => d.category.toLowerCase() === category.toLowerCase());
        }
        if (search) {
          const s = search.toLowerCase();
          results = results.filter(
            (d) =>
              d.name.toLowerCase().includes(s) ||
              d.country.toLowerCase().includes(s) ||
              d.city.toLowerCase().includes(s) ||
              d.description.toLowerCase().includes(s)
          );
        }
        return results;
      }
      
      let items: Destination[] = data;
      if (search) {
        const s = search.toLowerCase();
        items = items.filter(
          (d) =>
            d.name.toLowerCase().includes(s) ||
            d.country.toLowerCase().includes(s) ||
            d.city.toLowerCase().includes(s)
        );
      }
      return items;
    } catch {
      let results = [...fallbackDestinations];
      if (category && category !== 'All') {
        results = results.filter((d) => d.category.toLowerCase() === category.toLowerCase());
      }
      if (search) {
        const s = search.toLowerCase();
        results = results.filter(
          (d) =>
            d.name.toLowerCase().includes(s) ||
            d.country.toLowerCase().includes(s) ||
            d.city.toLowerCase().includes(s)
        );
      }
      return results;
    }
  },

  async getDestinationById(id: string): Promise<Destination | null> {
    try {
      const { data, error } = await insforge.database
        .from('destinations')
        .select('*')
        .eq('id', id)
        .single();
      if (!error && data) return data;
    } catch {
      // ignore
    }
    const found = fallbackDestinations.find((d) => d.id === id);
    return found || null;
  }
};
