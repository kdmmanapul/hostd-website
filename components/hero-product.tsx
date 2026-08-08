import Image from "next/image";

import { imageDimensions, urlForImage } from "@/sanity/lib/image";
import type { EditableImage } from "@/sanity/lib/types";
import { brandLabel } from "./brand";
import { cleanAttr } from "./clean";
import { Icon } from "./feature-icon";
import { Mark } from "./mark";

// Sample data for the mock dashboard. It is decoration rather than content —
// nobody reads it as a claim — so it stays in code and out of the Studio, where
// it would only be noise. Upload a real screenshot in Sanity to replace the lot.
const DAYS = ["MON 18", "TUE 19", "WED 20", "THU 21", "FRI 22", "SAT 23"];

export function HeroProduct({ image, brandName }: { image?: EditableImage | null; brandName: string }) {
  const builder = urlForImage(image);

  if (builder && image) {
    const dimensions = imageDimensions(image) ?? { width: 1400, height: 900 };
    return (
      <div className="hero-product">
        <Image
          className="hero-product-image"
          src={builder.width(1400).url()}
          alt={cleanAttr(image.alt) || `${brandLabel(brandName)} product preview`}
          width={dimensions.width}
          height={dimensions.height}
          sizes="(max-width: 680px) 115vw, 52vw"
          priority
        />
      </div>
    );
  }

  return (
    <div className="hero-product" aria-label={`${brandLabel(brandName)} product preview`}>
      <div className="app-shell">
        <aside className="app-sidebar">
          <div className="app-brand">
            <Mark light />
            {brandName}
          </div>
          <div className="side-dot active" />
          <div className="side-dot" />
          <div className="side-dot" />
          <div className="side-dot" />
          <div className="side-dot short" />
          <div className="avatar">JM</div>
        </aside>
        <div className="app-main">
          <div className="app-top">
            <div>
              <small>GOOD MORNING, JAMIE</small>
              <strong>Team schedule</strong>
            </div>
            <button>+ Add shift</button>
          </div>
          <div className="stat-row">
            <div>
              <small>ON SHIFT TODAY</small>
              <b>24</b>
              <span className="green">+ 3</span>
            </div>
            <div>
              <small>LABOR HOURS</small>
              <b>
                186<sup>h</sup>
              </b>
              <span>this week</span>
            </div>
            <div>
              <small>OPEN SHIFTS</small>
              <b>3</b>
              <span className="orange">Needs action</span>
            </div>
          </div>
          <div className="schedule-card">
            <div className="schedule-head">
              <b>May 18 – 24</b>
              <span>‹ &nbsp; Today &nbsp; ›</span>
            </div>
            <div className="calendar-grid">
              {DAYS.map((day, index) => (
                <div className="day" key={day}>
                  <small>{day}</small>
                  <div className={`shift s${index % 3}`} />
                  <div className={`shift pale s${(index + 1) % 3}`} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="floating-card float-one">
        <span className="status-dot" />
        <div>
          <small>Attendance</small>
          <b>98.2%</b>
        </div>
        <em>↑ 4.1%</em>
      </div>
      <div className="floating-card float-two">
        <div className="clock-icon">
          <Icon name="clock" />
        </div>
        <div>
          <small>Clocked in</small>
          <b>22 teammates</b>
        </div>
      </div>
    </div>
  );
}
