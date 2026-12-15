import Link from "next/link";

import { Container } from "@/components/Container";
import { site } from "@/content/site";

export function SiteHeader() {
  return (
    <header className="siteHeader">
      <Container>
        <div className="siteHeaderInner">
          <nav className="nav" aria-label="Main">
            <Link href="/#free-resources" className="navLink">
              Free Resources
            </Link>
            <Link href="/#digital-products" className="navLink">
              Digital Products
            </Link>
            <Link href="/#courses" className="navLink">
              Mini Courses
            </Link>
            <a href={site.blog.url} className="navLink">
              {site.blog.label}
            </a>
          </nav>
          <div className="navActions" aria-label="Quick links">
            <Link href="/carer-burnout-assessment" className="navActionBtn">
              Carer Burnout Quiz
            </Link>
            <a href={site.stayConnected.url} className="navActionBtn">
              {site.stayConnected.label}
            </a>
          </div>
        </div>
      </Container>
    </header>
  );
}
