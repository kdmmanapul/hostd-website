import { createImageUrlBuilder } from "@sanity/image-url";

import { dataset, projectId } from "../env";
import type { EditableImage } from "./types";

const builder = createImageUrlBuilder({ projectId: projectId ?? "", dataset });

export function urlForImage(source: EditableImage | null | undefined) {
  if (!source?.asset?._ref) return null;
  // auto("format") serves AVIF/WebP where supported; fit("max") never upscales.
  return builder.image(source).auto("format").fit("max");
}

// Sanity encodes the original dimensions in the asset reference, e.g.
// "image-abc123-1200x630-png". Reading them here lets next/image reserve the
// right space up front instead of shifting the layout once the image loads.
export function imageDimensions(source: EditableImage | null | undefined) {
  const match = source?.asset?._ref?.match(/-(\d+)x(\d+)-[a-z]+$/);
  if (!match) return null;
  return { width: Number(match[1]), height: Number(match[2]) };
}
