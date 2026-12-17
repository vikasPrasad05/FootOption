"use client";

import { useEffect, useState } from "react";
import { INITIAL_SETTINGS, loadStoreSettings } from "@/data/adminStore";

export function AnnouncementBar() {
  const [text, setText] = useState(INITIAL_SETTINGS.announcementText);
  const [enabled, setEnabled] = useState(INITIAL_SETTINGS.announcementEnabled);

  useEffect(() => {
    const sync = () => {
      const s = loadStoreSettings();
      setText(s.announcementText);
      setEnabled(s.announcementEnabled);
    };
    sync();
    window.addEventListener("footoption:store-updated", sync);
    return () => window.removeEventListener("footoption:store-updated", sync);
  }, []);

  if (!enabled) return null;

  return (
    <div
      className="w-full py-2 px-4 text-center"
      style={{
        backgroundColor: "var(--announce-bg)",
        color: "var(--announce-text)",
      }}
    >
      <p className="text-[11px] sm:text-xs font-medium tracking-[0.14em] uppercase">
        {text}
        <span className="hidden md:inline opacity-80 ml-3 font-normal tracking-[0.08em]">
          — Shop now and get a complimentary cedar shoe horn with every order
        </span>
      </p>
    </div>
  );
}
