export function Location() {
  return (
    <section
      id="location"
      className="container mx-auto px-4 py-16 relative"
    >
      <h2 className="text-4xl font-bold text-center mb-8 text-[#282a2f]">
        Where to Find Us
      </h2>

      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        {/* Map */}
        <div className="relative aspect-[16/5] bg-gray-200">
          <iframe
            title="ETH Zurich Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2760.801636190885!2d8.541694876642057!3d47.37633460396392!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47900a0a0aa8bc3b%3A0xdeb39fb8bcbac2b1!2sETH%20Z%C3%BCrich%20Hauptgeb%C3%A4ude!5e0!3m2!1sen!2sch!4v1731259200000!5m2!1sen!2sch"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 w-full h-full border-0"
          />
        </div>
      </div>
    </section>
  );
}
