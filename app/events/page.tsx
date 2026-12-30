"use client";

import Link from "next/link";
import Image from "next/image";
import { BackgroundDots } from "../components/ui/background-dots";
import { Header } from "../components/ui/header";
import { Footer } from "../components/ui/footer";

type PastEvent = {
  title: string;
  date: string;
  location: string;
  shortDescription: string;
  image: string; // local or remote
  lumaUrl?: string;
};

const pastEvents: PastEvent[] = [
  
  {
    title: "Bobathon: A Fast-Paced Hack Event | IBM x GDGoC Zurich",
    date: "April 30, 2026",
    location: "Zurich",
    shortDescription:
      "We teamed up with IBM for an intensive, high-speed hackathon at the IBM Switzerland Auditorium.",
    image: "/Bobathon.png",
  },
  
  {
    title: "Founderful Open House",
    date: "April 23, 2026",
    location: "Zurich",
    shortDescription:
      "We partnered with Founderful, one of Switzerland’s leading pre-seed investors, for an open-house afternoon of founder stories, insights, and networking.",
    image: "/Founderful.png",
  },
  
  {
    title: "D.E. Shaw Research Talk",
    date: "April 15, 2026",
    location: "Zurich",
    shortDescription:
      "We hosted D. E. Shaw Research (DESRES) for an exclusive evening on the computational technologies they use to model molecules at atomic-level detail.",
    image: "/DESRES.png",
  },
  
  {
    title: "GDGoC Zurich x QuantCo AI Dinner",
    date: "March 24, 2026",
    location: "Zurich",
    shortDescription:
      "We joined QuantCo for an exclusive AI dinner at one of Zurich’s top restaurants, with great food and conversations on AI and data science.",
    image: "/QuantCo.png",
  },
  
  {
    title: "GDGoC Zurich x IMC Trading: The Tech Race Challenge",
    date: "March 12, 2026",
    location: "Zurich",
    shortDescription:
      "We teamed up with IMC Trading for the Tech Race Challenge, a fast-paced, hands-on competition testing students’ problem-solving and coding skills.",
    image: "/IMC.png",
  },

  {
    title: "GDG On Campus Kickoff",
    date: "December 10, 2025",
    location: "Zurich",
    shortDescription:
      "We officially kicked off the new GDG on Campus Zurich chapter, introducing our community and mission, followed by networking.",
    image: "/Kickoff.png",
  },

  {
    title: "Flying Cleaner: How Google reduces the climate impact of aviation with AI",
    date: "May 14, 2025",
    location: "Zurich",
    shortDescription:
      "Talk with Google's Steffen Van on AI-powered contrail forecasting, contrails, and cleaner aviation.",
    image: "/event-flyingcleaner.png",
  },

  {
    title: "Pitch Perfect: Crack the VC Code",
    date: "April 1, 2025",
    location: "Zurich",
    shortDescription:
      "Insider VC session with Founderful's Edouard Treccani, pitch practice, and apéro networking.",
    image: "/event-founderful.png",
  },

  {
    title: "Builders Hackathon Zurich",
    date: "February 22-23, 2025",
    location: "Zurich",
    shortDescription:
      "Weekend hackathon with investors, startups, mentorship, and real-world projects.",
    image: "/event-ef-hackathon.png",
  },
    
];

export default function EventsPage() {
  return (
    <div className="min-h-screen bg-[#f9f9fa] relative overflow-x-hidden">
      <BackgroundDots />
      <Header />

      <main className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <header className="mb-10">
            <h1 className="text-3xl md:text-4xl font-semibold text-[#282a2f] mb-3">
              Events
            </h1>
            <p className="text-lg text-[#4a4c52]">
              Explore our upcoming events and a selection of past highlights from
              GDG Campus Zurich.
            </p>
          </header>

          {/* Upcoming via Luma */}
          <section className="mb-16">
            <h2 className="text-2xl font-semibold text-[#282a2f] mb-4">
                Upcoming events
            </h2>
                <iframe
                src="https://luma.com/embed/calendar/cal-TBgmeXvCBYRIuQm/events?lt=light"
                className="w-full h-[420px] md:h-[520px] border-0"
                allowFullScreen
                />
            </section>


          {/* Past events as square cards */}
          <section>
            <h2 className="text-2xl md:text-3xl font-semibold text-[#282a2f] mb-4">
              Past events
            </h2>
            <p className="text-sm text-[#6b7280] mb-4">
              A glimpse into what we’ve been building, learning, and hosting on campus.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {pastEvents.map((event) => {
                const CardContent = (
                  <div className="group bg-white/95 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex flex-col overflow-hidden h-full">
                    {/* Square image */}
                    <div className="relative aspect-square w-full">
                      <Image
                        src={event.image}
                        alt={event.title}
                        fill
                        className="object-cover"
                      />
                    </div>

                    {/* Text */}
                    <div className="p-3 flex flex-col flex-1">
                      <p className="text-[10px] uppercase tracking-wide text-[#6b7280] mb-1">
                        {event.date} · {event.location}
                      </p>
                      <h3 className="text-sm font-semibold text-[#282a2f] mb-1 line-clamp-2">
                        {event.title}
                      </h3>
                      <p className="text-xs text-[#4a4c52] line-clamp-3">
                        {event.shortDescription}
                      </p>
                    </div>
                  </div>
                );

                return event.lumaUrl ? (
                  <Link
                    key={event.title}
                    href={event.lumaUrl}
                    target="_blank"
                    className="block h-full"
                  >
                    {CardContent}
                  </Link>
                ) : (
                  <div key={event.title} className="h-full">
                    {CardContent}
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
