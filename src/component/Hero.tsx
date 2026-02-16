import React from "react";

function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#0b1220] text-white">
      <div className="absolute right-0 top-0 h-[400px] w-[400px] rounded-full bg-blue-700/30 blur-3xl"></div>
      <div className="absolute right-24 top-24 h-[300px] w-[300px] rounded-full border border-blue-500/30"></div>
      <div className="absolute right-10 top-10 h-[500px] w-[500px] rounded-full border border-blue-500/20"></div>

      <div className="relative mx-auto flex min-h-[90vh] max-w-6xl flex-col items-center justify-center px-6 text-center">
        <h1 className="text-4xl font-bold leading-tight md:text-5xl">
          Free and Open-Source Next.js <br />
          Template for Startup & SaaS
        </h1>

        <p className="mt-6 max-w-3xl text-base text-gray-300 md:text-lg">
          Startup is a free Next.js template for startups and SaaS business
          websites comes with all the essential pages, components, and sections
          you need to launch a complete business website, built-with Next 13.x
          and Tailwind CSS.
        </p>

        <div className="mt-10 flex gap-4">
          <button className="rounded-lg bg-blue-600 px-6 py-3 font-semibold hover:bg-blue-700">
            🔥 Get Pro
          </button>

          <button className="rounded-lg bg-gray-800 px-6 py-3 font-semibold hover:bg-gray-700">
            ⭐ Star on GitHub
          </button>
        </div>
      </div>
    </section>
  );
}

export default Hero;
