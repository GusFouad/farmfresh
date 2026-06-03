const farms = [
  {
    emoji: "🌻",
    name: "Sunrise Valley Farm",
    location: "Sonoma County, CA",
    specialty: "Heirloom Tomatoes & Stone Fruits",
    since: "Partner since 2019",
    acres: "120 acres",
    cert: "USDA Organic",
    bg: "bg-gradient-to-br from-yellow-50 to-orange-50",
    accent: "text-[#e07b39]",
    border: "border-orange-100",
  },
  {
    emoji: "🐄",
    name: "Hillside Creamery",
    location: "Upstate New York",
    specialty: "Raw Milk, Aged Cheeses & Butter",
    since: "Partner since 2020",
    acres: "85 acres",
    cert: "Animal Welfare Approved",
    bg: "bg-gradient-to-br from-purple-50 to-pink-50",
    accent: "text-[#7b1fa2]",
    border: "border-purple-100",
  },
  {
    emoji: "🍎",
    name: "Blue Ridge Orchard",
    location: "Asheville, NC",
    specialty: "Apples, Pears & Wildflower Honey",
    since: "Partner since 2018",
    acres: "200 acres",
    cert: "Certified Naturally Grown",
    bg: "bg-gradient-to-br from-red-50 to-rose-50",
    accent: "text-[#c0392b]",
    border: "border-red-100",
  },
];

export default function FarmsSection() {
  return (
    <section id="farms" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-[#e8f5e9] text-[#3a7d44] text-xs font-semibold px-3 py-1.5 rounded-full uppercase tracking-wider mb-4">
            Our Partners
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">
            Meet the farms
          </h2>
          <p className="text-lg text-gray-500 max-w-xl mx-auto">
            Every product is traceable to a real farm and a real farmer. We visit
            every partner in person before listing their goods.
          </p>
        </div>

        {/* Farm cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {farms.map((farm) => (
            <div
              key={farm.name}
              className={`rounded-3xl border ${farm.border} ${farm.bg} p-7 flex flex-col gap-4 hover:-translate-y-1 transition-transform duration-300`}
            >
              <span className="text-5xl">{farm.emoji}</span>
              <div>
                <h3 className="text-xl font-bold text-gray-900">{farm.name}</h3>
                <p className={`text-sm font-semibold ${farm.accent} mt-0.5`}>{farm.location}</p>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">{farm.specialty}</p>
              <div className="flex flex-wrap gap-2 mt-auto pt-2">
                {[farm.since, farm.acres, farm.cert].map((tag) => (
                  <span
                    key={tag}
                    className="text-xs bg-white/80 text-gray-600 font-medium px-2.5 py-1 rounded-full border border-white"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <a
                href="#"
                className={`text-sm font-semibold ${farm.accent} hover:underline flex items-center gap-1 mt-1`}
              >
                Visit farm page
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          ))}
        </div>

        {/* CTA banner */}
        <div className="rounded-3xl bg-[#3a7d44] text-white p-8 sm:p-12 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl sm:text-3xl font-extrabold mb-2">Are you a farmer?</h3>
            <p className="text-green-100 max-w-md">
              Join our network of 200+ farms and reach thousands of customers who
              care about where their food comes from.
            </p>
          </div>
          <a
            href="#"
            className="shrink-0 bg-white text-[#3a7d44] hover:bg-green-50 font-bold px-7 py-3.5 rounded-full transition-colors shadow-lg text-sm"
          >
            Apply to Partner →
          </a>
        </div>
      </div>
    </section>
  );
}

