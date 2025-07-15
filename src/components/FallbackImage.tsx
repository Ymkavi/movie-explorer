"use client";

import { useState } from "react";
import Image, { ImageProps } from "next/image";

const FallbackImage = ({ src, alt, ...imageProps }: ImageProps) => {
  const [hasError, setHasError] = useState(false);

  return (
    <Image
      src={hasError ? "/fallback.jpg" : src}
      alt={alt}
      {...imageProps}
      onError={() => setHasError(true)}
    />
  );
};

export default FallbackImage;
