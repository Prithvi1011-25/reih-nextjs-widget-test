import Link from "next/link";

type SiteHeaderProps = {
  active?: "home" | "script-embed" | "package";
  showListingAnchors?: boolean;
};

export function SiteHeader({ active, showListingAnchors }: SiteHeaderProps) {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link href="/" className="site-header__logo">
          Harborview Realty
        </Link>
        <nav className="site-header__nav">
          {showListingAnchors ? (
            <>
              <a href="#listing">Listing</a>
              <a href="#gallery">Gallery</a>
              <a href="#widget">Widget Test</a>
            </>
          ) : null}
          <Link href="/" className={active === "home" ? "is-active" : undefined}>
            Home
          </Link>
          <Link
            href="/script-embed"
            className={active === "script-embed" ? "is-active" : undefined}
          >
            CDN Script
          </Link>
          <Link
            href="/package"
            className={active === "package" ? "is-active" : undefined}
          >
            npm Package
          </Link>
        </nav>
      </div>
    </header>
  );
}
