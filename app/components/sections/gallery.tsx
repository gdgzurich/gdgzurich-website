import Image from "next/image";

export function Gallery() {
  return (
    <section className="container mx-auto px-4 py-12 relative">
      <h2 className="text-2xl md:text-3xl font-semibold text-[#282a2f] mb-3">
        Past events highlights
      </h2>
      <p className="text-sm md:text-base text-[#6b7280] mb-6">
        A glimpse into talks, workshops, and community meetups in Zurich.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl overflow-hidden shadow-md h-80 md:h-96">
          <Image
            src="/event-huggingface.jpg"
            alt="Community event in Zurich"
            width={1200}
            height={800}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="rounded-2xl overflow-hidden shadow-md h-80 md:h-96">
          <Image
            src="/event-innovis.jpeg"
            alt="Developers collaborating"
            width={1200}
            height={800}
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
