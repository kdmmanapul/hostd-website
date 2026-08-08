// A second root layout, deliberately bare. Sanity Studio ships its own styling,
// and inheriting the marketing site's globals.css would fight with it — hence
// the (site) / (studio) route-group split rather than one shared layout.
export const metadata = {
  title: "Hostd Studio",
  // Editing tools have no business in search results.
  robots: { index: false, follow: false },
};

export default function StudioLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
