"use client";

import Link from "next/link";
import { BackgroundDots } from "./components/ui/background-dots";
import { Header } from "./components/ui/header";
import { Footer } from "./components/ui/footer";
import { Hero } from "./components/sections/hero";
import { Gallery } from "./components/sections/gallery";
import { Features } from "./components/sections/features";
import { Stats } from "./components/sections/stats";
import { Partners } from "./components/sections/partners";
import { Location } from "./components/sections/location";
import { Contact } from "./components/sections/contact";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f9f9fa] relative overflow-x-hidden">
      <BackgroundDots />
      <Header />

      <Hero />

      {/* About teaser */}
      <section className="container mx-auto px-4 py-16 relative z-10">
        <div className="max-w-3xl">
          <h2 className="text-2xl md:text-3xl font-semibold mb-4 text-[#282a2f]">
            A community for builders at ETH & UZH
          </h2>
          <p className="text-lg text-[#4a4c52] mb-4">
            GDG on Campus Zurich connects students from ETH Zurich and the
            University of Zurich who are curious about AI, cloud, web, mobile,
            and everything in between.
          </p>
          <p className="text-lg text-[#4a4c52]">
            Learn from experts, build projects, and meet people who actually
            ship things.
          </p>
          <Link
            href="/about"
            className="inline-flex mt-6 text-sm font-medium text-[#1A73E8] hover:underline"
          >
            Learn more about us →
          </Link>
        </div>
      </section>

        <section className="container mx-auto px-4 pb-16 relative z-10">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl md:text-3xl font-semibold text-[#282a2f]">
              Upcoming events
            </h2>
            <Link
              href="/events"
              className="text-sm font-medium text-[#1A73E8] hover:underline"
            >
              View all events →
            </Link>
          </div>

         
            <iframe
              src="https://luma.com/embed/calendar/cal-TBgmeXvCBYRIuQm/events?lt=light"
              className="w-full h-[340px] md:h-[420px] border-0"
              allowFullScreen
              aria-hidden="false"
              tabIndex={0}
            />
        </section>



      <Gallery />
      <Features />
      <Stats />
      <Partners />
      {/* <Location /> */}
      <Contact />
      <Footer />
    </div>
  );
}
