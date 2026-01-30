export default function SelectionProcess() {
  const steps = [
    {
      number: "01",
      title: "Authority",
      description:
        "An industry-leading approach to development that prioritizes land acquisition and zoning expertise before the first sketch is drawn.",
    },
    {
      number: "02",
      title: "Longevity",
      description:
        "Built with intention, designed to last generations. Our portfolio maintains value through superior masonry and thermal engineering.",
    },
    {
      number: "03",
      title: "Precision",
      description:
        "Meticulous attention to every structural detail. From air-tightness to acoustic separation, we define the standard of luxury living.",
    },
  ];

  return (
    <section className="bg-white py-24 px-4 md:px-20">
      <div className="max-w-[960px] mx-auto text-center mb-16">
        <h2 className="text-primary text-[12px] uppercase tracking-[0.4em] font-bold mb-4">
          The Selection Process
        </h2>
        <h3 className="serif-heading text-primary text-4xl md:text-5xl font-light mb-6">
          The Private Development Brief
        </h3>
        <div className="h-1 w-20 bg-primary/20 mx-auto" />
      </div>
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {steps.map((step) => (
          <div
            key={step.number}
            className="flex flex-col gap-4 p-8 border-r border-primary/5 last:border-r-0 last:md:border-r-0"
          >
            <h4 className="text-primary text-lg font-bold">
              {step.number}. {step.title}
            </h4>
            <p className="text-taupe text-sm leading-relaxed">
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
