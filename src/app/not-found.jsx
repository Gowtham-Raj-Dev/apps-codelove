import NotFoundRedirect from "./not-found-redirect";

export const metadata = {
  title: "404 — Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="not-found" aria-labelledby="nf-title">
      <div>
        <div className="not-found-code" aria-hidden="true">
          404
        </div>
        <h1 id="nf-title" style={{ fontSize: "1.6rem" }}>
          This page could not be found
        </h1>
        <p>The link may be old, or the app may have moved.</p>
        <NotFoundRedirect />
      </div>
    </section>
  );
}
