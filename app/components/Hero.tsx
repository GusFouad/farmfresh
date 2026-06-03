export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#fdf6ec]">
      {/* Background decorative blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full bg-[#3a7d44]/10 blur-3xl" />
        <div className="absolute bottom-0 -left-24 w-[400px] h-[400px] rounded-full bg-[#e07b39]/10 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left — copy */}
        <div className="flex flex-col gap-6">
          {/* Badge */}
          <span className="inline-flex items-center gap-2 self-start bg-[#e8f5e9] text-[#3a7d44] text-xs font-semibold px-3 py-1.5 rounded-full uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-[#3a7d44] animate-pulse" />
            Now delivering in 50+ cities
          </span>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-tight text-gray-900">
            Farm-fresh{" "}
            <span className="text-[#3a7d44]">goodness</span>
            <br />
            at your door.
          </h1>

          <p className="text-lg text-gray-600 max-w-lg leading-relaxed">
            We partner with local farms to bring you seasonal produce, artisan
            dairy, pasture-raised meats, and handcrafted goods — harvested
            today, delivered tomorrow.
          </p>

          {/* Stats row */}
          <div className="flex flex-wrap gap-6 py-2">
            {[
              { value: "200+", label: "Partner Farms" },
              { value: "48 hrs", label: "Farm to Door" },
              { value: "100%", label: "Organic Certified" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <span className="text-2xl font-bold text-[#3a7d44]">{stat.value}</span>
                <span className="text-xs text-gray-500 font-medium">{stat.label}</span>
              </div>
            ))}
          </div>

          {/* CTA buttons */}
          <div className="flex flex-wrap gap-4 mt-2">
            <a
              href="#shop"
              className="inline-flex items-center gap-2 bg-[#3a7d44] hover:bg-[#2d6235] text-white font-semibold px-7 py-3.5 rounded-full shadow-lg hover:shadow-xl transition-all text-base"
            >
              Shop the Harvest
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a
              href="#how-it-works"
              className="inline-flex items-center gap-2 bg-white hover:bg-gray-50 text-gray-800 font-semibold px-7 py-3.5 rounded-full border border-gray-200 shadow-sm hover:shadow-md transition-all text-base"
            >
              How It Works
            </a>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap items-center gap-4 mt-2">
            {["🌱 No pesticides", "🚜 Local farms only", "♻️ Zero-waste packaging"].map((badge) => (
              <span key={badge} className="text-xs text-gray-500 font-medium">
                {badge}
              </span>
            ))}
          </div>
        </div>

        {/* Right — visual card grid */}
        <div className="relative hidden lg:grid grid-cols-2 gap-4">
          {heroImages.map((item, i) => (
            <div
              key={item.label}
              className={`relative rounded-3xl overflow-hidden shadow-xl ${i === 0 ? "col-span-2 h-56" : "h-44"}`}
              style={{ background: item.bg }}
            >
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                <span className="text-6xl">{item.emoji}</span>
                <span className="text-sm font-semibold text-white drop-shadow">{item.label}</span>
              </div>
              {/* Subtle overlay */}
              <div className="absolute inset-0 bg-black/10 rounded-3xl" />
            </div>
          ))}

          {/* Floating badge */}
          <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-3 border border-gray-100">
            <span className="text-2xl">⭐</span>
            <div>
              <p className="text-sm font-bold text-gray-900">4.9 / 5</p>
              <p className="text-xs text-gray-500">12,400+ reviews</p>
            </div>
          </div>
        </div>
      </div>

      {/* Wave divider */}
      <div className="absolute bottom-0 inset-x-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 60L60 50C120 40 240 20 360 15C480 10 600 20 720 25C840 30 960 30 1080 25C1200 20 1320 10 1380 5L1440 0V60H0Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}

const heroImages = [
  { emoji: "🥦", label: "Fresh Vegetables", bg: "linear-gradient(135deg,#3a7d44,#5aad5e)" },
  { emoji: "🍓", label: "Seasonal Fruits", bg: "linear-gradient(135deg,#e07b39,#f0a060)" },
  { emoji: "🧀", label: "Artisan Dairy", bg: "linear-gradient(135deg,#7c5c3e,#a07850)" },
];

