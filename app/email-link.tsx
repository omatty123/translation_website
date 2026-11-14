"use client";

import { useEffect, useState } from "react";

// The address is stored in two parts and joined in the browser, so the
// page's HTML source does not hand a complete address to scrapers.
const parts = ["omatty", "gmail.com"];

export default function EmailLink({
  className,
  label,
}: {
  className?: string;
  label?: string;
}) {
  const [address, setAddress] = useState("");

  useEffect(() => {
    setAddress(parts.join("@"));
  }, []);

  const arrow = (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 18 18 6M6 6h12v12" />
    </svg>
  );

  if (!address) {
    return (
      <span className={className}>
        {label ?? `${parts[0]} at ${parts[1]}`} {arrow}
      </span>
    );
  }

  return (
    <a className={className} href={`mailto:${address}`}>
      {label ?? address} {arrow}
    </a>
  );
}
