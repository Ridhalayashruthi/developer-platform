"use client";

import { useEffect, useState } from "react";
import { ShieldCheck, WifiOff } from "lucide-react";

export default function OfflineTrustBadge() {
  const [isOffline, setIsOffline] = useState(false);

  useEffect(() => {
    const updateStatus = () => setIsOffline(!navigator.onLine);
    updateStatus();
    window.addEventListener("online", updateStatus);
    window.addEventListener("offline", updateStatus);
    return () => {
      window.removeEventListener("online", updateStatus);
      window.removeEventListener("offline", updateStatus);
    };
  }, []);

  return (
    <div
      className={`rounded-xl border px-4 py-3 text-xs sm:text-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 transition-colors ${
        isOffline
          ? "border-success/45 bg-success-soft/35 text-success"
          : "border-ring/25 bg-card/80 text-subtle"
      }`}
    >
      <div className="flex items-start sm:items-center gap-2.5">
        {isOffline ? (
          <WifiOff className="w-4 h-4 text-success shrink-0 mt-0.5 sm:mt-0" />
        ) : (
          <ShieldCheck className="w-4 h-4 text-brand shrink-0 mt-0.5 sm:mt-0" />
        )}
        <p className="leading-relaxed">
          {isOffline ? (
            <>
              <strong className="text-success font-semibold">
                You’re offline.
              </strong>{" "}
              You can still use the tools and resources already loaded.
            </>
          ) : (
            <>
              <strong className="text-foreground font-semibold">
                Your inputs stay in your browser.
              </strong>{" "}
              Tool inputs and generated results are processed locally.
            </>
          )}
        </p>
      </div>

      <span className="self-start sm:self-center shrink-0 whitespace-nowrap rounded-full border border-ring/30 bg-brand-soft/50 px-3 py-1 font-mono text-[11px] font-medium text-brand">
        100% Client-Side
      </span>
    </div>
  );
}