"use client";

import Image, { type ImageProps } from "next/image";
import { useCallback, useState } from "react";

/**
 * next/image that fades in once the photo has loaded, over the sand background already
 * behind it, so pictures arrive smoothly instead of popping in. Use it anywhere a photo
 * appears on a grid or a detail page.
 */
export default function FadeInImage({ alt, className = "", ...props }: ImageProps) {
  const [loaded, setLoaded] = useState(false);

  // A photo can finish loading before React attaches onLoad (it may already be in the
  // server HTML), so check the element itself as well.
  const attach = useCallback((img: HTMLImageElement | null) => {
    if (img?.complete && img.naturalWidth > 0) setLoaded(true);
  }, []);

  return (
    <Image
      {...props}
      alt={alt}
      ref={attach}
      onLoad={() => setLoaded(true)}
      className={`${className} transition-opacity duration-500 ease-out ${loaded ? "opacity-100" : "opacity-0"}`}
    />
  );
}
