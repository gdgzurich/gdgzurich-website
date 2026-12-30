import Image from "next/image";
import { Card } from "../ui/card";

export function News() {
  return (
    <section className="container mx-auto px-4 py-16 relative">
      <h2 className="text-4xl font-bold text-center mb-4 text-[#282a2f]">
        Latest Updates
      </h2>
      <p className="text-center text-gray-600 mb-12">
        Discover what&apos;s happening in the Zurich developer community.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Example news card 1 */}
        <Card className="overflow-hidden hover:shadow-xl transition-shadow bg-white border-none shadow-md">
          <div className="relative h-48">
            <Image
              src="/news-1.jpg"
              alt="Zurich Tech Night"
              fill
              className="object-cover"
            />
            <div className="absolute top-4 left-4">
              <span className="bg-[rgb(66,133,244)] text-white px-3 py-1 rounded text-sm font-medium">
                MEETUP
              </span>
            </div>
          </div>
          <div className="p-6">
            <h3 className="text-xl font-bold mb-2 text-[#282a2f]">
              Zurich Tech Night: AI, Cloud &amp; Pizza on Campus
            </h3>
            <p className="text-gray-600 text-sm mb-2">
              A cross-campus evening with lightning talks and open networking.
            </p>
            <p className="text-gray-500 text-xs">
              March 2025 – ETH Zurich / UZH
            </p>
          </div>
        </Card>

        {/* Example news card 2 */}
        <Card className="overflow-hidden hover:shadow-xl transition-shadow bg-white border-none shadow-md">
          <div className="relative h-48">
            <Image
              src="/news-2.jpg"
              alt="GDG Workshop"
              fill
              className="object-cover"
            />
            <div className="absolute top-4 left-4">
              <span className="bg-[rgb(52,168,83)] text-white px-3 py-1 rounded text-sm font-medium">
                WORKSHOP
              </span>
            </div>
          </div>
          <div className="p-6">
            <h3 className="text-xl font-bold mb-2 text-[#282a2f]">
              Build with Gemini &amp; Firebase
            </h3>
            <p className="text-gray-600 text-sm mb-2">
              Hands-on introduction to building AI-powered apps using Google
              Cloud tools.
            </p>
            <p className="text-gray-500 text-xs">
              Coming soon – Join our mailing list.
            </p>
          </div>
        </Card>

        {/* Example news card 3 */}
        <Card className="overflow-hidden hover:shadow-xl transition-shadow bg-white border-none shadow-md">
          <div className="relative h-48">
            <Image
              src="/news-3.jpg"
              alt="Hackathon"
              fill
              className="object-cover"
            />
            <div className="absolute top-4 left-4">
              <span className="bg-[rgb(234,67,53)] text-white px-3 py-1 rounded text-sm font-medium">
                HACKATHON
              </span>
            </div>
          </div>
          <div className="p-6">
            <h3 className="text-xl font-bold mb-2 text-[#282a2f]">
              Campus Builders Hack
            </h3>
            <p className="text-gray-600 text-sm mb-2">
              A weekend to prototype impactful solutions with mentors and prizes.
            </p>
            <p className="text-gray-500 text-xs">
              Fall 2025 – Details to be announced.
            </p>
          </div>
        </Card>
      </div>

      <p className="text-center text-gray-500 text-sm mt-10">
        More events and announcements will appear here soon. Stay tuned on our
        socials and mailing list.
      </p>
    </section>
  );
}
