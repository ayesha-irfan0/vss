import Image from "next/image";
import React from "react";

const Home: React.FC = () => {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero Banner with Text on Left */}
      <div className="relative w-full h-64 md:h-80">
        <Image
          src="/home.jpg"
          alt="Agency workspace"
          fill
          className="object-cover"
          priority
        />

        {/* Overlay for readability */}
        <div className="absolute inset-0 bg-black/40" />

        {/* Text aligned left */}
        <div className="absolute inset-0 flex items-center px-8 md:px-20">
          <div className="text-left">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Elevate Your <span className="text-blue-400">Web Presence</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-200 max-w-xl leading-relaxed">
              Delivering modern, responsive, and professional web solutions
              using Next.js and TailwindCSS.
            </p>
          </div>
        </div>
      </div>

      {/* Content Section Below */}
      <section className="max-w-5xl mx-auto px-6 py-16 text-center">
        <h2 className="text-2xl md:text-3xl font-semibold mb-6">
          Built for Professionals
        </h2>
        <p className="text-gray-600 text-lg leading-relaxed">
          This homepage design merges text directly into the hero image,
          creating a strong first impression without unnecessary boxes or clutter.
        </p>
      </section>
    </main>
  );
};

export default Home;
