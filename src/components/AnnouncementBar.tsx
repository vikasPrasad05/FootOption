"use client";

export function AnnouncementBar() {
  return (
    <div
      className="w-full py-2 px-4 text-center"
      style={{
        backgroundColor: "var(--announce-bg)",
        color: "var(--announce-text)",
      }}
    >
      <p className="text-[11px] sm:text-xs font-medium tracking-[0.14em] uppercase">
        Festive Drop | Free Shoe Care Kit With Every Order at Checkout
        <span className="hidden md:inline opacity-80 ml-3 font-normal tracking-[0.08em]">
          — Shop now and get a complimentary cedar shoe horn with every order
        </span>
      </p>
    </div>
  );
}

