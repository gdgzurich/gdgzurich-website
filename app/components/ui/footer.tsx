import Image from "next/image";
import Link from "next/link";
import { Linkedin, Instagram, Github, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#282a2f] text-white py-16 mt-16 relative">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Logo + Intro */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Image
                src="/gdg-zurich-logo-dark.svg"
                alt="GDG on Campus Zurich"
                width={320}
                height={120}
                className="w-64 md:w-80 lg:w-96 h-auto"
              />
            </div>
            <p className="text-lg mb-2">ETH Zurich &amp; University of Zurich</p>
          </div>

          {/* Community */}
          <div>
            <h4 className="text-xl font-bold mb-4">Community</h4>
            <ul className="space-y-2 text-white/70">
              <li>
                <Link
                  href="/about"
                  className="hover:text-white transition-colors"
                >
                  About
                </Link>
              </li>
              <li className="text-white/40">
                Projects &amp; Blog (coming soon)
              </li>
              <li>
                <Link
                  href="/#contact"
                  className="hover:text-white transition-colors"
                >
                  Join the core team
                </Link>
              </li>
            </ul>
          </div>

          {/* Useful Links */}
          <div>
            <h4 className="text-xl font-bold mb-4">Useful Links</h4>
            <ul className="space-y-2 text-white/70">
                <li>
                    <a
                        href="https://gdg.community.dev/gdg-on-campus-eth-zurich-zurich-switzerland/"
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-white transition-colors"
                    >
                        GDG on Campus ETH Zurich
                    </a>
                    </li>
              <li>
                <a
                  href="https://developers.google.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Google for Developers
                </a>
              </li>
              <li>
                <a
                  href="https://flutter.dev/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Flutter
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xl font-bold mb-4">Contact</h4>
            <p className="text-white/70 mb-4">
              Collaborations with student associations &amp; companies welcome.
            </p>
            <a
              href="mailto:gdgzurich@gmail.com"
              className="text-white hover:text-[rgb(66,133,244)] transition-colors"
            >
              gdgzurich@gmail.com
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/50 text-sm">
            © {new Date().getFullYear()} GDG on Campus Zurich
          </p>

          <div className="flex gap-5 text-white/70">
            {/* Replace href="#" with your real links when ready */}
            <a
              href="https://www.linkedin.com/company/gdgzurich/"
              aria-label="LinkedIn"
              className="hover:text-white transition-colors"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="https://www.instagram.com/gdgzurich/"
              aria-label="Instagram"
              className="hover:text-white transition-colors"
            >
              <Instagram className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
