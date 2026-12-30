"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const linkBase =
    "hover:text-[rgb(66,133,244)] transition-colors";

  const isActive = (href: string) =>
    pathname === href;

  return (
    <header className="sticky top-0 bg-white/95 backdrop-blur-sm shadow-sm z-50">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/gdg-zurich-logo.svg"
            alt="GDG on Campus Zurich"
            width={360}
            height={80}
            className="h-16 w-auto"
          />
        </Link>

        {/* Mobile toggle */}
        <button
          className="lg:hidden p-1"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation"
        >
          {open ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
          <Link
            href="/"
            className={`${linkBase} ${
              isActive("/") ? "text-[rgb(66,133,244)]" : "text-gray-800"
            }`}
          >
            Home
          </Link>
          <Link
            href="/about"
            className={`${linkBase} ${
              isActive("/about")
                ? "text-[rgb(66,133,244)]"
                : "text-gray-800"
            }`}
          >
            About
          </Link>
          <Link
            href="/events"
            className={`${linkBase} ${
              isActive("/events")
                ? "text-[rgb(66,133,244)]"
                : "text-gray-800"
            }`}
          >
            Events
          </Link>
          <Link
            href="/#partners"
            className={`${linkBase} text-gray-800`}
          >
            Partners
          </Link>
          <Link
            href="/#contact"
            className={`${linkBase} text-gray-800`}
          >
            Contact
          </Link>
        </nav>
      </div>

      {/* Mobile dropdown */}
      {open && (
        <div className="lg:hidden bg-white/98 backdrop-blur-sm border-t shadow-sm">
          <nav className="flex flex-col px-4 py-3 gap-3 text-sm font-medium">
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className={`${
                isActive("/")
                  ? "text-[rgb(66,133,244)]"
                  : "text-gray-800"
              }`}
            >
              Home
            </Link>
            <Link
              href="/about"
              onClick={() => setOpen(false)}
              className={`${
                isActive("/about")
                  ? "text-[rgb(66,133,244)]"
                  : "text-gray-800"
              }`}
            >
              About
            </Link>
            <Link
              href="/events"
              onClick={() => setOpen(false)}
              className={`${
                isActive("/events")
                  ? "text-[rgb(66,133,244)]"
                  : "text-gray-800"
              }`}
            >
              Events
            </Link>
            <Link
              href="/#partners"
              onClick={() => setOpen(false)}
              className="text-gray-800"
            >
              Partners
            </Link>
            <Link
              href="/#contact"
              onClick={() => setOpen(false)}
              className="text-gray-800"
            >
              Contact
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
