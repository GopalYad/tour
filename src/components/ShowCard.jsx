import React, { useRef } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Gem,
  Users,
  Landmark,
  Trees,
  Theater,
  Martini,
  Star,
} from "lucide-react";

const ShowCard = () => {
  const sliderRef = useRef(null);

  const categories = [
    {
      icon: <Star size={18} />,
      category: "Essentials",
    },
    {
      icon: <Star size={18} />,
      category: "Traveler's Choice",
    },
    {
      icon: <Users size={18} />,
      category: "Family friendly",
    },
    {
      icon: <Gem size={18} />,
      category: "Hidden gems",
    },
    {
      icon: <Landmark size={18} />,
      category: "Museums",
    },
    {
      icon: <Trees size={18} />,
      category: "Outdoors",
    },
    {
      icon: <Theater size={18} />,
      category: "Arts & theater",
    },
    {
      icon: <Martini size={18} />,
      category: "Nightlife",
    },
  ];

  // scroll left
  const scrollLeft = () => {
    sliderRef.current.scrollBy({
      left: -250,
      behavior: "smooth",
    });
  };

  // scroll right
  const scrollRight = () => {
    sliderRef.current.scrollBy({
      left: 250,
      behavior: "smooth",
    });
  };

  return (
    <div className="w-full px-6 py-8">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="mb-6">
          <h1 className="text-4xl font-bold text-[#0f172a]">
            Essential Lucknow
          </h1>

          <p className="text-gray-600 mt-2">
            Pick a category to filter your recs
          </p>
        </div>

        {/* Slider */}
        <div className="relative">
          {/* Left Button */}
          <button
            onClick={scrollLeft}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white border shadow-md rounded-full p-2 hover:bg-gray-100"
          >
            <ChevronLeft size={20} />
          </button>

          {/* Categories Container */}
          <div className="overflow-hidden">
            <div
              ref={sliderRef}
              className="flex gap-4 scroll-smooth overflow-x-hidden px-12"
            >
              {categories.map((item, index) => (
                <button
                  key={index}
                  className={`flex-shrink-0 flex items-center gap-2 whitespace-nowrap px-5 py-3 rounded-full border transition-all duration-200
                  
                  ${
                    index === 0
                      ? "border-green-700 text-green-700"
                      : "border-gray-300 text-black hover:border-black"
                  }
                  `}
                >
                  {item.icon}

                  <span className="font-medium">
                    {item.category}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Right Button */}
          <button
            onClick={scrollRight}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white border shadow-md rounded-full p-2 hover:bg-gray-100"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ShowCard;