import React, { createContext, useContext, useState } from 'react';

const PropertyContext = createContext();

const propertiesData = [
  {
    id: 1,
    title: "The Glass Pavilion",
    price: 12500000,
    address: "888 Bel Air Rd, Los Angeles, CA",
    beds: 6,
    baths: 8,
    sqft: 14200,
    type: "Modern Estate",
    images: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=1200"
    ],
    description: "An architectural masterpiece redefining modern luxury. This steel and glass sanctuary offers panoramic views of the city lights and canyon vistas.",
    amenities: ["Infinity Pool", "Wine Cellar", "Private Cinema", "Smart Home Tech", "Gated Entry"]
  },
  {
    id: 2,
    title: "Celestial Heights Penthouse",
    price: 8900000,
    address: "721 Fifth Avenue, New York, NY",
    beds: 4,
    baths: 4.5,
    sqft: 5800,
    type: "Penthouse",
    images: [
      "https://images.unsplash.com/photo-1567496898669-ee935f5f647a?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&q=80&w=1200"
    ],
    description: "Ultimate high-rise living at the pinnacle of the skyline. Experience 360-degree views of the park and the river, finished with the finest Italian marble.",
    amenities: ["24/7 Concierge", "Sky Terrace", "Private Elevator", "Wellness Center", "Art Gallery Lighting"]
  },
  {
    id: 3,
    title: "Azure Shore Villa",
    price: 15750000,
    address: "12 Marina Drive, Miami, FL",
    beds: 7,
    baths: 9,
    sqft: 11500,
    type: "Oceanfront",
    images: [
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&q=80&w=1200"
    ],
    description: "A coastal gem with private beach access and a 100-foot yacht dock. Sophisticated indoor-outdoor flow perfect for international entertaining.",
    amenities: ["Private Beach", "Yacht Dock", "Outdoor Kitchen", "Guest Pavilion", "Gym & Spa"]
  },
  {
    id: 4,
    title: "Mountain Shadow Retreat",
    price: 6400000,
    address: "44 Peak Valley Dr, Aspen, CO",
    beds: 5,
    baths: 6,
    sqft: 8200,
    type: "Modern Lodge",
    images: [
      "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=1200"

    ],
    description: "Ski-in/ski-out access in the world's most exclusive mountain destination. Reclaimed wood meets floor-to-ceiling glass in this alpine masterpiece.",
    amenities: ["Ski Access", "Heated Floors", "Steam Room", "External Firepits", "Car Showroom"]
  }
];

export const PropertyProvider = ({ children }) => {
  const [properties] = useState(propertiesData);

  return (
    <PropertyContext.Provider value={{ properties }}>
      {children}
    </PropertyContext.Provider>
  );
};

export const useProperties = () => {
  const context = useContext(PropertyContext);
  if (!context) throw new Error("useProperties must be used within a PropertyProvider");
  return context;
};
