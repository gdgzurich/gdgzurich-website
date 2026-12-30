export function Stats() {
  return (
    <section className="container mx-auto px-4 py-16 relative">
      <h2 className="text-4xl font-bold text-center mb-16 text-[#282a2f]">
        GDG on Campus Zurich at a Glance
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
        {/* Campuses */}
        <div className="text-center">
          <div className="text-6xl font-bold mb-2">
            <span className="text-[rgb(66,133,244)]">+</span>
            <span className="text-[#282a2f]">2</span>
          </div>
          <p className="text-lg text-gray-600">
            Campuses (ETH &amp; UZH)
          </p>
        </div>

        {/* Members */}
        <div className="text-center">
          <div className="text-6xl font-bold mb-2">
            <span className="text-[rgb(66,133,244)]">+</span>
            <span className="text-[#282a2f]">1100</span>
          </div>
          <p className="text-lg text-gray-600">
            Community Members
          </p>
        </div>

        {/* Ideas / Collabs */}
        <div className="text-center">
          <div className="text-6xl font-bold mb-2">
            <span className="text-[rgb(66,133,244)]">∞</span>
          </div>
          <p className="text-lg text-gray-600">
            Ideas, collabs &amp; side projects
          </p>
        </div>
      </div>
    </section>
  );
}
