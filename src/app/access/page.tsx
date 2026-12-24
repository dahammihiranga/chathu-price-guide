"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { getWhatsAppUrl } from "@/data/site";

function subscribe(callback: () => void) {
  window.addEventListener("hashchange", callback);
  return () => window.removeEventListener("hashchange", callback);
}
function snapshot() {
  return window.location.hash;
}
function serverSnapshot() {
  return "";
}

export default function AccessPage() {
  const hash = useSyncExternalStore(subscribe, snapshot, serverSnapshot);
  const params = new URLSearchParams(hash.slice(1));
  const adminToken = params.get("admin");
  const token = adminToken || params.get("token");
  const started = useRef<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  const activate = useCallback(async (value: string) => {
    setBusy(true);
    setMessage("");
    try {
      const response = await fetch("/api/access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: value }),
        cache: "no-store",
      });
      if (response.status === 403 || response.status === 400) {
        window.location.replace("/expired");
        return;
      }
      if (!response.ok)
        throw new Error("Unable to verify access. Please try again.");
      // Reload through the server with the new HttpOnly cookie.
      // Replace the URL so the token fragment is removed from the active history entry.
      const { snapshotId } = await response.json();

      if (snapshotId === null) {
        window.location.replace("/");
      } else if (
        typeof snapshotId === "string" &&
        /^[a-f0-9]{64}$/.test(snapshotId)
      ) {
        window.location.replace(`/?guide=${encodeURIComponent(snapshotId)}`);
      } else {
        throw new Error("Invalid guide session");
      }
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Unable to verify access.",
      );
    } finally {
      setBusy(false);
    }
  }, []);

  useEffect(() => {
    // Admin tickets are intentionally auto-exchanged. Client links NEVER auto-activate.
    if (!adminToken || started.current === adminToken) return;
    started.current = adminToken;
    void Promise.resolve().then(() => activate(adminToken));
  }, [adminToken, activate]);

  return (
    <main className="flex min-h-[100svh] items-center justify-center bg-[#f8f3f0] px-6 py-16 text-[#2f2927]">
      <div className="w-full max-w-md text-center">
        <Image
          src="/images/branding/logo.png"
          alt="Chathu Wedding Planners"
          width={240}
          height={160}
          className="mx-auto mb-9 h-28 w-auto object-contain"
        />
        <h1 className="font-serif text-5xl leading-tight">
          Your exclusive price guide.
        </h1>
        <p className="mt-5 text-sm leading-7 opacity-75">
          {adminToken
            ? "Opening your admin access."
            : "Discover our wedding planning packages. Your access time begins when you open the guide."}
        </p>
        <button
          type="button"
          disabled={!token || busy}
          onClick={() => {
            if (token) void activate(token);
          }}
          className="mt-9 w-full border border-[#2f2927] bg-[#2f2927] px-5 py-4 text-xs font-medium uppercase tracking-widest text-[#f8f3f0] disabled:opacity-50"
        >
          {busy ? "Verifying access…" : "View Price Guide"}
        </button>
        {!token && (
          <p className="mt-4 text-sm">
            Please open the access link shared by our team.
          </p>
        )}
        {message && (
          <p role="alert" className="mt-4 text-sm text-red-800">
            {message}
          </p>
        )}
        <a
          href={getWhatsAppUrl(
            "Hello! Could I please request a new Price Guide access link?",
          )}
          className="mt-6 inline-block text-xs underline underline-offset-4"
        >
          Contact our team
        </a>
      </div>
    </main>
  );
}
