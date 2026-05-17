import React from "react";
import {
  Heart,
  Circle,
} from "lucide-react";

const Cards = () => {
const places = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=1200&auto=format&fit=crop",
    title: "Bara Imambara",
    rating: "4.4",
    reviews: "1,546",
    category:
      "Architectural Buildings, Monuments & Statues",
  },

  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1200&auto=format&fit=crop",
    title: "Hazratganj",
    rating: "4.4",
    reviews: "831",
    category: "Historic Walking Areas",
  },

  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop",
    title: "Janeshwar Mishra Park",
    rating: "4.4",
    reviews: "234",
    category: "Parks",
  },

 

  {
    id: 5,
    image:
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?q=80&w=1200&auto=format&fit=crop",
    title: "Ambedkar Memorial Park",
    rating: "4.5",
    reviews: "645",
    category: "Memorials, Parks",
  },

  {
    id: 6,
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop",
    title: "Marine Drive Lucknow",
    rating: "4.7",
    reviews: "1,103",
    category: "Scenic Walking Areas",
  },

  {
    id: 7,
    image:
      "https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1200&auto=format&fit=crop",
    title: "Chota Imambara",
    rating: "4.5",
    reviews: "812",
    category:
      "Religious Sites, Architectural Buildings",
  },

  {
    id: 8,
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop",
    title: "Gomti Riverfront",
    rating: "4.6",
    reviews: "920",
    category: "Waterfronts, Parks",
  },

  {
    id: 9,
    image:
      "https://images.unsplash.com/photo-1519608487953-e999c86e7455?q=80&w=1200&auto=format&fit=crop",
    title: "Residency Lucknow",
    rating: "4.3",
    reviews: "702",
    category: "Historic Sites, Museums",
  },

  {
    id: 10,
    image:
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1200&auto=format&fit=crop",
    title: "Dilkusha Kothi",
    rating: "4.2",
    reviews: "318",
    category: "Historic Ruins, Monuments",
  },
];

  return (
    <div className="w-full px-6 py-10">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold">
            Things to do
          </h1>

          <button className="underline font-medium">
            See all
          </button>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {places.map((place) => (
            <div key={place.id}>
              {/* Image */}
              <div className="relative overflow-hidden rounded-2xl">
                <img
                  src={place.image}
                  alt={place.title}
                  className="w-full h-[280px] object-cover"
                />

                {/* Wishlist */}
                <button className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-md">
                  <Heart size={20} />
                </button>

                {/* Slider dots */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                  {[1, 2, 3, 4, 5].map((dot) => (
                    <Circle
                      key={dot}
                      size={8}
                      fill="white"
                      color="white"
                    />
                  ))}
                </div>
              </div>

              {/* Content */}
              <div className="mt-3">
                <h2 className="text-2xl font-semibold">
                  {place.title}
                </h2>

                {/* Rating */}
                <div className="flex items-center gap-2 mt-2">
                  <span className="font-semibold">
                    {place.rating}
                  </span>

                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <div
                        key={star}
                        className="w-3 h-3 bg-green-600 rounded-full"
                      />
                    ))}
                  </div>

                  <span className="text-gray-600">
                    ({place.reviews})
                  </span>
                </div>

                {/* Category */}
                <p className="text-gray-700 mt-2">
                  {place.category}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Cards;