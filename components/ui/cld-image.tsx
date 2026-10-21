"use client";

import { CldImage as NextCldImage, type CldImageProps } from "next-cloudinary";

export function CldImage({
  format = "auto",
  quality = "auto",
  dpr = "auto",
  decoding = "async",
  ...props
}: CldImageProps) {
  return (
    <NextCldImage
      format={format}
      quality={quality}
      dpr={dpr}
      decoding={decoding}
      {...props}
    />
  );
}
