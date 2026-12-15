import Image from "next/image";
import Link from "next/link";

import type { PreviewItem } from "@/content/previews";

type BubbleGridProps = {
  items: PreviewItem[];
  headingLevel?: "h2" | "h3";
  emptyMediaLabel?: string;
};

export function BubbleGrid({
  items,
  headingLevel = "h3",
  emptyMediaLabel = "Visual coming soon",
}: BubbleGridProps) {
  const HeadingTag = headingLevel;

  return (
    <div className="bubbleGrid">
      {items.map((item) => {
        const media = (
          <div className="bubbleMedia" style={{ overflow: "hidden" }}>
            {item.imageSrc ? (
              <Image
                src={item.imageSrc}
                alt={item.imageAlt ?? ""}
                fill
                sizes="(max-width: 900px) 100vw, 33vw"
                className="bubbleImage"
              />
            ) : (
              emptyMediaLabel
            )}
          </div>
        );

        const text = (
          <div className="bubbleText">
            <div className="bubbleTitleGroup">
              <HeadingTag className="h3">{item.title}</HeadingTag>
              {item.subtitle ? (
                <p className="muted bubbleSubtitle">{item.subtitle}</p>
              ) : null}
            </div>
            {item.description?.trim() ? (
              <p className="muted bubbleDesc">{item.description}</p>
            ) : null}
          </div>
        );

        if (item.ctaHref) {
          return (
            <article
              key={item.id}
              className={`bubble bubble--hasCta bubble--${item.id}`}
            >
              {media}
              {text}
              <div className="bubbleFooter">
                <a className="button bubbleCta" href={item.ctaHref}>
                  {item.ctaLabel ?? "Learn more"}
                </a>
              </div>
            </article>
          );
        }

        return (
          <Link
            key={item.id}
            href={item.href}
            className={`bubble bubble--${item.id} bubbleLink`}
          >
            {media}
            {text}
          </Link>
        );
      })}
    </div>
  );
}