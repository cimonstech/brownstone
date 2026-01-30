export default function Philosophy() {
  const items = [
    {
      icon: "architecture",
      title: "Bespoke Planning",
      description:
        "Every structural decision is weighted against a multi-generational utility map.",
    },
    {
      icon: "foundation",
      title: "Structural Integrity",
      description:
        "Materials chosen exclusively for their ability to age with grace and durability.",
    },
    {
      icon: "apartment",
      title: "Architectural Intent",
      description:
        "Design that commands respect through proportion, not ornament.",
    },
  ];

  return (
    <section id="philosophy" className="bg-ivory py-24 md:py-32 px-4 md:px-20">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
        <div className="flex flex-col gap-8">
          <h2 className="serif-heading text-primary text-4xl md:text-5xl font-light leading-tight">
            The philosophy of <br />
            intentional foresight.
          </h2>
          <p className="text-taupe text-lg leading-relaxed">
            Most property decisions fail not because of market fluctuations or
            initial price points, but because of a fundamental lack of
            intentional foresight.
          </p>
          <p className="text-taupe text-lg leading-relaxed">
            We operate on a century-long perspective, ensuring that every
            structure we develop transcends fleeting trends for permanent
            relevance.
          </p>
        </div>
        <div className="flex flex-col gap-6">
          {items.map((item) => (
            <div
              key={item.title}
              className="group flex items-start gap-6 p-6 rounded-xl border border-primary/5 bg-white/50 transition-all hover:bg-white hover:shadow-xl hover:shadow-primary/5"
            >
              <span className="material-symbols-outlined text-primary text-3xl">
                {item.icon}
              </span>
              <div>
                <h3 className="text-primary text-xl font-bold mb-2">
                  {item.title}
                </h3>
                <p className="text-taupe text-sm">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
