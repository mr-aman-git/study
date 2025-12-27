import React from "react";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-linear-to-br from-blue-500 via-blue-800 to-indigo-900 text-white">
      {/* Background glow */}
      <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-blue-500 opacity-20 blur-3xl"></div>
      <div className="absolute top-1/2 -right-24 h-96 w-96 rounded-full bg-indigo-500 opacity-20 blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div>
          <span className="inline-block mb-4 rounded-full bg-white/10 px-4 py-1 text-sm tracking-wide">
            Trusted MBBS Guidance Platform
          </span>

          <h1 className="text-4xl md:text-5xl xl:text-6xl font-extrabold leading-tight">
            Study <span className="text-white">MBBS Abroad</span> <br />
            With Complete{" "}
            <span className="text-white">Admission Support</span>
          </h1>

          <p className="mt-6 text-lg text-blue-100 max-w-xl">
            Get admission in top medical universities worldwide. Affordable
            fees, NMC approved colleges & end-to-end guidance.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap gap-4">
            <button className="rounded-xl bg-blue-500 px-6 py-3 font-semibold text-white hover:bg-blue-600 transition">
              Apply Now
            </button>
            <button className="rounded-xl border border-white/30 px-6 py-3 font-semibold hover:bg-white/10 transition">
              Explore Colleges
            </button>
          </div>

          {/* Stats */}
          <div className="mt-10 grid grid-cols-3 gap-6 max-w-md">
            <div>
              <h3 className="text-2xl font-bold">10K+</h3>
              <p className="text-sm text-blue-200">Students Guided</p>
            </div>
            <div>
              <h3 className="text-2xl font-bold">50+</h3>
              <p className="text-sm text-blue-200">Universities</p>
            </div>
            <div>
              <h3 className="text-2xl font-bold">100%</h3>
              <p className="text-sm text-blue-200">Trusted Support</p>
            </div>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative">
          <div className="absolute inset-0 bg-linear-to-tr from-blue-500 to-indigo-500 rounded-3xl blur-2xl opacity-30"></div>
          <img
            src="https://metaapply.io/wp-content/uploads/2025/07/Be-a-Doctor-Abroad-8-Countries-That-Make-It-Possible.webp"
            alt="Study MBBS"
            className="relative rounded-3xl shadow-2xl w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
