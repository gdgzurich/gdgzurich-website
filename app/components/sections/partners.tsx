import Image from "next/image";

export function Partners() {
  return (
    <section
      id="partners"
      className="container mx-auto px-4 py-16 relative"
    >
      <h2 className="text-4xl font-bold text-center mb-12 text-[#282a2f]">
        Our Partners &amp; Friends
      </h2>

      <p className="text-center text-gray-600 max-w-2xl mx-auto mb-16">
        We collaborate with student organizations, research labs, and companies
        across Zurich to create meaningful learning and building experiences.
      </p>

      <div className="mb-20">
        <h3 className="text-3xl font-bold text-center mb-10 text-[#D4AF37]">
          Gold Partners
        </h3>

        <div className="flex flex-wrap items-center justify-center gap-12">
          <a 
            href="https://bonus.bitget.com/1MS08R" 
            target="_blank" 
            rel="noopener noreferrer"
            className="transition-all hover:opacity-80"
          >
            <Image
              src="/partner-bitget.png" 
              alt="Bitget"
              width={220}
              height={80}
              className="h-24 w-auto object-contain"
            />
          </a>
        </div>
      </div>

      <div>
        <h3 className="text-3xl font-bold text-center mb-10 text-[#282a2f]">
          Our Friends
        </h3>

        <div className="flex flex-wrap items-center justify-center gap-12">
          <div className="transition-all hover:opacity-80">
            <Image
              src="/partner-vseth.svg"
              alt="VSETH"
              width={150}
              height={60}
              className="h-24 w-auto object-contain"
            />
          </div>
          
          <a 
            href="https://msa.ethz.ch/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="transition-all hover:opacity-80"
          >
            <Image
              src="/logo_MSA.svg"
              alt="MSA ETH"
              width={220}
              height={80}
              className="h-24 w-auto object-contain"
            />
          </a>
        </div> 
      </div>

      <p className="text-center text-gray-500 text-sm mt-20">
        Interested in partnering with GDG on Campus Zurich?{" "}
        <a
          href="#contact"
          className="text-[rgb(66,133,244)] hover:underline"
        >
          Get in touch
        </a>
        .
      </p>
    </section>
  );
}