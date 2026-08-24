const imageSeed = "https://images.unsplash.com/";

const imageSpecs = [
  ["Living room 1", "photo-1600210492486-724fe5c67fb0"], ["Living room 2", "photo-1600566753086-00f18fb6b3ea"],
  ["Living room seating", "photo-1600585154340-be6161a56a0c"], ["Living room fireplace", "photo-1600607687939-ce8a6c25118c"],
  ["Full kitchen", "photo-1600566753190-17f0baa2a6c3"], ["Kitchen island", "photo-1556912167-f556f1f39fdf"],
  ["Kitchen dining nook", "photo-1600210491892-03d54c0aaf87"], ["Dining room", "photo-1617806118233-18e1de247200"],
  ["Main bedroom", "photo-1616594039964-ae9021a400a0"], ["Main bedroom window", "photo-1616486338812-3dadae4b4ace"],
  ["Second bedroom", "photo-1615874959474-d609969a20ed"], ["Third bedroom", "photo-1540518614846-7eded433c457"],
  ["Bunk room", "photo-1631049307264-da0ec9d70304"], ["Primary bathroom", "photo-1604014237800-1c9102c219da"],
  ["Walk-in shower", "photo-1584622781564-1d987f7333c1"], ["Powder room", "photo-1586023492125-27b2c045efd7"],
  ["Pool", "photo-1572331165267-854da2b10ccc"], ["Pool at sunset", "photo-1576013551627-0cc20b96c2a7"],
  ["Pool loungers", "photo-1564501049412-61c2a3083791"], ["Hot tub", "photo-1540555700478-4be289fbecef"],
  ["Covered patio", "photo-1600607687920-4e2a09cf159d"], ["Outdoor dining", "photo-1600210491892-03d54c0aaf87"],
  ["Fire pit", "photo-1520984032042-162d526883e0"], ["Backyard", "photo-1600585154526-990dced4db0d"],
  ["Front exterior", "photo-1600585152915-d208bec867a1"], ["Driveway", "photo-1600047509807-ba8f99d2cdde"],
  ["Entryway", "photo-1600210491892-03d54c0aaf87"], ["Workspace", "photo-1497215842964-222b430dc094"],
  ["Reading corner", "photo-1494438639946-1ebd1d20bf85"], ["Laundry room", "photo-1582735689369-4fe89db7114c"],
  ["Coffee station", "photo-1495474472287-4d71bcdd2085"], ["Game room", "photo-1601058268499-e52658b8bb88"],
  ["Home gym", "photo-1571019613454-1cb2f99b2d8b"], ["Mountain view", "photo-1464278533981-50106e6176b1"],
  ["Neighborhood street", "photo-1449844908441-8829872d2607"], ["Local trail", "photo-1551632811-561732d1e306"],
  ["Sunrise deck", "photo-1500530855697-b586d89ba3ee"], ["Evening exterior", "photo-1600607688969-a5bfcd646154"],
  ["Dining table detail", "photo-1618220179428-22790b461013"], ["Bedroom detail", "photo-1616486338812-3dadae4b4ace"],
  ["Bathroom detail", "photo-1584622650111-993a426fbf0a"], ["Pool detail", "photo-1564013799919-ab600027ffc6"],
  ["Welcome basket", "photo-1600566753051-f0b89df2dd90"]
];

const photos = imageSpecs.map(([caption, id], index) => ({
  id: index + 1,
  caption,
  category: caption.split(" ")[0],
  url: `${imageSeed}${id}?auto=format&fit=crop&w=1800&q=90`,
  alt: `${caption} at Juniper House`
}));

export const listing = {
  id: "juniper-house-palm-springs",
  title: "Desert retreat with saltwater pool and mountain views",
  location: { city: "Palm Springs", state: "California", country: "United States", coordinates: { lat: 33.8303, lng: -116.5453 } },
  type: "Entire home",
  guests: 8,
  bedrooms: 4,
  beds: 5,
  baths: 3.5,
  rating: 4.96,
  reviewCount: 128,
  guestFavorite: true,
  pricing: { currency: "USD", nightly: 425, cleaningFee: 185, serviceFee: 96, taxes: 71, minimumNights: 2 },
  photos,
  host: { name: "Maya", joined: "2017", avatar: "https://i.pravatar.cc/300?img=47", isSuperhost: true, responseRate: "100%", responseTime: "within an hour", languages: ["English", "Spanish"], bio: "I love designing warm, effortless spaces for people to gather and make memories." },
  highlights: [
    { title: "Top 10% of homes", description: "This home is highly ranked based on ratings, reviews, and reliability." },
    { title: "Dive right in", description: "This is one of the few places in the area with a pool." },
    { title: "Exceptional check-in experience", description: "Recent guests gave the check-in process a 5-star rating." }
  ],
  description: "Set beneath the San Jacinto Mountains, Juniper House pairs mid-century character with the comforts of a considered modern stay. Swim, grill, settle around the fire, and walk to the best of Palm Springs.",
  amenities: ["Pool", "Hot tub", "Kitchen", "Fast wifi – 500 Mbps", "Dedicated workspace", "Free driveway parking", "65-inch HDTV with streaming services", "Washer", "Dryer", "Central air conditioning", "Patio", "Fire pit", "BBQ grill", "Mountain view", "Coffee maker", "Self check-in"],
  houseRules: ["Check-in after 4:00 PM", "Checkout before 10:00 AM", "8 guests maximum", "No pets", "No parties or events", "No smoking"],
  safety: ["Security camera at exterior entry", "Pool alarm", "Smoke alarm", "Carbon monoxide alarm", "Fire extinguisher", "First aid kit"],
  reviews: [
    { id: 1, author: "Jordan", location: "San Francisco, California", date: "July 2026", rating: 5, avatar: "https://i.pravatar.cc/100?img=12", text: "Beautiful home, spotless pool, and an incredibly easy check-in. The mountain views are even better in person." },
    { id: 2, author: "Aisha", location: "New York, New York", date: "June 2026", rating: 5, avatar: "https://i.pravatar.cc/100?img=32", text: "Maya thought of every detail. We cooked every night and spent our days floating in the pool." },
    { id: 3, author: "Chris", location: "Seattle, Washington", date: "May 2026", rating: 5, avatar: "https://i.pravatar.cc/100?img=15", text: "A serene, stylish base for a long weekend. The beds were fantastic and the outdoor space was perfect." }
  ]
};
