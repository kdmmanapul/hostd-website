import { DemoButton, DemoLink, DemoProvider } from "@/components/demo-modal";
import { HeadingText } from "@/components/heading-text";
import { HeroProduct } from "@/components/hero-product";
import { Icon } from "@/components/feature-icon";
import { Mark } from "@/components/mark";
import { ModuleDemo } from "@/components/module-demo";
import { NativeVisual } from "@/components/native-visual";
import { SiteHeader } from "@/components/site-header";
import type { HomePage, SiteSettings } from "@/sanity/lib/types";
import { cleanAttr } from "@/components/clean";

// The whole page, rendered from data. Both the public route (published,
// statically prerendered) and the Presentation preview route (drafts, dynamic)
// render this same component, so the preview cannot drift from the real site.
export function HomePageView({ home, settings }: { home: HomePage; settings: SiteSettings }) {
  const { hero, problem, platform, story, native, cta } = home;

  return (
    // Everything that can open the demo form sits inside this provider, which
    // also renders the modal itself.
    <DemoProvider content={home.demoForm}>
      <main>
        <SiteHeader settings={settings} />

        <section className="hero" id="top">
          <div className="hero-orbit orbit-a" />
          <div className="hero-orbit orbit-b" />
          <div className="hero-copy">
            <p className="eyebrow">{hero.eyebrow}</p>
            <h1>
              <HeadingText value={hero.heading} />
            </h1>
            <p className="hero-lede">{hero.lede}</p>
            <div className="hero-actions">
              <DemoButton className="button button-light">
                {hero.primaryCtaLabel} <span>↗</span>
              </DemoButton>
              {hero.secondaryCta && (
                <a className="text-link" href={cleanAttr(hero.secondaryCta.href)}>
                  {hero.secondaryCta.label} <span>↓</span>
                </a>
              )}
            </div>
          </div>
          <HeroProduct image={hero.productImage} brandName={settings.brandName} />
          {hero.proofPoints?.length ? (
            <div className="hero-proof">
              {hero.proofPoints.map((point) => (
                <span key={point.text}>
                  <i>{point.symbol}</i> {point.text}
                </span>
              ))}
            </div>
          ) : null}
        </section>

        <section className="intro" id="why-hostd">
          <p className="section-kicker">{problem.kicker}</p>
          <h2>
            <HeadingText value={problem.heading} />
          </h2>
          <p className="intro-copy">{problem.copy}</p>
          <div className="chaos-list">
            {/* Each note is positioned by its index — c1 through c4. */}
            {problem.chaosItems?.map((item, index) => (
              <span className={`chaos c${index + 1}`} key={item}>
                {item}
              </span>
            ))}
          </div>
          <div className="clarity-line">
            <span>{problem.clarityLine}</span>
          </div>
        </section>

        <section className="features" id="platform">
          <div className="section-heading">
            <div>
              <p className="section-kicker">{platform.kicker}</p>
              <h2>
                <HeadingText value={platform.heading} />
              </h2>
            </div>
            <p>{platform.subcopy}</p>
          </div>
          <div className="feature-grid">
            {platform.features.map((feature, index) => (
              <article className="feature-card" key={feature.title}>
                <div className="feature-top">
                  {/* Numbered from position, so reordering in the Studio renumbers automatically. */}
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div className="feature-icon">
                    <Icon name={feature.icon} />
                  </div>
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.copy}</p>
                <DemoLink>
                  {platform.featureLinkLabel ?? "Learn more"} <span>↗</span>
                </DemoLink>
              </article>
            ))}
          </div>
        </section>

        <section className="product-story" id="about">
          <div className="story-copy">
            <p className="section-kicker">{story.kicker}</p>
            <h2>
              <HeadingText value={story.heading} />
            </h2>
            <p>{story.copy}</p>
            <div className="quote">
              <Mark />
              <p>{story.quote}</p>
            </div>
          </div>
          <ModuleDemo
            modules={story.modules}
            departments={story.departments ?? []}
            brandName={settings.brandName}
          />
        </section>

        <section className="native-section">
          <NativeVisual image={native.image} coordinates={native.coordinates} />
          <div className="native-copy">
            <p className="section-kicker">{native.kicker}</p>
            <h2>
              <HeadingText value={native.heading} />
            </h2>
            <p>{native.copy}</p>
            <ul>
              {native.bullets?.map((bullet) => (
                <li key={bullet}>
                  <span>✓</span> {bullet}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="cta" id="demo">
          <div className="cta-mark">
            <Mark light />
          </div>
          <p className="section-kicker">{cta.kicker}</p>
          <h2>
            <HeadingText value={cta.heading} />
          </h2>
          <p>{cta.copy}</p>
          <DemoButton className="button button-dark">
            {cta.buttonLabel} <span>↗</span>
          </DemoButton>
        </section>

        <footer>
          <a className="logo footer-logo" href="#top">
            <Mark light />
            {settings.brandName}
          </a>
          <p>{settings.footerTagline}</p>
          <div className="footer-links">
            {settings.footerLinks?.map((link) => (
              <a key={link.href + link.label} href={cleanAttr(link.href)}>
                {link.label}
              </a>
            ))}
            <a href={`mailto:${cleanAttr(settings.contactEmail)}`}>{settings.contactEmail}</a>
          </div>
          <small>{settings.copyright}</small>
        </footer>
      </main>
    </DemoProvider>
  );
}
