import { Fragment } from "react";
import Image from "next/image";

import { urlForImage } from "@/sanity/lib/image";
import { cleanAttr } from "./clean";
import type { EditableImage } from "@/sanity/lib/types";

// A sun-over-islands illustration drawn in CSS, replaced wholesale if the
// client uploads a photograph. The coordinates overlay stays either way.
export function NativeVisual({ image, coordinates }: { image?: EditableImage | null; coordinates?: string[] | null }) {
  const builder = urlForImage(image);

  const overlay = coordinates?.length ? (
    <span>
      {coordinates.map((line, index) => (
        <Fragment key={line}>
          {index > 0 && <br />}
          {line}
        </Fragment>
      ))}
    </span>
  ) : null;

  if (builder && image) {
    return (
      <div className="native-visual">
        <Image
          className="native-visual-image"
          src={builder.width(1200).url()}
          alt={cleanAttr(image.alt)}
          fill
          sizes="(max-width: 1000px) 100vw, 50vw"
        />
        {overlay}
      </div>
    );
  }

  return (
    <div className="native-visual">
      <div className="sun" />
      <div className="islands">
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>
      {overlay}
    </div>
  );
}
