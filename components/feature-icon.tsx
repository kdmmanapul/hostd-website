import { stegaClean } from "next-sanity";

import type { IconName } from "@/sanity/lib/types";

// The Studio constrains the icon field to exactly these names, so there is no
// unknown-name case to fall back from.
export function Icon({ name: encodedName }: { name: IconName }) {
  // Without cleaning, every comparison below fails in preview mode and each
  // feature silently renders the chart icon.
  const name = stegaClean(encodedName) as IconName;
  const common = {
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  if (name === "calendar")
    return (
      <svg {...common}>
        <path d="M6 3v3M18 3v3M4 9h16M5 5h14a1 1 0 0 1 1 1v14H4V6a1 1 0 0 1 1-1Z" />
        <path d="m8 14 2 2 5-5" />
      </svg>
    );
  if (name === "clock")
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    );
  if (name === "palm")
    return (
      <svg {...common}>
        <path d="M7 11V6a1.5 1.5 0 0 1 3 0v4M10 9V4.5a1.5 1.5 0 0 1 3 0V10M13 9V6a1.5 1.5 0 0 1 3 0v5M16 10a1.5 1.5 0 0 1 3 0v3c0 5-3 8-8 8-3.5 0-5.5-2-7-5l-1-2a1.6 1.6 0 0 1 2.8-1.5L7 14" />
      </svg>
    );
  if (name === "wallet")
    return (
      <svg {...common}>
        <path d="M4 6.5h14a2 2 0 0 1 2 2V19H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h12" />
        <path d="M15 11h6v5h-6a2.5 2.5 0 0 1 0-5Z" />
      </svg>
    );
  if (name === "people")
    return (
      <svg {...common}>
        <circle cx="9" cy="8" r="3" />
        <circle cx="17" cy="9" r="2" />
        <path d="M3 20c0-4 2-6 6-6s6 2 6 6M15 14c3 0 5 2 5 5" />
      </svg>
    );
  return (
    <svg {...common}>
      <path d="M4 19V9M10 19V5M16 19v-7M22 19H2" />
      <path d="m4 6 6-3 6 6 5-5" />
    </svg>
  );
}
