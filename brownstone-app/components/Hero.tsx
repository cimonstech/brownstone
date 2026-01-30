import Image from "next/image";

const HERO_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuD-TvBlzJZFqIll-VDdHW_s7ZhyHJHwVTv0-ncR77kPfrtiREgzI56NJbIJ79u-mRo2nqkvTmi7jTNBC3SfBGo2XPaSqwcvvn895DUQ21-qmmJX4x-oVvyAhc35Rtu8jF1L9OYUy-H2kMeHo8f38tS-zkK96QiIf_1ckCbehhD2HNIRpS2nSGFOG4b0ftz5SNo2XCpTwJvSxJ2eGNFWUplLjEKSpV1Y7YWsj_YdF1yWJpEKMfJWXea7O0iqouaAkocdaJU6zSlVFw";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center items-start pt-20 px-4 md:px-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src={HERO_IMAGE}
          alt="Modern architectural brownstone exterior with clean lines"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div
          className="absolute inset-0 z-[1]"
          style={{
            background:
              "linear-gradient(to right, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0) 100%)",
          }}
        />
      </div>
      <div className="relative z-10 max-w-[800px] flex flex-col gap-8">
        <h1 className="serif-heading text-white text-5xl md:text-7xl font-light leading-[1.1] tracking-tight">
          Built for <br />
          <span className="italic">Long-Term</span> Value
        </h1>
        <p className="text-white/90 text-lg md:text-xl font-light max-w-lg leading-relaxed">
          A private real estate development firm focused on architectural
          authority and structural permanence.
        </p>
        <div className="flex gap-4 items-center">
          <a
            href="#contact"
            className="flex min-w-[180px] cursor-pointer items-center justify-center rounded-lg h-14 px-8 bg-white text-primary text-base font-bold transition-transform active:scale-95"
          >
            Request Access
          </a>
          <span className="text-white/60 text-sm italic">
            Limited availability for 2024-25
          </span>
        </div>
      </div>
    </section>
  );
}
