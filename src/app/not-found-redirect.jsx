"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, LayoutGrid } from "lucide-react";

export default function NotFoundRedirect() {
  const router = useRouter();
  const [left, setLeft] = useState(3);

  useEffect(() => {
    const tick = window.setInterval(() => setLeft((p) => (p <= 1 ? 0 : p - 1)), 1000);
    const timer = window.setTimeout(() => router.replace("/"), 3000);
    return () => {
      window.clearInterval(tick);
      window.clearTimeout(timer);
    };
  }, [router]);

  return (
    <>
      <p style={{ fontSize: "0.875rem", opacity: 0.75, marginTop: 10 }} aria-live="polite">
        Redirecting to homepage in {left}s…
      </p>
      <div className="actions">
        <Link href="/" className="btn btn-primary">
          <ArrowLeft size={17} aria-hidden="true" />
          Home
        </Link>
        <Link href="/apps" className="btn btn-secondary">
          <LayoutGrid size={17} aria-hidden="true" />
          All apps
        </Link>
      </div>
    </>
  );
}
