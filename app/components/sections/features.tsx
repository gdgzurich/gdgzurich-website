import { Card } from "../ui/card";

export function Features() {
  return (
    <section id="about" className="container mx-auto px-4 py-16 relative">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Learn & Experiment */}
        <Card className="p-8 text-center hover:shadow-xl transition-shadow bg-white border-none shadow-md">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 rounded-full bg-[rgb(66,133,244)]/10 flex items-center justify-center">
              <svg
                className="w-10 h-10 text-[rgb(66,133,244)]"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <rect x="4" y="4" width="7" height="7" rx="1" />
                <rect x="13" y="4" width="7" height="7" rx="1" />
                <rect x="4" y="13" width="7" height="7" rx="1" />
                <rect x="13" y="13" width="7" height="7" rx="1" />
              </svg>
            </div>
          </div>
          <h3 className="text-2xl font-bold mb-4 text-[#282a2f]">
            Learn &amp; Experiment
          </h3>
          <p className="text-gray-600 leading-relaxed">
            Explore Google technologies and modern tools from AI, Cloud, Web,
            and Mobile through hands-on sessions and practical workshops.
          </p>
        </Card>

        {/* Network & Collaborate */}
        <Card className="p-8 text-center hover:shadow-xl transition-shadow bg-white border-none shadow-md">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 rounded-full bg-[rgb(66,133,244)]/10 flex items-center justify-center">
              <svg
                className="w-10 h-10 text-[rgb(66,133,244)]"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <circle cx="7" cy="7" r="3" />
                <circle cx="17" cy="7" r="3" />
                <circle cx="7" cy="17" r="3" />
                <circle cx="17" cy="17" r="3" />
                <path
                  d="M10 7h4M10 17h4M7 10v4M17 10v4"
                  stroke="currentColor"
                  strokeWidth="2"
                  fill="none"
                />
              </svg>
            </div>
          </div>
          <h3 className="text-2xl font-bold mb-4 text-[#282a2f]">
            Network &amp; Collaborate
          </h3>
          <p className="text-gray-600 leading-relaxed">
            Connect with students from ETH &amp; UZH, Google Developer Experts,
            local startups, and researchers. Find teammates and mentors for your
            next project.
          </p>
        </Card>

        {/* Build & Have Fun */}
        <Card className="p-8 text-center hover:shadow-xl transition-shadow bg-white border-none shadow-md">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 rounded-full bg-[rgb(66,133,244)]/10 flex items-center justify-center">
              <svg
                className="w-10 h-10 text-[rgb(66,133,244)]"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <circle
                  cx="12"
                  cy="12"
                  r="10"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <circle cx="9" cy="10" r="1.5" />
                <circle cx="15" cy="10" r="1.5" />
                <path
                  d="M8 15c1 2 7 2 8 0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>
          <h3 className="text-2xl font-bold mb-4 text-[#282a2f]">
            Build &amp; Have Fun
          </h3>
          <p className="text-gray-600 leading-relaxed">
            Hack nights, demo days, socials, and side projects. Learn by
            building real things in a relaxed, friendly environment.
          </p>
        </Card>
      </div>
    </section>
  );
}
