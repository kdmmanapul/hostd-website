"use client";

// The Hostd mark, rebuilt with inline styles so it does not depend on the
// site's stylesheet — the Studio deliberately does not load globals.css.
export function StudioLogo() {
  const bar: React.CSSProperties = {
    position: "absolute",
    width: 6,
    height: 15,
    background: "#ff4f1f",
    borderRadius: 1,
    bottom: 0,
    left: 1,
    transform: "skewY(25deg)",
  };

  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 9, fontWeight: 600, fontSize: 17, letterSpacing: "-0.5px" }}>
      <span style={{ position: "relative", display: "inline-block", width: 15, height: 18 }} aria-hidden="true">
        <span style={bar} />
        <span style={{ ...bar, height: 9, left: 8, transform: "skewY(-25deg)" }} />
      </span>
      hostd
    </span>
  );
}
