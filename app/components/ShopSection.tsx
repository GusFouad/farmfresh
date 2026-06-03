const categories = [
  { emoji: "🥬", label: "Leafy Greens", count: "34 items", bg: "bg-[#e8f5e9]", text: "text-[#3a7d44]" },
  { emoji: "🍅", label: "Tomatoes & Peppers", count: "21 items", bg: "bg-[#fff3e0]", text: "text-[#e07b39]" },
  { emoji: "🍎", label: "Orchard Fruits", count: "28 items", bg: "bg-[#fce4ec]", text: "text-[#c0392b]" },
  { emoji: "🧅", label: "Root Vegetables", count: "19 items", bg: "bg-[#fdf6ec]", text: "text-[#7c5c3e]" },
  { emoji: "🧀", label: "Artisan Dairy", count: "15 items", bg: "bg-[#f3e5f5]", text: "text-[#7b1fa2]" },
  { emoji: "🍯", label: "Honey & Preserves", count: "12 items", bg: "bg-[#fffde7]", text: "text-[#f9a825]" },
  { emoji: "🥚", label: "Eggs & Poultry", count: "9 items", bg: "bg-[#e3f2fd]", text: "text-[#1565c0]" },
  { emoji: "🌿", label: "Fresh Herbs", count: "23 items", bg: "bg-[#e8f5e9]", text: "text-[#2e7d32]" },
];

const featuredProducts = [
  {
    emoji: "🥦",
    name: "Organic Broccoli Crown",
    farm: "Green Meadow Farm",
    price: "$3.49",
    unit: "per head",
    badge: "Best Seller",
    badgeColor: "bg-[#3a7d44] text-white",
    rating: 4.9,
    reviews: 214,
  },
  {
    emoji: "🍓",
    name: "Strawberry Flat (1 lb)",
    farm: "Sunrise Berry Co.",
    price: "$6.99",
    unit: "per flat",
    badge: "In Season",
    badgeColor: "bg-[#e07b39] text-white",
    rating: 5.0,
    reviews: 189,
  },
  {
    emoji: "🧀",
    name: "Raw Milk Cheddar",
    farm: "Hillside Creamery",
    price: "$8.49",
    unit: "8 oz block",
    badge: "Artisan",
    badgeColor: "bg-[#7c5c3e] text-white",
    rating: 4.8,
    reviews: 97,
  },
  {
    emoji: "🍯",
    name: "Wildflower Honey",
    farm: "Beekeeper's Reserve",
    price: "$12.99",
    unit: "16 oz jar",
    badge: "Raw & Unfiltered",
    badgeColor: "bg-[#f9a825] text-white",
    rating: 4.9,
    reviews: 143,
  },
  {
    emoji: "🥕",
    name: "Rainbow Carrot Bunch",
    farm: "Root & Soil Farm",
    price: "$4.29",
    unit: "per bunch",
    badge: "New",
    badgeColor: "bg-[#1565c0] text-white",
    rating: 4.7,
    reviews: 62,
  },
  {
    emoji: "🥚",
    name: "Pasture-Raised Eggs",
    farm: "Happy Hen Homestead",
    price: "$7.99",
    unit: "dozen",
    badge: "Fan Favorite",
    badgeColor: "bg-[#3a7d44] text-white",
    rating: 5.0,
    reviews: 311,
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`w-3.5 h-3.5 ${star <= Math.round(rating) ? "text-yellow-400" : "text-gray-200"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function ShopSection() {
  return (
    <section id="shop" className="py-24 bg-[#fdf6ec]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <span className="inline-block bg-[#e8f5e9] text-[#3a7d44] text-xs font-semibold px-3 py-1.5 rounded-full uppercase tracking-wider mb-3">
              Fresh Today
            </span>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900">
              Shop the Harvest
            </h2>
            <p className="text-gray-500 mt-2 max-w-md">
              Everything listed is available right now — picked within the last 24 hours.
            </p>
          </div>
          <a
            href="#"
            className="self-start sm:self-auto text-sm font-semibold text-[#3a7d44] hover:text-[#2d6235] flex items-center gap-1 transition-colors"
          >
            View all products
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>

        {/* Category pills */}
        <div className="flex flex-wrap gap-3 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.label}
              className={`flex items-center gap-2 ${cat.bg} ${cat.text} text-xs font-semibold px-4 py-2 rounded-full hover:opacity-80 transition-opacity`}
            >
              <span>{cat.emoji}</span>
              <span>{cat.label}</span>
              <span className="opacity-60">({cat.count})</span>
            </button>
          ))}
        </div>

        {/* Product grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProducts.map((product) => (
            <div
              key={product.name}
              className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 group flex flex-col"
            >
              {/* Product image area */}
              <div className="relative h-48 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
                <span className="text-8xl group-hover:scale-110 transition-transform duration-300">
                  {product.emoji}
                </span>
                {/* Badge */}
                <span className={`absolute top-3 left-3 text-xs font-bold px-2.5 py-1 rounded-full ${product.badgeColor}`}>
                  {product.badge}
                </span>
                {/* Wishlist */}
                <button className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full shadow flex items-center justify-center hover:bg-red-50 transition-colors group/heart">
                  <svg className="w-4 h-4 text-gray-400 group-hover/heart:text-red-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </button>
              </div>

              {/* Product info */}
              <div className="p-5 flex flex-col gap-3 flex-1">
                <div>
                  <p className="text-xs text-[#3a7d44] font-semibold mb-1">{product.farm}</p>
                  <h3 className="font-bold text-gray-900 text-base leading-snug">{product.name}</h3>
                </div>

                <div className="flex items-center gap-2">
                  <StarRating rating={product.rating} />
                  <span className="text-xs text-gray-500">
                    {product.rating} ({product.reviews})
                  </span>
                </div>

                <div className="flex items-end justify-between mt-auto pt-2">
                  <div>
                    <span className="text-xl font-extrabold text-gray-900">{product.price}</span>
                    <span className="text-xs text-gray-400 ml-1">{product.unit}</span>
                  </div>
                  <button className="flex items-center gap-1.5 bg-[#3a7d44] hover:bg-[#2d6235] text-white text-sm font-semibold px-4 py-2 rounded-full transition-colors shadow-sm">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

