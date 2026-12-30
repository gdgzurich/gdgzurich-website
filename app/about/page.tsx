"use client";

import { BackgroundDots } from "../components/ui/background-dots";
import { Header } from "../components/ui/header";
import { Footer } from "../components/ui/footer";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#f9f9fa] relative overflow-x-hidden">
      <BackgroundDots />
      <Header />

      <main className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-4xl mx-auto">
          <section className="mb-16">
            <h1 className="text-3xl md:text-4xl font-semibold text-[#282a2f] mb-4">
              About GDG on Campus Zurich
            </h1>
            <p className="text-lg text-[#4a4c52] mb-4">
              GDG on Campus Zurich is a student-driven tech community for ETH
              Zurich and University of Zurich. We bring together developers,
              designers, researchers, and the “I just want to build cool stuff”
              crowd.
            </p>
            <p className="text-lg text-[#4a4c52] mb-4">
              As part of the global Google Developer Groups network, we organize
              talks, workshops, study jams, hack nights, and community events
              around topics like Cloud, AI &amp; ML, Web, Android, Firebase, and
              DevOps.
            </p>
            <p className="text-lg text-[#4a4c52]">
              Whether you’re writing your first line of code or deploying your
              fifth side project, you’re welcome.
            </p>
          </section>

          <section className="mb-16">
            <h2 className="text-2xl font-semibold text-[#282a2f] mb-3">
              What we do
            </h2>
            <ul className="space-y-2 text-[#4a4c52] text-lg">
              <li>• Hands-on workshops with real code and real projects.</li>
              <li>• Talks with industry engineers, researchers, and alumni.</li>
              <li>• Collabs with other student clubs in Zurich.</li>
              <li>• Opportunities to speak, mentor, and lead.</li>
            </ul>
          </section>

          <section className="mb-16">
            <h2 className="text-2xl font-semibold text-[#282a2f] mb-3">
              Who it’s for
            </h2>
            <p className="text-lg text-[#4a4c52] mb-2">
              ETH &amp; UZH students from Computer Science, Data Science, AI,
              Engineering, Natural Sciences, Law &amp; Tech, Economics – everyone
              who cares about technology.
            </p>
            <p className="text-lg text-[#4a4c52]">
              No membership fee, no secret handshake. Just show up, learn, and
              build with us.
            </p>
          </section>

                <section className="mb-10">
                <h2 className="text-2xl font-semibold text-[#282a2f] mb-3">
                    Get in touch
                </h2>
                <p className="text-lg text-[#4a4c52] mb-2">
                    Want to collaborate, host an event, or give a talk?
                </p>
                <p className="text-lg text-[#4a4c52]">
                    You can reach us directly via the{" "}
                    <Link
                    href="/#contact"
                    className="text-[#1a73e8] underline"
                    >
                    contact form on our homepage
                    </Link>{" "}
                    or email us at{" "}
                    <a
                    href="mailto:gdgzurich@gmail.com"
                    className="text-[#1a73e8] underline"
                    >
                    gdgzurich@gmail.com
                    </a>
                    .
                </p>
                </section>

        </div>
      </main>

      <Footer />
    </div>
  );
}
