import Link from "next/link";
import Image from "next/image";

import { BubbleGrid } from "@/components/BubbleGrid";
import { Container } from "@/components/Container";
import { HeroWaves } from "@/components/HeroWaves";
import {
  coursesPreview,
  digitalProductsPreview,
  freeResourcesPreview,
} from "@/content/previews";
import { site } from "@/content/site";

export default function Home() {
  return (
    <>
      <section className="hero">
        <HeroWaves />
        <Container>
          <div className="heroGrid">
            <div className="stack">
              <div className="heroLogoWrap" aria-hidden="true">
                <Image
                  src="/images/primarylogocopy.png"
                  alt=""
                  width={720}
                  height={320}
                  priority
                  className="heroLogoImg"
                />
              </div>
              <div className="heroTitleBlock">
                <h1 className="h1 heroHeading">
                  <span className="heroHeadingTop">{site.heroHeading.top}</span>
                  <span className="heroHeadingBottom">
                    {site.heroHeading.bottom}
                  </span>
                </h1>
                <p className="muted heroSubheading" style={{ margin: 0 }}>
                  {site.heroSubheading}
                </p>
              </div>
              <p className="muted heroTagline" style={{ margin: 0 }}>
                {site.tagline.prefix}
                <span className="taglineEmphasis">{site.tagline.emphasis}</span>
                {site.tagline.suffix}
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Floating card temporarily hidden (will be re-enabled later). */}

      <section className="section whySection" id="why">
        <Container>
          <div className="stack" style={{ gap: 16 }}>
            <div className="stack" style={{ gap: 6 }}>
              <h2 className="h2">{site.whyTitle}</h2>
            </div>

            <div className="prose">
              {site.whyParagraphs.map((p, idx) => (
                <p key={`${idx}-${p.slice(0, 16)}`}>{p}</p>
              ))}
              <p className="whyFounder">
                <strong>Hi there, my name is JD Brimblecombe.</strong>
                <br />
                <strong>I am the founder of the Turning Tides Project.</strong>
                <br />
                <Link href="/about" className="whyFounderLink">
                  <strong>Click here if you'd like to read about my story.</strong>
                </Link>
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="section" id="free-resources">
        <Container>
          <div className="stack" style={{ gap: 16 }}>
            <div className="sectionHeader">
              <div className="stack" style={{ gap: 6 }}>
                <h2 className="h2">Free Resources</h2>
                <p className="muted" style={{ margin: 0 }}>
                  Small tools that can make a big difference. Instant download. Use straight away.
                </p>
              </div>
              <Link className="button secondary" href="/free-resources">
                View all
              </Link>
            </div>

            <BubbleGrid items={freeResourcesPreview} />
          </div>
        </Container>
      </section>

      <section className="section" id="digital-products">
        <Container>
          <div className="stack" style={{ gap: 16 }}>
            <div className="sectionHeader">
              <div className="stack" style={{ gap: 6 }}>
                <h2 className="h2">Digital Products</h2>
                <p className="muted" style={{ margin: 0 }}>
                  Instantly downloadable tools to make caring feel less overwhelming.
                </p>
              </div>
              <Link className="button secondary" href="/digital-products">
                View all
              </Link>
            </div>

            <BubbleGrid items={digitalProductsPreview} />
          </div>
        </Container>
      </section>

      <section className="section band" id="courses">
        <Container>
          <div className="stack" style={{ gap: 16 }}>
            <div className="sectionHeader">
              <div className="stack" style={{ gap: 6 }}>
                <h2 className="h2">Mini Courses</h2>
                <p className="muted" style={{ margin: 0 }}>
                  Practical mini courses to help you get organised, set boundaries and prioritise yourself while caring for someone you love.
                </p>
              </div>
              <Link className="button secondary" href="/courses">
                View all
              </Link>
            </div>

            <BubbleGrid items={coursesPreview} />
          </div>
        </Container>
      </section>
    </>
  );
}
