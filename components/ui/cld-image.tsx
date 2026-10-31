"use client";

import { CldImage as NextCldImage, type CldImageProps } from "next-cloudinary";

export function CldImage({
  format = "auto",
  quality = "auto",
  dpr = "auto",
  decoding = "async",
  src,
  ...props
}: CldImageProps) {
  // If src is an external URL (e.g. direct Pornpics CDN cdni.pornpics.com),
  // render an optimized <img> with referrerPolicy="no-referrer" to prevent hotlink blocks
  // and avoid consuming Cloudinary remote fetch bandwidth or credits.
  const isExternalUrl =
    typeof src === "string" &&
    src.startsWith("http") &&
    !src.includes("res.cloudinary.com");

  if (isExternalUrl) {
    const { className, alt, width, height, loading, priority, style } = props as any;
    return (
      <img
        src={src}
        alt={alt || ""}
        width={width}
        height={height}
        loading={priority ? "eager" : loading || "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding={decoding}
        referrerPolicy="no-referrer"
        className={className}
        style={style}
      />
    );
  }

  return (
    <NextCldImage
      src={src}
      format={format}
      quality={quality}
      dpr={dpr}
      decoding={decoding}
      {...props}
    />
  );
}
