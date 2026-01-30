"use client";

export default function ContactForm() {
  return (
    <section id="contact" className="bg-ivory py-24 px-4 md:px-20">
      <div className="max-w-[600px] mx-auto">
        <div className="text-center mb-12">
          <h3 className="serif-heading text-3xl text-primary mb-4">
            Inquire About Representation
          </h3>
          <p className="text-taupe">
            Submit your interest for our upcoming residential developments.
          </p>
        </div>
        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-widest text-primary font-bold">
                Full Name
              </label>
              <input
                className="bg-transparent border-b border-primary/20 border-x-0 border-t-0 p-3 focus:ring-0 focus:border-primary placeholder:text-taupe/40 focus:outline-none"
                placeholder="John Doe"
                type="text"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-widest text-primary font-bold">
                Email Address
              </label>
              <input
                className="bg-transparent border-b border-primary/20 border-x-0 border-t-0 p-3 focus:ring-0 focus:border-primary placeholder:text-taupe/40 focus:outline-none"
                placeholder="john@example.com"
                type="email"
              />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-xs uppercase tracking-widest text-primary font-bold">
              Interest Type
            </label>
            <select className="bg-transparent border-b border-primary/20 border-x-0 border-t-0 p-3 focus:ring-0 focus:border-primary focus:outline-none appearance-none cursor-pointer">
              <option>Private Residence</option>
              <option>Investment Partnership</option>
              <option>Commercial Development</option>
            </select>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-xs uppercase tracking-widest text-primary font-bold">
              Message (Optional)
            </label>
            <textarea
              className="bg-transparent border-b border-primary/20 border-x-0 border-t-0 p-3 focus:ring-0 focus:border-primary placeholder:text-taupe/40 resize-none focus:outline-none"
              placeholder="Tell us about your project"
              rows={3}
            />
          </div>
          <button
            type="submit"
            className="w-full h-14 bg-primary text-ivory rounded-lg font-bold text-base hover:shadow-lg hover:shadow-primary/20 transition-all mt-6"
          >
            Request Private Access
          </button>
        </form>
      </div>
    </section>
  );
}
