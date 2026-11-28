import { ArrowUpRight, ArrowUp, MessageCircle } from "lucide-react";

import { FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa6";

import { siteConfig, getWhatsAppUrl } from "@/data/site";
import Image from "next/image";

const quickLinks = [
  { name: "About Us", href: "#about" },
  { name: "Wedding Packages", href: "#packages" },
  { name: "Special Services", href: "#services" },
  { name: "Wedding Gallery", href: "#gallery" },
  { name: "Planning Process", href: "#process" },
  { name: "FAQs", href: "#faq" },
];

export default function Footer() {
  const year = 2026;

  const socialLinks = [
    {
      name: "Facebook",
      href: siteConfig.social.facebook,
      icon: FaFacebookF,
    },
    {
      name: "Instagram",
      href: siteConfig.social.instagram,
      icon: FaInstagram,
    },
    {
      name: "TikTok",
      href: siteConfig.social.tiktok,
      icon: FaTiktok,
    },
  ].filter((social) => social.href);

  return (
    <footer className="bg-[#2f2927] px-6 pb-8 pt-20 text-[#f8f3f0] lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-14 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
          {/* Brand information */}
          <div>
            <a href="#home" className="inline-block">
              <Image
                src="/images/branding/logo.png"
                alt="Chathu Wedding Planners"
                width={300}
                height={150}
                className="h-auto w-[180px] object-contain sm:w-[220px]"
              />
            </a>

            <p className="mt-7 max-w-xs font-serif text-2xl italic leading-relaxed">
              {siteConfig.tagline}
            </p>

            <p className="mt-5 max-w-xs text-xs leading-7 opacity-60">
              Thoughtfully planned. Beautifully executed. Creating unforgettable
              celebrations filled with love and meaningful moments.
            </p>
          </div>

          {/* Quick navigation */}
          <div>
            <h3 className="font-sans text-[11px] font-medium uppercase tracking-[0.25em]">
              Explore
            </h3>

            <div className="mt-7 flex flex-col gap-4">
              {quickLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="w-fit text-xs opacity-65 transition-opacity hover:opacity-100"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Contact information */}
          <div>
            <h3 className="font-sans text-[11px] font-medium uppercase tracking-[0.25em]">
              Get in Touch
            </h3>

            <div className="mt-7 flex flex-col gap-5 text-xs">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-fit items-center gap-3 opacity-70 transition-opacity hover:opacity-100"
              >
                <MessageCircle size={17} strokeWidth={1.5} />
                {siteConfig.phone}
              </a>

              <p className="opacity-70">Sri Lanka</p>

              <a
                href={siteConfig.website}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-fit items-center gap-2 opacity-70 transition-opacity hover:opacity-100"
              >
                Official Website
                <ArrowUpRight size={14} />
              </a>
            </div>

            {/* Social media */}
            {socialLinks.length > 0 && (
              <div className="mt-8 flex items-center gap-3">
                {socialLinks.map((social) => {
                  const Icon = social.icon;

                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-[#f8f3f0]/25 transition-colors hover:bg-[#f8f3f0] hover:text-[#2f2927]"
                    >
                      <Icon size={17} />
                    </a>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Footer bottom */}
        <div className="mt-16 border-t border-[#f8f3f0]/15 pt-8">
          <div className="flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
            <div>
              <p className="text-[9px] uppercase tracking-[0.25em] opacity-60">
                Exclusive Client Investment Guide
              </p>

              <p className="mt-3 text-[10px] opacity-50">
                © {year} Chathu Wedding Planners. All rights reserved.
              </p>
            </div>

            <a
              href="#home"
              className="inline-flex items-center gap-3 text-[10px] uppercase tracking-widest opacity-70 transition-opacity hover:opacity-100"
            >
              Back to Top
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#f8f3f0]/25">
                <ArrowUp size={15} strokeWidth={1.5} />
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
