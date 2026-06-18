"use client";

import { useState } from "react";

type FallbackImageProps = {
  src: string;
  alt: string;
  label: string;
  className?: string;
  imgClassName?: string;
  fit?: "cover" | "contain";
  loading?: "lazy" | "eager";
};

export function FallbackImage({
  src,
  alt,
  label,
  className = "",
  imgClassName = "",
  fit = "cover",
  loading = "lazy"
}: FallbackImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-[linear-gradient(135deg,#FAF9F8,#F8F2F4_52%,#ECDDE1)] ${className}`}
    >
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          className={`h-full w-full ${
            fit === "contain" ? "object-contain p-4" : "object-cover"
          } ${imgClassName}`}
          onError={() => setHasError(true)}
        />
      ) : (
        <div className="px-8 text-center">
          <div className="mx-auto mb-5 h-px w-20 bg-[#EFB7C8]" />
          <p className="text-sm font-semibold text-charcoal">{label}</p>
          <p className="mt-2 text-sm text-subtext">Add your image here later.</p>
        </div>
      )}
    </div>
  );
}
