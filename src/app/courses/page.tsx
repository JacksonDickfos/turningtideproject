import Link from "next/link";

import { BubbleGrid } from "@/components/BubbleGrid";
import { Container } from "@/components/Container";
import { coursesPreview } from "@/content/previews";

export default function CoursesPage() {
  return (
    <section className="section coursesSection">
      <Container>
        <div className="stack" style={{ gap: "1.5rem" }}>
          <div className="stack" style={{ gap: 10 }}>
            <h1 className="h1">Mini Courses</h1>
            <p className="muted" style={{ margin: 0 }}>
              Practical mini courses to help you get organised, set boundaries and prioritise yourself while caring for someone you love.
            </p>
          </div>

          <BubbleGrid
            items={coursesPreview}
            headingLevel="h2"
            emptyMediaLabel="Coming soon"
          />

          <div className="buttonRow">
            <Link className="button secondary" href="/#courses">
              Back to homepage
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}