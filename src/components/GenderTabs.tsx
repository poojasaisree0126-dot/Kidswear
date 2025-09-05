"use client";

type Tab = "GIRLS" | "BOYS";

export default function GenderTabs({
  value,
  onChange,
}: {
  value: Tab;
  onChange: (t: Tab) => void;
}) {
  return (
    <div className="relative w-56 select-none pb-3">
      <div className="flex gap-10">
        <button
          type="button"
          onClick={() => onChange("GIRLS")}
          className={`uppercase tracking-widest font-semibold ${
            value === "GIRLS" ? "text-black" : "text-gray-500"
          }`}
        >
          GIRLS
        </button>
        <button
          type="button"
          onClick={() => onChange("BOYS")}
          className={`uppercase tracking-widest font-semibold ${
            value === "BOYS" ? "text-black" : "text-gray-500"
          }`}
        >
          BOYS
        </button>
      </div>

      <div className="absolute left-0 right-0 bottom-0 h-[1px] bg-gray-300" />
      <div
        className="absolute bottom-0 h-[2px] bg-gray-800 transition-transform duration-300"
        style={{
          width: "50%",
          transform: value === "GIRLS" ? "translateX(0%)" : "translateX(100%)",
        }}
      />
    </div>
  );
}
