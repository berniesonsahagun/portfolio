import type { ImgHTMLAttributes } from "react";

import type { Image } from "@/content/schema";
import { assetUrl } from "@/lib/assets";

type AssetImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "alt" | "width" | "height"> & {
  image: Image;
};

/**
 * Renders an image from content JSON: the key goes through assetUrl(), and alt
 * text and intrinsic size come from the JSON. Lazy-loaded unless overridden
 * (pass loading="eager" for above-the-fold images).
 */
export function AssetImage({ image, loading = "lazy", decoding = "async", ...rest }: AssetImageProps) {
  return (
    <img
      src={assetUrl(image.key)}
      alt={image.alt}
      width={image.width}
      height={image.height}
      loading={loading}
      decoding={decoding}
      {...rest}
    />
  );
}
