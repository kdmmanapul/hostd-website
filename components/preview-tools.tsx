"use client";

import { useEffect, useState } from "react";
import { VisualEditing } from "next-sanity/visual-editing";

/**
 * Two jobs, decided by one question: are we inside the Studio's preview pane?
 *
 * The Presentation tool always loads this page in an iframe. Mounting
 * <VisualEditing /> outside one makes it try to reach a parent window that is
 * not there, which logs "Unable to connect to visual editing" — so it is only
 * rendered in the frame. Opened directly in a tab, you get a way back instead.
 */
export function PreviewTools() {
  const [inPreviewPane, setInPreviewPane] = useState<boolean | null>(null);

  useEffect(() => setInPreviewPane(window.parent !== window), []);

  if (inPreviewPane === null) return null;
  if (inPreviewPane) return <VisualEditing />;

  return (
    <a className="preview-badge" href="/api/draft-mode/disable">
      Preview mode <span>Exit ↗</span>
    </a>
  );
}
