"use client";

import { useState } from "react";

type LogoBadgeProps = {
  src?: string;
  alt: string;
  fallback: string;
  trimRight?: boolean;
};

export function LogoBadge({ src, alt, fallback, trimRight }: LogoBadgeProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg border border-line bg-white shadow-sm">
      {src && !hasError ? (
        <span
          className={`flex h-12 w-12 items-center justify-center bg-white ${
            trimRight ? "w-[2.85rem] overflow-hidden rounded-full" : ""
          }`}
        >
          <img
            src={src}
            alt={alt}
            className={
              trimRight
                ? "h-12 w-12 max-w-none object-contain object-left"
                : "max-h-12 max-w-14 object-contain"
            }
            onError={() => setHasError(true)}
          />
        </span>
      ) : (
        <span className="text-sm font-semibold text-charcoal">{fallback}</span>
      )}
    </div>
  );
}
