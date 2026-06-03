const steps = [
  {
    icon: "🌾",
    step: "01",
    title: "Farmers Harvest",
    description:
      "Our partner farms harvest produce at peak ripeness — no cold-storage shortcuts. What's picked today ships today.",
    color: "bg-[#e8f5e9]",
    accent: "text-[#3a7d44]",
  },
  {
    icon: "📦",
    step: "02",
    title: "We Pack with Care",
    description:
      "Orders are sorted and packed in our regional hubs using 100% compostable materials within hours of harvest.",
    color: "bg-[#fdf6ec]",
    accent: "text-[#e07b39]",
  },
  {
    icon: "🚐",
    step: "03",
    title: "Fast Local Delivery",
    description:
      "Our refrigerated fleet delivers to your door in under 48 hours. Track your box in real time from farm to doorstep.",
    color: "bg-[#f0e8ff]",
    accent: "text-[#7c5c3e]",
  },
  {
    icon: "🍽️",
    step: "04",
    title: "You Cook & Enjoy",
    description:
      "Every box comes with recipe cards inspired by what's in season. Eat better, waste less, feel the difference.",
    color: "bg-[#fff3e0]",
    accent: "text-[#c0392b]",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-[#e8f5e9] text-[#3a7d44] text-xs font-semibold px-3 py-1.5 rounded-full uppercase tracking-wider mb-4">
            The Process
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">
            From soil to your table
          </h2>
          <p className="text-lg text-gray-500 max-w-xl mx-auto">
            We've built a transparent, short supply chain so you always know
            exactly where your food comes from.
          </p>
        </div>

        {/* Steps grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s, i) => (
            <div
              key={s.step}
              className={`relative rounded-3xl p-7 ${s.color} flex flex-col gap-4 hover:-translate-y-1 transition-transform duration-300`}
            >
              {/* Step number */}
              <span className={`text-xs font-bold tracking-widest ${s.accent} uppercase`}>
                Step {s.step}
              </span>
              {/* Icon */}
              <span className="text-5xl">{s.icon}</span>
              {/* Content */}
              <h3 className="text-lg font-bold text-gray-900">{s.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{s.description}</p>

              {/* Connector arrow (not on last) */}
              {i < steps.length - 1 && (
                <div className="hidden lg:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10 w-6 h-6 bg-white rounded-full shadow items-center justify-center">
                  <svg className="w-3 h-3 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

