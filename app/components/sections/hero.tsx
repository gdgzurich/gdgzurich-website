import Image from "next/image";

export function Hero() {
  return (
    <section
      id="home"
      className="container mx-auto px-4 py-16 relative"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left */}
        <div className="text-center lg:text-left">
          <h1 className="text-4xl md:text-5xl font-normal mb-4 text-[#282a2f]">
            Google Developer Group on Campus Zurich
          </h1>
          <p className="text-xl md:text-2xl text-[#282a2f] mb-6">
            ETH Zurich &amp; University of Zurich
          </p>
          <p className="text-lg md:text-xl max-w-xl mx-auto lg:mx-0 leading-relaxed text-[#282a2f]">
            Meet <strong>developers</strong>,{" "}
            <strong>AI &amp; data enthusiasts</strong>, and{" "}
            <strong>founders</strong>. Join a global community and
            build what&apos;s next from Zurich.
          </p>
        </div>

        {/* Right: YouTube */}
        <div className="w-full">
          <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-lg bg-black">
            <iframe
              src="https://www.youtube.com/embed/V6s5kjSoqzw?autoplay=1&mute=1&rel=0&modestbranding=1&playsinline=1"
              title="Join a Google Developer Group near you"
              className="absolute inset-0 w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
