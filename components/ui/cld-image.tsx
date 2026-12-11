"use client";

import { useState, useRef, useEffect } from "react";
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

  const [fallbackToProxy, setFallbackToProxy] = useState(false);
  const prevSrcRef = useRef(src);
  const hasTriggeredLoadRef = useRef(false);

  useEffect(() => {
    if (prevSrcRef.current !== src) {
      prevSrcRef.current = src;
      setFallbackToProxy(false);
      hasTriggeredLoadRef.current = false;
    }
  }, [src]);

  if (isExternalUrl) {
    const {
      className,
      alt,
      width,
      height,
      loading,
      priority,
      style,
      fill,
      sizes,
      onLoad,
      onError,
      id,
      title,
      draggable,
    } = props

    const computedStyle: React.CSSProperties | undefined = fill
      ? {
          position: "absolute",
          height: "100%",
          width: "100%",
          left: 0,
          top: 0,
          right: 0,
          bottom: 0,
          objectFit: style?.objectFit,
          objectPosition: style?.objectPosition,
          ...style,
        }
      : style;

    const isPornpics = typeof src === "string" && (src.includes("pornpics.com") || src.includes("cdni."));
    const finalSrc =
      fallbackToProxy && isPornpics
        ? `/api/pornpics/image-proxy?url=${encodeURIComponent(src)}`
        : src;

    const handleLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
      hasTriggeredLoadRef.current = true;
      if (onLoad) onLoad(e);
    };

    return (
      <img
        ref={(el) => {
          if (el && el.complete && el.naturalWidth > 0 && !hasTriggeredLoadRef.current) {
            hasTriggeredLoadRef.current = true;
            if (onLoad) {
              const syntheticEvent = { currentTarget: el, target: el } as unknown as React.SyntheticEvent<HTMLImageElement>;
              onLoad(syntheticEvent);
            }
          }
        }}
        id={id}
        title={title}
        draggable={draggable}
        src={finalSrc}
        alt={alt || ""}
        width={fill ? undefined : width}
        height={fill ? undefined : height}
        loading={priority ? "eager" : loading || "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding={decoding}
        referrerPolicy="no-referrer"
        sizes={sizes}
        className={className}
        style={computedStyle}
        onLoad={handleLoad}
        onError={(e) => {
          if (!fallbackToProxy && isPornpics) {
            setFallbackToProxy(true);
          } else if (onError) {
            onError(e);
          }
        }}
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
