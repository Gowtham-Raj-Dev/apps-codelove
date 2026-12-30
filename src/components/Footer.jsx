import Link from "next/link";
import Logo from "./Logo";
import { site, footerLinks, networkLinks } from "@/data/site";
import { apps } from "@/data/apps";

export default function Footer() {
  const games = apps.filter((a) => a.category === "Games" && !a.comingSoon).slice(0, 3);
  const tools = apps.filter((a) => a.category !== "Games").slice(0, 3);

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Logo />
            <p>Android games and tools by {site.developer}. Free APK downloads, no account needed.</p>
          </div>

          <div>
            <h2>Apps</h2>
            <ul>
              {[...games, ...tools].map((app) => (
                <li key={app.id}>
                  <Link href={`/apps/${app.id}`}>{app.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2>Site</h2>
            <ul>
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        <div className="footer-network">
          <nav aria-label="CodeLove network">
            <h2>CodeLove network</h2>
            <ul>
              {networkLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="footer-codelove">
            <a href={site.parentSiteUrl} target="_blank" rel="noopener noreferrer" aria-label="CodeLove — codelove.in">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/codelove/codelove-footer-on-dark.png" alt="CodeLove" width={704} height={144} loading="lazy" />
            </a>
            {/* What CodeLove is, in one line — same text on every CodeLove site. */}
            <p>CodeLove makes free web tools, apps and games for creators, students and developers — simple to use, no hidden fees.</p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {site.year} {site.name}
          </span>
          <span>
            Built by {site.developer} ·{" "}
            <a href={site.parentSiteUrl} target="_blank" rel="noreferrer">
              {site.parentSite}
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
