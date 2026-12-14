-- Seed Destinations for TravelMate (India & International)

INSERT INTO public.destinations (
    name, country, city, description, image_url, average_budget, best_time, rating, category, latitude, longitude,
    popular_attractions, food_recommendations, travel_tips, safety_tips, daily_cost
) VALUES
-- 1. Kerala, India
(
    'Kerala Backwaters & Hills', 'India', 'Alleppey & Munnar',
    'Gods Own Country — famous for tranquil palm-fringed backwaters, spice plantations, lush misty tea gardens of Munnar, and serene Ayurvedic wellness retreats.',
    'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80',
    22000, 'Oct - Mar', 4.9, 'Nature', 9.4981, 76.3388,
    '["Alleppey Houseboat Cruise", "Munnar Tea Estates", "Athirappilly Waterfalls", "Varkala Cliff Beach", "Periyar National Park"]'::jsonb,
    '["Kerala Sadya on Banana Leaf", "Appam with Vegetable/Chicken Stew", "Karimeen Pollichathu", "Malabar Parotta"]'::jsonb,
    '["Book houseboats at least 2 weeks in advance during peak season", "Carry light woolens for Munnar hill station", "Try genuine Ayurvedic massage at certified centers"]'::jsonb,
    '["Follow life-jacket rules on boat rides", "Stay hydrated in coastal areas", "Keep insect repellent handy in hill stations"]'::jsonb,
    3200
),
-- 2. Goa, India
(
    'Goa Beaches & Heritage', 'India', 'Panaji & North Goa',
    'India tropical sunshine capital with golden sand beaches, vibrant nightlife, Portuguese colonial architecture, and fresh seafood shacks.',
    'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80',
    18000, 'Nov - Feb', 4.8, 'Beach', 15.2993, 74.1240,
    '["Palolem Beach", "Basilica of Bom Jesus", "Fort Aguada", "Dudhsagar Waterfalls", "Anjuna Flea Market"]'::jsonb,
    '["Goan Fish Curry & Rice", "Bebinca Dessert", "Prawn Balchao", "Poi Bread & Cafreal"]'::jsonb,
    '["Rent a scooter for easy transit along coastal roads", "Explore Old Goa early morning for quiet photography", "Respect beach flags indicating swimming safety"]'::jsonb,
    '["Avoid swimming during high red flag currents", "Use licensed taxi services or prepaid cabs", "Keep valuables safe at beach parties"]'::jsonb,
    2800
),
-- 3. Ooty & Nilgiris, India
(
    'Ooty Queen of Hills', 'India', 'Ooty, Tamil Nadu',
    'Nestled in the Nilgiri hills, featuring scenic toy train rides, botanical gardens, pine forests, homemade chocolates, and panoramic viewpoint peaks.',
    'https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=1200&q=80',
    14000, 'Sep - May', 4.7, 'Mountains', 11.4102, 76.6950,
    '["Nilgiri Mountain Railway (Toy Train)", "Ooty Lake & Boating", "Doddabetta Peak", "Government Botanical Garden", "Pykara Waterfalls"]'::jsonb,
    '["Nilgiri Fresh Brewed Tea", "Ooty Homemade Chocolates", "Hot Vada & Sambar", "Eucalyptus Honey Treats"]'::jsonb,
    '["Advance booking for the toy train is essential", "Carry warm jackets as temperatures drop significantly at night", "Visit tea factories for fresh samples"]'::jsonb,
    '["Drive carefully on hairpin bends", "Keep warm clothing for kids", "Beware of wild animal crossings in forest reserves"]'::jsonb,
    2200
),
-- 4. Kodaikanal, India
(
    'Kodaikanal Princess of Hill Stations', 'India', 'Kodaikanal, Tamil Nadu',
    'A tranquil misty mountain retreat centered around a star-shaped lake, dense pine forests, cascading waterfalls, and cool crisp weather.',
    'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
    13500, 'Oct - Jun', 4.6, 'Mountains', 10.2381, 77.4892,
    '["Kodaikanal Lake Cycling & Boating", "Coakers Walk", "Pillar Rocks", "Pine Forest", "Silver Cascade Falls"]'::jsonb,
    '["Homemade Dark Chocolates", "Tibetan Momos & Thukpa", "Fresh Plum & Pear Jam", "Hot Masala Chai"]'::jsonb,
    '["Cycle around the lake in the misty morning hours", "Purchase authentic spices and herbal oils from cooperative stores", "Ideal for romantic retreats and quiet nature hikes"]'::jsonb,
    '["Avoid hiking off marked trails in dense fog", "Carry umbrellas as sudden rains are common"]'::jsonb,
    2000
),
-- 5. Chennai, India
(
    'Chennai Cultural Gateway', 'India', 'Chennai, Tamil Nadu',
    'The cultural capital of South India boasting Marina Beach, centuries-old Dravidian temples, rich Carnatic music, and world-renowned South Indian cuisine.',
    'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80',
    12000, 'Nov - Feb', 4.6, 'Cultural', 13.0827, 80.2707,
    '["Marina Beach & Lighthouse", "Kapaleeshwarar Temple Mylapore", "San Thome Cathedral", "DakshinaChitra Heritage Village", "Mahabalipuram Shore Temples nearby"]'::jsonb,
    '["Chennai Degree Filter Coffee", "Crispy Masala Ghee Roast Dosa", "Chettinad Spicy Biryani", "Sundal on the beach"]'::jsonb,
    '["Use the Chennai Metro for fast traffic-free travel", "Visit Mylapore cultural walks in the morning", "Combine with a day trip to UNESCO Mahabalipuram"]'::jsonb,
    '["Stay hydrated during noon hours", "Respect temple dress codes (traditional attire)"]'::jsonb,
    1900
),
-- 6. Madurai, India
(
    'Madurai Temple City', 'India', 'Madurai, Tamil Nadu',
    'An ancient historic city on the Vaigai River, globally acclaimed for the stunning colorful sculpted gopurams of Meenakshi Amman Temple and vibrant food culture.',
    'https://images.unsplash.com/photo-1600100397608-f010f443b71a?auto=format&fit=crop&w=1200&q=80',
    11000, 'Oct - Mar', 4.7, 'Cultural', 9.9252, 78.1198,
    '["Meenakshi Amman Temple", "Thirumalai Nayakkar Mahal", "Gandhi Memorial Museum", "Vandiyur Mariamman Teppakulam", "Koodal Azhagar Temple"]'::jsonb,
    '["Jigarthanda cold dessert drink", "Madurai Bun Parotta", "Kari Dosa", "Mutton Sukka"]'::jsonb,
    '["Witness the night ceremony at Meenakshi temple at 9 PM", "Visit Thirumalai Nayakkar palace light and sound show", "Taste famous Famous Jigarthanda at original shops"]'::jsonb,
    '["Mobile phones and cameras are restricted inside Meenakshi temple main sanctum", "Dress modestly for sacred spaces"]'::jsonb,
    1800
),
-- 7. Coimbatore, India
(
    'Coimbatore & Isha Yoga Hub', 'India', 'Coimbatore, Tamil Nadu',
    'The Manchester of South India situated at the foothills of the Western Ghats, home to the iconic Adiyogi Shiva Statue, waterfalls, and peaceful temples.',
    'https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?auto=format&fit=crop&w=1200&q=80',
    12500, 'Sep - Mar', 4.5, 'Cultural', 11.0168, 76.9558,
    '["Adiyogi Shiva 112ft Statue & Isha Yoga Center", "Marudhamalai Hill Temple", "Siruvani Waterfalls & Dam", "Gedee Car Museum", "Vellingiri Hills"]'::jsonb,
    '["Kovai Annapoorna Sambar & Idli", "Siruvani sweet mineral water tea", "Pallipalayam Chicken", "Elaneer Payasam"]'::jsonb,
    '["Spend an evening at Adiyogi for the 3D Laser Show", "Visit Siruvani Waterfalls with prior forest dept permission", "Gateway hub to Ooty and Valparai"]'::jsonb,
    '["Carry valid ID cards for forest checkposts", "Book Isha ashram stays early if attending yoga programs"]'::jsonb,
    1900
),
-- 8. Manali & Himachal, India
(
    'Manali Alpine Paradise', 'India', 'Manali, Himachal Pradesh',
    'High-altitude Himalayan wonderland with snow-capped peaks, pine forests, Rohtang Pass glaciers, river rafting, and cozy mountain cafes in Old Manali.',
    'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80',
    24000, 'Oct - Jun', 4.9, 'Adventure', 32.2396, 77.1887,
    '["Rohtang Pass & Snow Point", "Solang Valley Adventure Arena", "Atal Tunnel & Sissu", "Hadimba Temple", "Old Manali Hippie Cafes"]'::jsonb,
    '["Siddu traditional steamed bread", "Trout Fish preparations", "Hot Momos and Thukpa", "Himachali Dham"]'::jsonb,
    '["Secure Atal Tunnel & Rohtang permits in advance", "Acclimatize properly before extreme high altitude activities", "Rent snow gear from registered government stalls"]'::jsonb,
    '["Check weather reports before venturing toward mountain passes", "Keep warm thermal layers even in early summer"]'::jsonb,
    3000
),
-- 9. Jaipur, India
(
    'Jaipur Pink City', 'India', 'Jaipur, Rajasthan',
    'The majestic royal capital of Rajasthan featuring formidable hilltop forts, pink sandstone palaces, bustling bazaars, and rich Rajputana heritage.',
    'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80',
    20000, 'Oct - Mar', 4.8, 'Cultural', 26.9124, 75.7873,
    '["Amber Fort & Palace", "Hawa Mahal (Palace of Winds)", "City Palace & Museum", "Jantar Mantar Observatory", "Nahargarh Fort Sunset Point"]'::jsonb,
    '["Dal Baati Churma", "Pyaaz Kachori from Rawat Mishthan Bhandar", "Ghewar sweet", "Laal Maas"]'::jsonb,
    '["Purchase composite ticket for major monuments to skip queues", "Visit Nahargarh Fort around 5 PM for city panorama", "Shop for block print textiles and blue pottery at Johari Bazaar"]'::jsonb,
    '["Bargain politely at street markets", "Use authorized government tourist guides with badges"]'::jsonb,
    2700
),
-- 10. Mumbai, India
(
    'Mumbai The City of Dreams', 'India', 'Mumbai, Maharashtra',
    'The bustling financial and entertainment capital with the historic Gateway of India, iconic Marine Drive Queen Necklace, colonial landmarks, and street food glory.',
    'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=1200&q=80',
    25000, 'Nov - Feb', 4.7, 'City', 18.9220, 72.8347,
    '["Gateway of India & Taj Palace Hotel", "Marine Drive Sunset Walk", "Elephanta Caves UNESCO", "Chhatrapati Shivaji Maharaj Terminus", "Bandra Bandstand"]'::jsonb,
    '["Mumbai Vada Pav & Pav Bhaji", "Bombil Fry & Coastal Seafood", "Parsi Berry Pulao & Bun Maska", "Kala Khatta Gola at Chowpatty"]'::jsonb,
    '["Take local trains during non-peak hours (11am-4pm) for experience", "Catch the breeze at Marine Drive in late evening", "Take a ferry to Elephanta Island from Gateway"]'::jsonb,
    '["Be mindful of personal belongings in crowded stations", "Prefer metered black-and-yellow or app cabs"]'::jsonb,
    3400
),
-- 11. Dubai, UAE
(
    'Dubai Futuristic Oasis', 'UAE', 'Dubai',
    'A glittering metropolis of architectural wonders, desert safaris, luxury shopping malls, world-class entertainment, and the record-breaking Burj Khalifa.',
    'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80',
    85000, 'Nov - Mar', 4.9, 'Luxury', 25.2048, 55.2708,
    '["Burj Khalifa 124th/148th Observation Deck", "The Dubai Mall & Fountain Show", "Desert Safari with Dune Bashing & BBQ", "Palm Jumeirah & Atlantis", "Museum of the Future"]'::jsonb,
    '["Shawarma & Mixed Grill Platters", "Authentic Al Machboos", "Luqaimat Sweet Dumplings", "Kunafa with Rose Water"]'::jsonb,
    '["Use the Dubai Metro to reach major attractions smoothly", "Book Burj Khalifa and Museum of the Future tickets weeks in advance", "Dress respectfully in government buildings and malls"]'::jsonb,
    '["Strict zero-tolerance laws for littering and public misconduct", "Stay hydrated during outdoor excursions"]'::jsonb,
    11000
),
-- 12. Singapore
(
    'Singapore Garden City', 'Singapore', 'Singapore City',
    'A green, futuristic city-state combining towering Supertrees, Marina Bay skyline, world-renowned hawker food centers, Universal Studios, and Sentosa beaches.',
    'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1200&q=80',
    95000, 'Year-round', 4.9, 'City', 1.3521, 103.8198,
    '["Gardens by the Bay & Supertree Grove", "Marina Bay Sands SkyPark", "Universal Studios Singapore Sentosa", "Singapore Botanic Gardens", "Chinatown & Little India"]'::jsonb,
    '["Hainanese Chicken Rice at Maxwell Food Centre", "Singapore Chili Crab with Fried Mantou", "Laksa Noodle Soup", "Kaya Toast with Soft-boiled Eggs"]'::jsonb,
    '["Get an EZ-Link MRT card for seamless transit across the island", "Visit Supertree light show at 7:45 PM & 8:45 PM daily", "Tap water is completely safe and drinkable"]'::jsonb,
    '["Chewing gum and littering carry hefty fines", "Cross streets only at pedestrian crossings"]'::jsonb,
    12500
),
-- 13. Bali, Indonesia
(
    'Bali Island of the Gods', 'Indonesia', 'Ubud & Seminyak',
    'A tropical paradise of emerald rice terraces, cliffside ocean temples, surf breaks, artistic craft villages, and magical sunset beach clubs.',
    'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80',
    55000, 'Apr - Oct', 4.8, 'Beach', -8.4095, 115.1889,
    '["Tegallalang Rice Terraces Ubud", "Uluwatu Cliff Temple & Kecak Fire Dance", "Tanah Lot Sea Temple", "Sacred Monkey Forest Sanctuary", "Nusa Penida Kelingking Beach Day Trip"]'::jsonb,
    '["Nasi Goreng & Mie Goreng", "Babi Guling / Balinese Spiced Chicken", "Sate Lilit skewers", "Fresh Dragonfruit Smoothie Bowls"]'::jsonb,
    '["Rent a scooter with helmet if confident on island roads", "Wear a sarong (provided at entrance) when visiting Balinese temples", "Watch sunset at Uluwatu accompanied by the traditional Kecak dance"]'::jsonb,
    '["Keep sunglasses and loose items secure near monkeys in Ubud", "Exchange currency only at authorized banks"]'::jsonb,
    7000
),
-- 14. Tokyo, Japan
(
    'Tokyo Neon & Tradition', 'Japan', 'Tokyo',
    'A dazzling fusion of ultra-modern skyscrapers, neon-lit alleys, Michelin-star sushi counters, serene Shinto shrines, anime subculture, and legendary bullet trains.',
    'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1200&q=80',
    130000, 'Mar - May, Sep - Nov', 5.0, 'City', 35.6762, 139.6503,
    '["Shibuya Crossing & Hachiko Statue", "Senso-ji Ancient Temple Asakusa", "teamLab Planets Immersive Digital Art", "Shinjuku Gyoen National Garden", "Akihabara Electric Town"]'::jsonb,
    '["Tonkotsu Ramen with Chashu", "Fresh Nigiri Sushi at Tsukiji Outer Market", "Crispy Tempura and Yakitori Skewers", "Matcha Soft Serve Ice Cream"]'::jsonb,
    '["Get a Suica / Pasmo digital IC card for subways and konbini stores", "Reserve teamLab and popular theme cafes weeks prior", "Tipping is not customary and can cause confusion"]'::jsonb,
    '["One of the safest cities in the world — maintain quiet etiquette on public transit", "Carry a small bag for personal trash as public bins are rare"]'::jsonb,
    16000
),
-- 15. Paris, France
(
    'Paris City of Light', 'France', 'Paris',
    'The timeless romantic capital of romance, high fashion, world-class art at the Louvre, architectural icons, bohemian Montmartre cafes, and the Eiffel Tower.',
    'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80',
    145000, 'Apr - Oct', 4.9, 'Cultural', 48.8566, 2.3522,
    '["Eiffel Tower & Champ de Mars Picnic", "The Louvre Museum & Mona Lisa", "Notre-Dame Cathedral & Seine River Cruise", "Sacré-Cœur Basilica in Montmartre", "Palace of Versailles Day Trip"]'::jsonb,
    '["Fresh Butter Croissant & Cafe au Lait", "French Onion Soup with Gruyere", "Duck Confit & Beef Bourguignon", "Colorful Macarons from Laduree"]'::jsonb,
    '["Book timed Louvre and Eiffel Tower tickets in advance", "Walk along the Seine or rent Velib city bikes", "Start mornings with local boulangeries for warm pastries"]'::jsonb,
    '["Be alert to pickpockets around Eiffel Tower, Louvre, and crowded Metro stations", "Do not sign petition clipboards on streets"]'::jsonb,
    18000
),
-- 16. London, UK
(
    'London Royal Heritage', 'United Kingdom', 'London',
    'A historic global capital boasting the iconic Big Ben, Tower Bridge, royal palaces, world-class free museums, West End theatre shows, and vibrant diverse neighborhoods.',
    'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1200&q=80',
    140000, 'May - Sep', 4.8, 'City', 51.5074, -0.1278,
    '["Tower of London & Crown Jewels", "Big Ben & Palace of Westminster", "British Museum & Natural History Museum (Free Entry)", "Buckingham Palace Changing of the Guard", "London Eye River View"]'::jsonb,
    '["Traditional Fish and Chips with Tartar Sauce", "English Afternoon Tea with Scones & Clotted Cream", "Sunday Roast with Yorkshire Pudding", "Borough Market Street Food"]'::jsonb,
    '["Tap your contactless bank card or phone on the Tube — no paper ticket needed", "Major national museums offer free admission", "Catch discount last-minute West End theatre tickets at TKTS Leicester Square"]'::jsonb,
    '["Look right before crossing streets (traffic drives on the left)", "Keep phones secure near bike lanes"]'::jsonb,
    17500
),
-- 17. Bangkok, Thailand
(
    'Bangkok Vibrant Street Life', 'Thailand', 'Bangkok',
    'A high-energy blend of golden ornate temples, bustling river canals, world-famous night markets, floating markets, rooftop sky bars, and unbeatable street food.',
    'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1200&q=80',
    40000, 'Nov - Feb', 4.7, 'Cultural', 13.7563, 100.5018,
    '["Grand Palace & Temple of the Emerald Buddha", "Wat Arun (Temple of Dawn) along Chao Phraya", "Chatuchak Weekend Market (15,000+ stalls)", "Asiatique The Riverfront", "Chinatown Yaowarat Food Street"]'::jsonb,
    '["Pad Thai Goong with Fresh Tamarind", "Tom Yum Goong Spicy Prawn Soup", "Mango Sticky Rice with Coconut Cream", "Som Tum Green Papaya Salad"]'::jsonb,
    '["Use BTS Skytrain and MRT to bypass notorious road traffic", "Take the public Chao Phraya Express boat for scenic budget travel", "Cover shoulders and knees when visiting royal temples"]'::jsonb,
    '["Agree on meter fare or use Grab before riding cabs/tuk-tuks", "Drink bottled water and enjoy hot cooked street foods"]'::jsonb,
    4800
),
-- 18. Maldives
(
    'Maldives Overwater Paradise', 'Maldives', 'Male & Atolls',
    'Crystal-clear turquoise lagoons, coral reefs teeming with manta rays, private overwater bungalows, white powder sand beaches, and barefoot island luxury.',
    'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=80',
    160000, 'Nov - Apr', 4.9, 'Luxury', 3.2028, 73.2207,
    '["Overwater Bungalow Sunrise Experience", "Coral Reef Snorkeling with Sea Turtles & Manta Rays", "Sunset Dolphin Cruise", "Sandbank Private Island Picnic", "Local Island Culture Visit (Maafushi)"]'::jsonb,
    '["Mas Huni with Fresh Roshi Bread", "Grilled Reef Fish with Island Spices", "Garudhiya Clear Fish Broth", "Fresh Coconut Drinks & Tropical Fruits"]'::jsonb,
    '["Combine local guesthouse islands (budget-friendly) with 2 nights in a luxury resort", "Speedboats and seaplanes transfer between atolls", "Pack reef-safe biodegradable sunscreen"]'::jsonb,
    '["Always follow marine safety rules and life-jacket guides", "Respect local island modest dress customs outside tourist bikini beaches"]'::jsonb,
    22000
);
