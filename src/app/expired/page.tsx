import Image from "next/image";
import { Clock } from "lucide-react";
import { getWhatsAppUrl } from "@/data/site";

export default function ExpiredPage() {
  return (
    <main className="flex min-h-[100svh] items-center justify-center bg-[#f8f3f0] px-6 py-16 text-[#2f2927]">
      <div className="w-full max-w-md text-center">
        <Image src="/images/branding/logo.png" alt="Chathu Wedding Planners"
          width={240} height={160} className="mx-auto mb-8 h-28 w-auto object-contain" />
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-[#a6816b] text-[#a6816b]">
          <Clock size={27} strokeWidth={1.3} aria-hidden="true" />
        </div>
        <h1 className="font-serif text-5xl leading-tight">Your access has expired.</h1>
        <p className="mt-5 text-sm leading-7 opacity-75">
          If your link has expired or you do not have an active access link, please get in touch with our team. We would love to help you.
        </p>
        <a href={getWhatsAppUrl("Hello Chathu Wedding Planners! Could I please request a new Price Guide access link?")}
          target="_blank" rel="noopener noreferrer"
          className="mt-9 block border border-[#2f2927] bg-[#2f2927] px-5 py-4 text-xs font-medium uppercase tracking-widest text-[#f8f3f0]">
          Request a New Access Link
        </a>
      </div>
    </main>
  );
}
