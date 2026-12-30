
const sampleListings = [
  {
    title: "Luxury Beach Resort in Maldives",
    description: "Enjoy a peaceful stay in a beautiful beachfront resort with ocean views, private balconies, and crystal-clear water.",
    image: {
      url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200&q=80",
      filename: ""
    },
    price: 2500,
    location: "Maldives",
    country: "Maldives",
    geometry: {
      type: "Point",
      coordinates: [73.5093, 4.1755]
    }
  },
  {
    title: "Modern Mountain Hotel in Switzerland",
    description: "Relax in a modern mountain hotel surrounded by beautiful Alpine views, fresh air, and peaceful nature.",
    image: {
      url: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200&q=80",
      filename: ""
    },
    price: 1800,
    location: "Zermatt",
    country: "Switzerland",
    geometry: {
      type: "Point",
      coordinates: [7.7491, 46.0207]
    }
  },
  {
    title: "Tropical Poolside Resort in Bali",
    description: "Experience a tropical getaway with a beautiful swimming pool, green gardens, and comfortable rooms.",
    image: {
      url: "https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?w=1200&q=80",
      filename: ""
    },
    price: 2200,
    location: "Bali",
    country: "Indonesia",
    geometry: {
      type: "Point",
      coordinates: [115.1889, -8.4095]
    }
  },
  {
    title: "Elegant City Hotel in Paris",
    description: "Stay in an elegant city hotel with stylish interiors, comfortable bedrooms, and easy access to famous attractions.",
    image: {
      url: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1200&q=80",
      filename: ""
    },
    price: 1600,
    location: "Paris",
    country: "France",
    geometry: {
      type: "Point",
      coordinates: [2.3522, 48.8566]
    }
  },
  {
    title: "Luxury Desert Resort in Dubai",
    description: "Enjoy a relaxing desert escape with luxury rooms, beautiful architecture, and amazing desert views.",
    image: {
      url: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1200&q=80",
      filename: ""
    },
    price: 2800,
    location: "Dubai",
    country: "United Arab Emirates",
    geometry: {
      type: "Point",
      coordinates: [55.2708, 25.2048]
    }
  },
  {
    title: "Cozy Lakeside Hotel in Italy",
    description: "Enjoy a peaceful lakeside stay with scenic views, cozy rooms, and beautiful surroundings.",
    image: {
      url: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=1200&q=80",
      filename: ""
    },
    price: 1900,
    location: "Lake Como",
    country: "Italy",
    geometry: {
      type: "Point",
      coordinates: [9.2612, 45.8081]
    }
  },
  {
    title: "Boutique Hotel in Santorini",
    description: "Stay in a charming white-and-blue hotel with beautiful sea views and a relaxing atmosphere.",
    image: {
      url: "https://images.unsplash.com/photo-1533104816931-20fa691ff6ca?w=1200&q=80",
      filename: ""
    },
    price: 2300,
    location: "Santorini",
    country: "Greece",
    geometry: {
      type: "Point",
      coordinates: [25.4615, 36.3932]
    }
  },
  {
    title: "Forest Retreat in Canada",
    description: "Escape into nature at this peaceful forest retreat with wooden interiors and beautiful mountain surroundings.",
    image: {
      url: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=1200&q=80",
      filename: ""
    },
    price: 1400,
    location: "Vancouver",
    country: "Canada",
    geometry: {
      type: "Point",
      coordinates: [-123.1207, 49.2827]
    }
  },
  {
    title: "Luxury Ocean View Hotel in Thailand",
    description: "Relax in a stylish ocean-view hotel with spacious rooms, tropical surroundings, and beautiful sunsets.",
    image: {
      url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80",
      filename: ""
    },
    price: 1700,
    location: "Phuket",
    country: "Thailand",
    geometry: {
      type: "Point",
      coordinates: [98.3923, 7.8804]
    }
  },
  {
    title: "Premium Resort in Costa Rica",
    description: "Experience a peaceful tropical resort surrounded by greenery, comfortable rooms, and beautiful beaches.",
    image: {
      url: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=1200&q=80",
      filename: ""
    },
    price: 2000,
    location: "Costa Rica",
    country: "Costa Rica",
    geometry: {
      type: "Point",
      coordinates: [-84.0907, 9.9281]
    }
  }
];

module.exports = { data: sampleListings };
